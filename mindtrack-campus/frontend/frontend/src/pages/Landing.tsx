import { ArrowRight, BookHeart, Heart, HeartHandshake, ShieldCheck, Sparkles, UsersRound, ClipboardCheck, MessageCircleHeart, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PETS } from '../constants/pets';
import { PublicHeader } from '../components/PublicHeader';
import { ScrollCompanion } from '../components/ScrollCompanion';
import { useScrollReveal } from '../hooks/useScrollReveal';

const gentleSteps = [
  {
    Icon: ClipboardCheck,
    title: 'Reflect on your wellbeing',
    text: 'Use PHQ-9 and GAD-7 to reflect on mood and anxiety, and OLBI-S to think about study energy and engagement. A brief Daily Wellness Pulse is available on later days.',
    bubble: 'Notice how you feel 💛',
  },
  {
    Icon: BookHeart,
    title: 'Keep a journal that feels yours',
    text: 'Write reflections in your own space, organize pages into notebooks, and decorate them at your own pace.',
    bubble: 'At your own gentle pace 📖',
  },
  {
    Icon: MessageCircleHeart,
    title: 'Connect and find support',
    text: 'Share encouragement on the Mantra Wall and find campus and professional support resources when you need them.',
    bubble: 'Always here for you 🤝',
  },
];

const faqs = [
  { question: 'Is MindCare anonymous?', answer: 'No. You create an account to use MindCare’s student features. Public support information on this page is available without signing in.' },
  { question: 'Who can see my information?', answer: 'Students can access their own permitted information. Authorized system personnel may access information needed for assigned responsibilities, and administrator access follows role permissions. Read the Privacy Policy for details.' },
  { question: 'Do the assessments diagnose me?', answer: 'No. PHQ-9, GAD-7, OLBI-S, and the Daily Wellness Pulse support reflection. They do not provide a diagnosis or replace professional care.' },
  { question: 'What should I do if I need urgent help?', answer: 'You can call the National Center for Mental Health crisis hotline at 1553 or 0917-899-8727. If you or someone else is in immediate danger, contact local emergency services.' },
  { question: 'Do I need to download an app?', answer: 'No. MindCare is a web-based service you can open in a browser.' },
  { question: 'What can I do in MindCare?', answer: 'You can complete wellness reflections, write and organize journal pages, share supportive messages on the Mantra Wall, and browse support resources.' },
];

