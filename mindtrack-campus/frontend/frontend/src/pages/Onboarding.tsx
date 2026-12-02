import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { getCurrentUser, getDailyPulseToday, getMissingBaselineAssessments, signConsent, submitWellnessCheckIn } from '../services/studentApi';
import { useAuth } from '../contexts/useAuth';
import { useTheme } from '../contexts/useTheme';
import { ThemeToggle } from '../components/ThemeToggle';
import { MOOD_OPTIONS } from '../constants/mood';
import { getCompanionDisplay, PETS } from '../constants/pets';
import type { MoodScore } from '../types';

export const Onboarding = () => {
  const navigate = useNavigate();
  const { hasActiveConsent } = useAuth();
  const { theme } = useTheme();

  // New students go through onboarding; returning students start with today's
  // five-face mood check-in before continuing to the Daily Wellness Pulse.
  const [step, setStep] = useState<number>(() => (hasActiveConsent === true ? 5 : 1));
  const [isFading, setIsFading] = useState(false);
  const [isSavingConsent, setIsSavingConsent] = useState(false);
  const [hasConsented, setHasConsented] = useState(false);
  const [completeBaselineAfterIntro, setCompleteBaselineAfterIntro] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodScore | null>(null);
  const [companion, setCompanion] = useState({ petId: 'capybara', nickname: '' });
  const [isSavingMood, setIsSavingMood] = useState(false);
  const [consentReady, setConsentReady] = useState(hasActiveConsent === true);
  const [isRoutingFlow, setIsRoutingFlow] = useState(false);
  const [flowRetry, setFlowRetry] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then((user) => {
        if (active) setCompanion({
          petId: user.companion_pet ?? 'capybara',
          nickname: user.companion_nickname ?? '',
        });
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const companionInfo = getCompanionDisplay(
    companion.petId,
    new Date().getHours(),
    companion.nickname,
    theme === 'dark',
  ) ?? {
    pet: PETS.capybara,
    image: PETS.capybara.images[theme === 'dark' ? 'sleeping' : 'idle'],
    isSleeping: theme === 'dark',
    state: theme === 'dark' ? 'sleeping' as const : 'idle' as const,
    statusText: '',
  };

  useEffect(() => {
    if (hasActiveConsent === true) {
      setConsentReady(true);
      setStep(5);
    }
  }, [hasActiveConsent]);

  useEffect(() => {
    if (!consentReady || step < 6) return;
    let active = true;
    setIsRoutingFlow(true);
    setError(null);
    void (async () => {
      try {
        if (completeBaselineAfterIntro) {
          const missing = await getMissingBaselineAssessments();
          if (!active) return;
          if (missing.length) {
            const [first, ...remaining] = missing;
            const type = first === 'olbi_s' ? 'OLBI-S' : first === 'gad7' ? 'GAD-7' : 'PHQ-9';
            navigate('/assessments', { replace: true, state: { type, baseline: true, remaining } });
            return;
          }
        }
        const pulse = await getDailyPulseToday();
        if (!active) return;
        navigate(pulse.completed ? '/dashboard' : '/check-in', { replace: true });
      } catch {
        if (active) {
          setError('We could not check your setup. Please try again.');
          setIsRoutingFlow(false);
        }
      }
    })();
    return () => { active = false; };
  }, [completeBaselineAfterIntro, consentReady, step, flowRetry, navigate]);

  // Smooth transition handler
  const handleNext = async () => {
    setError(null);
    if (step === 3) {
      setIsSavingConsent(true);
      try {
        await signConsent();
        setConsentReady(true);
        setCompleteBaselineAfterIntro(true);
      } catch {
        setError('We could not save your setup and consent. Please try again.');
        setIsSavingConsent(false);
        return;
      } finally {
        setIsSavingConsent(false);
      }
      setIsFading(true);
      await new Promise((resolve) => setTimeout(resolve, 250));
      setStep(4);
      setIsFading(false);
      return;
    }
    setIsFading(true);
    await new Promise((resolve) => setTimeout(resolve, 250));
    setStep((prev) => prev + 1);
    setIsFading(false);
  };

  const handleMoodContinue = async () => {
    if (selectedMood === null || isSavingMood) return;
    setError(null);
    setIsSavingMood(true);
    try {
      await submitWellnessCheckIn({ mood_score: selectedMood });
      setIsFading(true);
      await new Promise((resolve) => setTimeout(resolve, 250));
      setStep(6);
      setIsFading(false);
    } catch {
      setError('Your check-in could not be saved. Please try again.');
    } finally {
      setIsSavingMood(false);
    }
  };

  // Content for the first 3 information screens (for new students)
  const screens = [
    {
      icon: '🌿',
      title: 'Welcome to MindCare',
      text: 'This is your safe, private space for wellness check-ins, reflection, and support. MindCare is designed for PUP Santa Maria students who want to stay in tune with their emotional well-being.',
      button: 'Next',
    },
    {
      icon: '📋',
      title: 'How it works',
      text: 'You can take wellness screenings (PHQ-9 and GAD-7) and a study reflection (OLBI-S), write in your journal, celebrate your small wins, and connect with campus counseling — all in one place.',
      button: 'Next',
    },
    {
      icon: '🔒',
      title: 'Your privacy matters',
      text: 'Before using MindCare’s wellness features, please review this consent. MindCare stores and processes the information you submit for check-ins, journaling, screenings, and related support features. MindCare is not a diagnostic tool. You may withdraw consent later in Privacy Settings; some features require active consent.',
      button: 'I consent and continue',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 relative transition-colors duration-200">
      {/* Quick Theme Toggle */}
      <div className="absolute top-4 right-4 z-30">
        <ThemeToggle variant="pill" />
      </div>

      {/* Decorative ambient background glows */}
      <div className="absolute top-[10%] left-[-10%] w-96 h-96 bg-brand-200/50 dark:bg-brand-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[10%] w-96 h-96 bg-brand-200/50 dark:bg-brand-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-50 pointer-events-none"></div>

      {/* Container with smooth fade transitions */}
      <div className={`w-full max-w-md transition-all duration-300 ease-in-out relative z-10 ${isFading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>

        {/* Intro Screens (Steps 1, 2, 3 - New Accounts Only) */}
        {step <= 3 && (
          <div className="p-8 md:p-12 rounded-3xl shadow-xl shadow-brand-950/5 dark:shadow-2xl dark:shadow-black/50 border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl flex flex-col items-center text-center relative overflow-hidden transition-colors">
            <div className="text-6xl mb-6">{screens[step - 1].icon}</div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-4">{screens[step - 1].title}</h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-10">{screens[step - 1].text}</p>

            {step === 3 && (
              <label className="mb-6 flex w-full items-start gap-3 text-left text-sm leading-6 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={hasConsented}
                  onChange={event => setHasConsented(event.target.checked)}
                  disabled={isSavingConsent}
                  className="mt-1 h-4 w-4 shrink-0 rounded accent-brand-600"
                />
                <span>
                  I have read this information and consent to MindCare storing and processing the information I submit to provide its wellness features. See the{' '}
                  <Link to="/privacy-policy" className="font-bold text-brand-600 underline dark:text-brand-400">Privacy Policy</Link>.
                </span>
              </label>
            )}

            {/* Pagination Dots */}
            <div className="flex gap-2 mb-8">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all ${
                    step === i ? 'bg-brand-600 dark:bg-brand-500 w-5' : 'bg-slate-200 dark:bg-slate-700 w-2'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              variant="primary"
              isLoading={isSavingConsent}
              disabled={isSavingConsent || (step === 3 && !hasConsented)}
              className="bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl px-12 py-3.5 shadow-lg shadow-brand-600/25 border-none text-sm font-semibold transition-all cursor-pointer"
            >
              {isSavingConsent ? 'Saving Consent...' : screens[step - 1].button}
            </Button>
            {error && <p className="mt-4 text-center text-sm font-bold text-rose-600 dark:text-rose-400">{error}</p>}
          </div>
        )}

        {step === 4 && (
          <div className="p-8 md:p-10 rounded-3xl shadow-xl shadow-brand-950/5 dark:shadow-2xl dark:shadow-black/50 border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl flex flex-col items-center text-center relative overflow-hidden transition-colors">
            <div className="text-5xl mb-5" aria-hidden="true">📝</div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-700 dark:text-brand-300 mb-2">Before you begin</p>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-4">A little about your assessments</h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">Your first visit includes three baseline assessments: PHQ-9 about mood, GAD-7 about anxiety, and OLBI-S about study exhaustion and disengagement.</p>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8">They help you reflect on how you have been feeling and studying over time. They are not diagnoses. On later days, you can answer a brief Daily Wellness Pulse about today.</p>
            <Button onClick={handleNext} variant="primary" className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl px-12 py-3.5 shadow-lg shadow-brand-600/25 border-none text-sm font-semibold">Let’s begin our journey</Button>
          </div>
        )}

        {step === 5 && (
          <div className="p-8 md:p-10 rounded-3xl shadow-xl shadow-brand-950/5 dark:shadow-2xl dark:shadow-black/50 border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl flex flex-col items-center text-center relative overflow-hidden transition-colors">
            <div className="mb-4 flex flex-col items-center" aria-label={`${companion.nickname || companionInfo.pet.name}, your wellness companion`}>
              <img src={companionInfo.image} alt={companion.nickname || companionInfo.pet.name} className="h-20 w-20 object-contain drop-shadow-md" />
              <span className="mt-1 text-xs font-bold text-brand-700 dark:text-brand-300">{companion.nickname || companionInfo.pet.name}</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-4">How are you today?</h1>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">Choose the face that best matches how you feel right now. You can take your time with the questions that follow; there are no right or wrong answers.</p>
            <div className="grid w-full grid-cols-5 gap-2 mb-6" role="group" aria-label="Choose how you feel today">
              {MOOD_OPTIONS.map((option) => {
                const selected = selectedMood === option.score;
                return (
                  <button
                    key={option.score}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedMood(option.score)}
                    className={`flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl border p-2 transition ${selected ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-500/30 dark:bg-brand-950/60 dark:border-brand-400' : 'border-slate-200 bg-slate-50 hover:border-brand-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500'}`}
                  >
                    <span className="text-3xl" aria-hidden="true">{option.emoji}</span>
                    <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-200">{option.label}</span>
                  </button>
                );
              })}
            </div>
            <Button onClick={handleMoodContinue} variant="primary" disabled={selectedMood === null || isSavingMood} isLoading={isSavingMood} className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl px-12 py-3.5 shadow-lg shadow-brand-600/25 border-none text-sm font-semibold">{isSavingMood ? 'Saving check-in…' : hasActiveConsent ? 'Continue to Daily Wellness Pulse' : 'Start baseline assessments'}</Button>
            {error && <p role="alert" className="mt-4 text-sm font-bold text-rose-600 dark:text-rose-400">{error}</p>}
          </div>
        )}

        {step >= 6 && (
          <div className="w-full p-8 rounded-3xl shadow-xl border border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 text-center">
            <span className="text-4xl">💙</span>
            <h1 className="mt-3 text-xl font-black text-slate-900 dark:text-white">Getting your next step ready</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">We’re checking which reflection is due for you today.</p>
            {isRoutingFlow && <p role="status" className="mt-5 text-sm font-semibold text-brand-700 dark:text-brand-300">Checking your assessments…</p>}
            {error && <div className="mt-5"><p className="text-sm font-bold text-rose-600 dark:text-rose-400">{error}</p><Button className="mt-3" onClick={() => setFlowRetry(value => value + 1)}>Try again</Button></div>}
          </div>
        )}

      </div>
    </div>
  );
};
