import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { getCurrentUser, getDailyPulseToday, getMissingBaselineAssessments, listDailyPulses, listJournalEntries, listWellnessCheckIns, submitDailyPulse } from '../services/studentApi';
import { studentCache } from '../services/studentCache';
import { getActivityStreak, queueStreakCelebration } from '../utils/activityStreak';
import { getCompanionDisplay, PETS } from '../constants/pets';
import { useTheme } from '../contexts/useTheme';
import { getCompanionPetState } from '../utils/petState';
import type { DailyPulseResponse, JournalEntry, WellnessCheckInResponse } from '../types';

const pulseItems = [
  { category: 'Mood', prompt: 'Little interest or pleasure in doing things', scale: 'frequency' },
  { category: 'Mood', prompt: 'Feeling down, depressed, or hopeless', scale: 'frequency' },
  { category: 'Worry', prompt: 'Feeling nervous, anxious, or on edge', scale: 'frequency' },
  { category: 'Worry', prompt: 'Not being able to stop or control worrying', scale: 'frequency' },
  { category: 'Study energy', prompt: 'After my classes or studying today, I felt worn out and weary.', scale: 'agreement' },
  { category: 'Study connection', prompt: 'Today, I felt disconnected or uninterested in my studies.', scale: 'agreement' },
] as const;

const frequencyOptions = [
  { value: 0, label: 'Not at all today' },
  { value: 1, label: 'For a little of today' },
  { value: 2, label: 'For much of today' },
  { value: 3, label: 'For most or all of today' },
];
const agreementOptions = [
  { value: 1, label: 'Strongly agree' },
  { value: 2, label: 'Agree' },
  { value: 3, label: 'Disagree' },
  { value: 4, label: 'Strongly disagree' },
];

// These are gentle, descriptive observations from today's answers only. The
// daily pulse has no validated cutoffs, diagnosis, or automated risk labels.
const getPulseReflection = (pulse: DailyPulseResponse) => {
  const observations: string[] = [];
  const suggestions: string[] = [];

  if (pulse.phq2_score > 0) {
    observations.push('You noticed some moments when your mood or interest felt lower today.');
    suggestions.push('It may help to make a little space for one small thing that feels comforting or meaningful.');
  }
  if (pulse.gad2_score > 0) {
    observations.push('Worry or nervousness showed up at least a little today.');
    suggestions.push('A slow breath or a short pause before your next task may help you reset.');
  }
  if (pulse.olbi_exhaustion_score <= 3) {
    observations.push('Studying or classes took some energy today.');
    suggestions.push('If you can, give yourself a brief rest between study tasks.');
  }
  if (pulse.olbi_disengagement_score <= 3) {
    observations.push('You felt a bit disconnected from studying today.');
    suggestions.push('You could choose one small study task that feels useful or interesting to you.');
  }

  if (!observations.length) {
    return {
      summary: 'Your answers suggest that mood, worry, study energy, and connection with studying felt fairly steady today.',
      suggestion: 'Notice what helped today and make room for it again when you can.',
    };
  }

  return {
    summary: observations.join(' '),
    suggestion: suggestions[0],
  };
};