export const Landing = () => {
  useScrollReveal();

  return (
    <main className="landing-page min-h-screen overflow-x-hidden bg-[#f8fcfa] text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      {/* The Single MindCare Guide Companion - guides you across the page as you scroll */}
      <ScrollCompanion />

      <PublicHeader />

      {/* Hero Section with Living Background Orbs */}
      <section className="relative isolate min-h-[780px] overflow-hidden px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-24 lg:min-h-[820px] lg:pt-34">
        {/* Living, bouncing ambient circles that move and bounce like they're alive */}
        <div className="alive-orb alive-orb-1 top-12 -left-20 h-80 w-80 bg-emerald-400/35 dark:bg-emerald-600/25" aria-hidden="true" />
        <div className="alive-orb alive-orb-2 top-24 -right-24 h-96 w-96 bg-sky-400/35 dark:bg-sky-600/25" aria-hidden="true" />
        <div className="alive-orb alive-orb-3 -bottom-10 left-1/4 h-80 w-80 bg-amber-300/35 dark:bg-teal-600/25" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
          {/* Left Column: Hero Copy with Buttery-Smooth Entrance */}
          <div className="text-center sm:pt-4 lg:pt-18 lg:text-left">
            <div className="hero-fade-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-4 py-2 text-xs font-bold text-emerald-800 shadow-sm dark:border-emerald-900 dark:bg-slate-900/80 dark:text-emerald-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                A gentle space for student mental wellbeing
              </span>
            </div>

            <h1 className="hero-fade-2 mt-6 max-w-3xl text-[clamp(2.125rem,8.5vw,3rem)] font-black leading-[1.1] tracking-tight text-slate-950 sm:mt-7 sm:text-6xl sm:leading-[1.02] lg:text-7xl dark:text-white">
              Your mental wellbeing<br />
              <span className="text-emerald-600 dark:text-emerald-400">deserves a pause.</span>
            </h1>

            <p className="font-editorial hero-fade-3 mx-auto mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300">
              MindCare is a compassionate digital space for students to reflect, build healthy routines, and find supportive resources—without pressure or judgment.
            </p>

            <div className="hero-fade-4 mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link to="/create-account" className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-emerald-700/20 transition hover:-translate-y-1 hover:bg-emerald-700">
                Create your account <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center rounded-2xl border border-emerald-100 bg-white/80 px-6 py-4 text-sm font-extrabold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-200">
                I already have an account
              </Link>
            </div>

          </div>

          {/* Right Column: Hero Scene with Pet Friends & Default Capybara Sitting in its Card */}
          <div className="landing-scene relative mx-auto h-[440px] w-full max-w-xl sm:h-[500px] lg:h-[610px]">
            <div className="absolute inset-x-[8%] bottom-[7%] h-[30%] rounded-[50%] bg-emerald-200/55 blur-2xl dark:bg-emerald-900/30" />
            
            {/* The Capybara sits natively in its default place inside the hero card */}
            <div className="landing-pet landing-pet-main border border-emerald-100/60 dark:border-emerald-900/40">
              <img
                src={PETS.capybara.images.happy}
                alt="A happy capybara companion"
              />
            </div>

            {/* Accompanying Pet Friends */}
            <div className="landing-pet landing-pet-rabbit">
              <img src={PETS.rabbit.images.idle} alt="A rabbit companion" />
            </div>
            <div className="landing-pet landing-pet-cat">
              <img src={PETS.cat.images.idle} alt="A cat companion" />
            </div>
            <div className="landing-pet landing-pet-otter">
              <img src={PETS.otter.images.happy} alt="An otter companion" />
            </div>

            {/* Floating Notes & Stars */}
            <div className="landing-note landing-note-top">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>You are doing enough.</span>
            </div>
            <div className="landing-note landing-note-bottom">
              <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
              <span>Small steps count.</span>
            </div>
            <span className="landing-star landing-star-one">✦</span>
            <span className="landing-star landing-star-two">✦</span>
            <span className="landing-star landing-star-three">♥</span>
          </div>
        </div>

        {/* Scroll Cue */}
        <a href="#discover" className="landing-scroll-cue absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800 sm:flex dark:text-emerald-300">
          <span>Scroll to breathe</span>
          <i />
        </a>
      </section>

      {/* Section 2: Discover MindCare with Living Atmosphere and Words Anchoring */}
      <section id="discover" className="relative isolate overflow-hidden bg-white px-5 py-24 dark:bg-slate-900 sm:px-8">
        {/* Living background circles */}
        <div className="alive-orb alive-orb-3 top-10 -right-20 h-96 w-96 bg-emerald-300/30 dark:bg-emerald-950/30" aria-hidden="true" />
        <div className="alive-orb alive-orb-4 bottom-10 -left-20 h-96 w-96 bg-teal-300/30 dark:bg-teal-950/30" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl">
          {/* Section Heading: Companion follows the start of these words */}
          <div
            data-companion-anchor="true"
            data-companion-bubble="Take a gentle breath 🌿"
            className="reveal-on-scroll mx-auto max-w-2xl text-center"
          >
            <span className="text-xs font-black tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
              A KINDER WAY FORWARD
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
              What you can do with MindCare.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
              No one has to have everything figured out. MindCare gives you a quiet place to notice, reflect, and take the next helpful step.
            </p>
          </div>

          {/* Gentle Steps Cards: Companion follows across to each card title */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {gentleSteps.map(({ Icon, title, text, bubble }, index) => (
              <article
                key={title}
                data-companion-anchor="true"
                data-companion-bubble={bubble}
                className={`reveal-on-scroll delay-${(index + 1) * 100} rounded-3xl border border-emerald-100 bg-[#fbfefc] p-8 shadow-sm hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-extrabold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-title" className="bg-[#f2faf6] px-5 py-16 dark:bg-slate-950 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
          <article className="rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"><HeartHandshake className="h-5 w-5" /></span>
            <h2 id="scope-title" className="mt-5 text-2xl font-black text-slate-950 dark:text-white">What MindCare is—and isn’t</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">MindCare is a student wellness reflection and support resource. It can help you notice experiences and find places to reach out.</p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700 dark:text-slate-200">
              <li>• It does not diagnose mental health conditions.</li>
              <li>• It is not monitored in real time.</li>
              <li>• It does not replace counseling, medical advice, or professional care.</li>
            </ul>
            <Link to="/user-manual" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:underline dark:text-emerald-300">Read how MindCare works <ArrowRight className="h-4 w-4" /></Link>
          </article>
          <article className="rounded-3xl border border-teal-100 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200"><ShieldCheck className="h-5 w-5" /></span>
            <h2 className="mt-5 text-2xl font-black text-slate-950 dark:text-white">Privacy, explained plainly</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">MindCare uses accounts and stores assessment answers, check-ins, and journal entries to provide its features. Students can access their permitted information; authorized personnel access information according to their roles and responsibilities. Optional journal sentiment insights are off by default.</p>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">MindCare is not anonymous, and access is not limited to the account holder in every case. The Privacy Policy explains what is collected, how it is used, and who may access it.</p>
            <Link to="/privacy-policy" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline dark:text-teal-300">Read the Privacy Policy <ArrowRight className="h-4 w-4" /></Link>
          </article>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="bg-white px-5 py-16 dark:bg-slate-900 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-black tracking-[0.2em] text-emerald-700 dark:text-emerald-300">GOOD TO KNOW</span>
            <h2 id="faq-title" className="mt-3 text-3xl font-black text-slate-950 dark:text-white">Questions students often ask</h2>
          </div>
          <div className="mt-8 space-y-3">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group rounded-2xl border border-slate-200 bg-[#fbfefc] p-5 open:border-emerald-200 open:bg-emerald-50/50 dark:border-slate-700 dark:bg-slate-950 dark:open:border-emerald-900 dark:open:bg-emerald-950/30">
                <summary className="cursor-pointer list-none pr-7 text-sm font-extrabold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-white">{question}<span className="float-right text-emerald-700 transition-transform group-open:rotate-45 dark:text-emerald-300">＋</span></summary>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Community & Call-to-Action with Living Emerald Aurora */}
      <section className="relative isolate overflow-hidden bg-emerald-700 px-5 py-24 text-white sm:px-8">
        <div className="alive-orb alive-orb-1 -right-24 -top-24 h-96 w-96 bg-emerald-400/40 blur-3xl" aria-hidden="true" />
        <div className="alive-orb alive-orb-2 -left-20 bottom-0 h-80 w-80 bg-teal-300/35 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-9 text-center">
          {/* Companion glides over to the start of this CTA title */}
          <div
            data-companion-anchor="true"
            data-companion-bubble="Small steps count 🌟"
            className="reveal-on-scroll"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/20">
              <UsersRound className="h-8 w-8" />
            </div>
            <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-5xl">
              A little support can go a long way.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-emerald-50 sm:text-lg">
              Made with care for student communities—because every student deserves room to feel seen.
            </p>
          </div>

          <div className="reveal-on-scroll delay-200 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/create-account"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-extrabold text-emerald-800 shadow-xl transition hover:-translate-y-1 hover:bg-emerald-50"
            >
              Create your account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-white/10">Sign in</Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-white/10"
            >
              Meet the team
            </Link>
          </div>
        </div>
      </section>

      {/* Public crisis contacts, placed at the end of the landing content. */}
      <section aria-labelledby="help-now-title" className="border-y border-rose-200 bg-rose-50 px-4 py-5 dark:border-rose-900/70 dark:bg-rose-950/40 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-800 dark:bg-rose-900/70 dark:text-rose-200"><Phone className="h-5 w-5" aria-hidden="true" /></span>
            <div>
              <h2 id="help-now-title" className="font-extrabold text-rose-950 dark:text-rose-100">Need help now? You don’t need an account to contact the national crisis hotline.</h2>
              <p className="mt-1 text-xs leading-relaxed text-rose-900 dark:text-rose-200">National Center for Mental Health (NCMH), 24/7: 1553 or 0917-899-8727.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="tel:1553" className="inline-flex min-h-10 items-center justify-center rounded-xl bg-rose-700 px-4 py-2 text-sm font-bold text-white hover:bg-rose-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/30">Call 1553</a>
            <a href="tel:09178998727" className="inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-300 bg-white px-4 py-2 text-sm font-bold text-rose-900 hover:bg-rose-100 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-100 dark:hover:bg-rose-950">Call 0917-899-8727</a>
          </div>
          <p className="text-xs font-semibold text-rose-950 dark:text-rose-200 md:max-w-48 md:text-right">In immediate danger? Contact local emergency services.</p>
        </div>
        <p className="mx-auto mt-2 max-w-7xl text-[10px] text-rose-800/80 dark:text-rose-300/80">Hotline numbers last checked against <a href="https://pia.gov.ph/news/doh-mental-health-programs-crisis-hotlines-available-this-undas/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Philippine Information Agency</a> and <a href="https://chr.gov.ph/statement-of-the-commission-on-human-rights-on-the-celebration-of-world-mental-health-day-and-national-mental-health-week/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Commission on Human Rights</a> listings on December 2, 2026. Availability and contact details may change.</p>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-5 py-9 text-sm text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span>© 2026 MindCare</span>
            <p className="mt-1 text-xs">Built around care, privacy, and respect.</p>
          </div>
          <nav aria-label="Footer links" className="flex flex-wrap gap-x-5 gap-y-3 font-semibold">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/user-manual" className="hover:text-white">User Manual</Link>
            <Link to="/about" className="hover:text-white">About</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
};