export const DailyCheckIn = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDarkMode = theme === 'dark';
  const [companion, setCompanion] = useState(() => ({
    petId: studentCache.dashboard?.user?.companion_pet ?? 'capybara',
    nickname: studentCache.dashboard?.user?.companion_nickname ?? '',
  }));
  const [petState, setPetState] = useState(() => getCompanionPetState(isDarkMode));
  const [responses, setResponses] = useState<number[]>([]);
  const [currentItem, setCurrentItem] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [pulseResult, setPulseResult] = useState<DailyPulseResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([getMissingBaselineAssessments(), getDailyPulseToday()])
      .then(([missingBaselines, result]) => {
        if (!active) return;
        if (missingBaselines.length) {
          navigate('/welcome', { replace: true });
          return;
        }
        setCompleted(result.completed);
        setPulseResult(result.checkin);
      })
      .catch(() => { if (active) setError('We could not load today’s pulse. Please try again.'); })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, [navigate]);

  useEffect(() => {
    setPetState(getCompanionPetState(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    if (studentCache.dashboard?.user) return;
    getCurrentUser()
      .then((user) => setCompanion({
        petId: user.companion_pet ?? 'capybara',
        nickname: user.companion_nickname ?? '',
      }))
      .catch(() => {});
  }, []);

  const companionInfo = getCompanionDisplay(
    companion.petId,
    new Date().getHours(),
    companion.nickname,
    isDarkMode,
    petState,
  ) ?? {
    pet: PETS.capybara,
    image: PETS.capybara.images[petState],
    isSleeping: petState === 'sleeping',
    state: petState,
    statusText: '',
  };

  const chooseAnswer = (value: number) => {
    const next = [...responses.slice(0, currentItem), value];
    if (currentItem < pulseItems.length - 1) {
      setResponses(next);
      setCurrentItem(currentItem + 1);
      return;
    }
    void completePulse(next);
  };

  const completePulse = async (answers: number[]) => {
    if (isSubmitting) return;
    setError(null);
    setIsSubmitting(true);
    try {
      const cached = studentCache.dashboard;
      let journals: JournalEntry[] = cached?.journalEntries ?? [];
      let moodCheckins: WellnessCheckInResponse[] = cached?.checkIns ?? [];
      let oldPulses: DailyPulseResponse[] = cached?.dailyPulses ?? [];
      if (!cached) {
        try {
          [journals, moodCheckins, oldPulses] = await Promise.all([listJournalEntries(), listWellnessCheckIns(), listDailyPulses()]);
        } catch {
          // Do not block saving the pulse just because streak history is unavailable.
        }
      }
      const previousStreak = getActivityStreak(journals, moodCheckins, oldPulses);
      const saved = await submitDailyPulse(answers);
      const updatedPulses = [saved, ...oldPulses.filter((item) => item.pulse_date !== saved.pulse_date)];
      if (cached) cached.dailyPulses = updatedPulses;
      if (getActivityStreak(journals, moodCheckins, updatedPulses) > previousStreak) queueStreakCelebration();
      setPulseResult(saved);
      setCompleted(true);
    } catch {
      setError('Today’s pulse could not be saved. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const item = pulseItems[currentItem];
  const options = item.scale === 'frequency' ? frequencyOptions : agreementOptions;

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-2xl items-center justify-center px-4 py-8">
      <Card className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="mb-6 text-center">
          <span className="text-4xl" aria-hidden="true">💙</span>
          <div className="mt-3 mb-2 flex items-center justify-center gap-2">
            <img src={companionInfo.image} alt={`${companionInfo.pet.name}, your wellness companion`} className="h-14 w-14 object-contain" />
            <p className="max-w-[15rem] text-left text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {companion.nickname ? `${companion.nickname} is here with you. ` : `${companionInfo.pet.name} is here with you. `}Take this one step at a time.
            </p>
          </div>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300">Daily Wellness Pulse</p>
          <h1 className="mt-1 text-2xl font-black text-slate-900 dark:text-white">A quick check-in for today</h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">These six brief reflections are based on items from your baseline assessments, with wording and time frame adapted for today. They are saved separately and do not change your baseline results.</p>
        </div>

        {isLoading ? (
          <p role="status" className="py-8 text-center text-sm text-slate-500">Checking today’s pulse…</p>
        ) : completed ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center dark:border-emerald-900 dark:bg-emerald-950/30">
            <p className="text-lg font-bold text-emerald-800 dark:text-emerald-300">Today’s reflection</p>
            {pulseResult ? (() => {
              const reflection = getPulseReflection(pulseResult);
              return (
                <div className="mt-3 rounded-xl border border-emerald-200/80 bg-white/80 p-4 text-left dark:border-emerald-800 dark:bg-slate-900/70">
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{reflection.summary}</p>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-emerald-800 dark:text-emerald-300">{reflection.suggestion}</p>
                </div>
              );
            })() : <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">You’ve completed today’s pulse. You can check in again tomorrow.</p>}
            <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">A private reflection based on today’s answers. It is not a diagnosis or risk rating.</p>
            <Button
              className="!mt-5 !w-full !rounded-xl !bg-brand-700 !px-5 !py-3.5 !font-bold !text-white !shadow-md hover:!bg-brand-800 focus:!ring-brand-500 dark:!bg-brand-500 dark:hover:!bg-brand-400"
              onClick={() => navigate('/dashboard', { replace: true })}
            >
              Continue to Dashboard
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
              <span>{item.category}</span><span>Question {currentItem + 1} of {pulseItems.length}</span>
            </div>
            <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${((currentItem + 1) / pulseItems.length) * 100}%` }} />
            </div>
            <p className="mb-5 rounded-2xl border border-brand-100 bg-brand-50/70 p-5 text-lg font-bold leading-snug text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">{item.prompt}</p>
            <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">{item.scale === 'frequency' ? 'For today only, how often did this apply?' : 'Thinking about today, how much do you agree?'}</p>
            <div className="flex flex-col gap-2">
              {options.map((option) => (
                <button key={option.value} type="button" disabled={isSubmitting} onClick={() => chooseAnswer(option.value)} className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-semibold text-slate-800 transition hover:border-brand-500 hover:bg-brand-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-brand-400 dark:hover:bg-slate-700">
                  {option.label}
                </button>
              ))}
            </div>
            {isSubmitting && <p role="status" className="mt-4 text-center text-sm font-semibold text-brand-700 dark:text-brand-300">Saving your pulse…</p>}
            {error && <p role="alert" className="mt-4 text-center text-sm font-bold text-rose-600 dark:text-rose-400">{error}</p>}
            <button type="button" onClick={() => navigate('/dashboard')} className="mt-6 w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Skip for now</button>
          </>
        )}

        <p className="mt-6 border-t border-slate-100 pt-4 text-center text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">This is a brief self-reflection, not a validated daily screening or diagnosis. It does not trigger priority or escalation decisions.</p>
      </Card>
    </div>
  );
};
