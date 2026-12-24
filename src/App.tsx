import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Home,
  Clapperboard,
  ChartNoAxesCombined,
  UserRound,
  Bell,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Star,
  Compass,
  Target,
  Rocket,
  Lightbulb,
  Copy,
  Bookmark,
  Plus,
  Check,
  Play,
  Sun,
  Moon,
  Globe,
  Settings,
  ShieldCheck,
  LogOut,
  Menu,
  X,
  TrendingUp,
  CalendarDays,
  FileText,
  Sparkles,
  CircleHelp,
  RefreshCw,
  Video,
  Monitor,
  GraduationCap,
  Gamepad2,
  Briefcase,
  Palette,
  Trophy,
  Eye,
  Heart,
  MessageCircle,
  Lock,
  Mail,
  User,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import { flushSync } from 'react-dom';

import { users, questions, ideas as ideaData, DemoUser } from './data/demo';
import { Logo, Button, Card, Field, Toast, BottomNav, Topbar } from './components/UI';
import { Splash, Login } from './pages/Entry';
import { Studio } from './pages/Studio';
import { Performance } from './pages/Performance';
import { Account } from './pages/Account';

type Page =
  | 'home'
  | 'onboarding'
  | 'results'
  | 'identity'
  | 'studio'
  | 'growth'
  | 'performance'
  | 'account';

type Identity = {
  brand: string;
  audience: string;
  tone: string;
  positioning: string;
};

type Store = {
  answers: string[][];
  identity: Identity;
  savedIdeas: string[];
  savedScripts: string[];
  tasks: boolean[];
  posts: {
    title: string;
    day: string;
    status: string;
  }[];
};

const blank: Store = {
  answers: [[], [], [], [], [], []],
  identity: {
    brand: '',
    audience: '',
    tone: 'Professional',
    positioning: ''
  },
  savedIdeas: [],
  savedScripts: [],
  tasks: [false, false, false],
  posts: []
};

const tr = {
  ar: {
    home: 'الرئيسية',
    studio: 'الاستوديو',
    analytics: 'الأداء',
    profile: 'حسابي',
    journey: 'ابدأ رحلتك',
    why: 'لماذا MENTOR؟',
    whyText: 'لأن طموحك يستحق الاتجاه الصحيح.',
    discover: 'اكتشف شغفك',
    identity: 'ابنِ هويتك',
    influence: 'حقق تأثيرك',
    back: 'رجوع',
    next: 'التالي',
    results: 'نتائج تحليل شخصيتك',
    save: 'حفظ ومتابعة',
    brand: 'اسم علامتك الشخصية',
    audience: 'الجمهور المستهدف',
    tone: 'أسلوب التواصل',
    position: 'مكانتك وقيمتك',
    professional: 'احترافي',
    friendly: 'ودود',
    educational: 'تعليمي',
    inspirational: 'ملهم',
    entertaining: 'ترفيهي',
    growth: 'خطة النمو',
    short: 'قصير المدى',
    long: 'طويل المدى',
    startPlan: 'ابدأ خطتك',
    onTrack: 'أنت على الطريق الصحيح!',
    logout: 'تسجيل الخروج',
    reset: 'إعادة ضبط بيانات العرض',
    light: 'فاتح',
    dark: 'داكن',
    welcome: 'اكتشف مستقبلك مع MENTOR',
    desc: 'ابنِ هويتك الرقمية، وكن مؤثرًا في مجالك المفضل.'
  },

  en: {
    home: 'Home',
    studio: 'Studio',
    analytics: 'Analytics',
    profile: 'Profile',
    journey: 'Start Your Journey',
    why: 'Why MENTOR?',
    whyText: 'Because your dream deserves the right direction.',
    discover: 'Discover Your Niche',
    identity: 'Build Your Identity',
    influence: 'Grow Your Influence',
    back: 'Back',
    next: 'Next',
    results: 'Your Results',
    save: 'Save & Continue',
    brand: 'Personal Brand',
    audience: 'Target Audience',
    tone: 'Content Personality',
    position: 'Brand Positioning',
    professional: 'Professional',
    friendly: 'Friendly',
    educational: 'Educational',
    inspirational: 'Inspirational',
    entertaining: 'Entertaining',
    growth: 'Growth Plan',
    short: 'Short Term',
    long: 'Long Term',
    startPlan: 'Start Your Plan',
    onTrack: "You're on the right track!",
    logout: 'Log Out',
    reset: 'Reset Demo Data',
    light: 'Light Mode',
    dark: 'Dark Mode',
    welcome: 'Find your voice. Build your influence.',
    desc: 'Discover your niche. Build your identity. Start creating.'
  }
};

const tasks = [
  [
    'Create 3 engaging videos',
    'Grow your audience',
    'Collaborate with creators'
  ],
  [
    'Build a recognizable personal brand',
    'Establish audience trust',
    'Become an authority in your niche',
    'Create consistent content',
    'Achieve sustainable growth'
  ]
];

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [user, setUser] = useState<DemoUser | null>(null);
  const [splash, setSplash] = useState(true);
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState('');
  const [q, setQ] = useState(0);
  const [tab, setTab] = useState('Ideas');
  const [growthTab, setGrowthTab] = useState<'short' | 'long'>('short');
  const [setting, setSetting] = useState('');
  const [store, setStore] = useState<Store>(blank);
  const [mobileMenu, setMobileMenu] = useState(false);

  const t = tr[lang];
  const rtl = lang === 'ar';

  const key = user ? `mentor:${user.id}` : 'mentor:guest';

  useEffect(() => {
  const savedLanguage = localStorage.getItem('mentor:language');
  const savedTheme = localStorage.getItem('mentor:theme');

  if (savedLanguage === 'ar') {
    setLang('ar');
  }

  if (savedLanguage === 'en') {
    setLang('en');
  }

  setDark(savedTheme === 'dark');

  const savedUser = localStorage.getItem('mentor:current');

  if (savedUser) {
    const foundUser = users.find(x => x.id === savedUser);

    if (foundUser) {
      setUser(foundUser);
      setStore(readStore(foundUser.id));
    }
  }
}, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';

    localStorage.setItem('mentor:language', lang);
    localStorage.setItem('mentor:theme', dark ? 'dark' : 'light');
  }, [lang, dark, rtl]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(key, JSON.stringify(store));
    }
  }, [store, user, key]);

  useEffect(() => {
    if (toast) {
      const id = setTimeout(() => setToast(''), 2600);

      return () => clearTimeout(id);
    }
  }, [toast]);
  function toggleThemeFromButton(button: HTMLButtonElement) {
  const nextDark = !dark;

  const rect = button.getBoundingClientRect();

  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  const maxRadius = Math.ceil(
    Math.max(
      Math.hypot(x, y),
      Math.hypot(window.innerWidth - x, y),
      Math.hypot(x, window.innerHeight - y),
      Math.hypot(window.innerWidth - x, window.innerHeight - y)
    )
  );

  document.documentElement.style.setProperty('--theme-x', `${x}px`);
  document.documentElement.style.setProperty('--theme-y', `${y}px`);
  document.documentElement.style.setProperty('--theme-radius', `${maxRadius}px`);

  if (document.startViewTransition) {
    document.startViewTransition(() => {
      flushSync(() => {
        setDark(nextDark);
      });
    });
  } else {
    setDark(nextDark);
  }
}

function finishThemeReveal() {
  setThemeReveal(null);
}
  function readStore(id: string): Store {
    try {
      return {
        ...blank,
        ...JSON.parse(localStorage.getItem(`mentor:${id}`) || '{}')
      };
    } catch {
      return blank;
    }
  }

  function login(u: DemoUser) {
    setUser(u);
    setStore(readStore(u.id));

    localStorage.setItem('mentor:current', u.id);

    setPage('home');
    setToast(`Welcome back, ${u.name.split(' ')[0]}`);
  }

  function logout() {
    setUser(null);

    localStorage.removeItem('mentor:current');

    setPage('home');
    setToast('You have logged out');
  }

  function update(p: Partial<Store>) {
    setStore(s => ({
      ...s,
      ...p
    }));
  }

  function toggleAnswer(i: number, v: string) {
    setStore(s => {
      const a = s.answers.map(x => [...x]);
      const multi = questions[i].multi;

      if (multi) {
        a[i] = a[i].includes(v)
          ? a[i].filter(x => x !== v)
          : [...a[i], v];
      } else {
        a[i] = [v];
      }

      return {
        ...s,
        answers: a
      };
    });
  }

  function completeQuestion() {
    if (!store.answers[q].length) {
      setToast('Choose at least one option to continue');
      return;
    }

    if (q < 5) {
      setQ(q + 1);
    } else {
      setPage('results');
    }
  }

  function saveIdentity() {
    setPage('home');
    setToast('Your digital identity has been saved');
  }

  const title = useMemo(
    () => ({
      home: t.home,
      onboarding: t.discover,
      results: t.results,
      identity: t.identity,
      studio: 'Content Studio',
      growth: t.growth,
      performance: 'Performance',
      account: 'My Account'
    }[page]),
    [page, t]
  );
  const [themeReveal, setThemeReveal] = useState<{
  x: number;
  y: number;
  scale: number;
  nextDark: boolean;
} | null>(null);

  return (
    <div className={`app-shell ${rtl ? 'rtl' : ''}`}>

      {/* محتوى التطبيق أو شاشة تسجيل الدخول */}
      {user ? (
        <>
          <Topbar
  title={title}
  user={user}
  lang={lang}
  dark={dark}
  onMenu={() => setMobileMenu(!mobileMenu)}
  onNotify={() => setToast('You’re all caught up!')}
  onProfile={() => setPage('account')}
  onToggleLanguage={() =>
    setLang(current => current === 'ar' ? 'en' : 'ar')
  }
  onToggleTheme={toggleThemeFromButton}
/>

          <aside className={`sidebar ${mobileMenu ? 'show' : ''}`}>

            <div className="side-brand">
              <Logo />
              <span>MENTOR</span>

              <button
                className="close-menu"
                onClick={() => setMobileMenu(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="side-label">
              WORKSPACE
            </div>

            <SideItem
              icon={<Home />}
              label={t.home}
              active={page === 'home'}
              onClick={() => {
                setPage('home');
                setMobileMenu(false);
              }}
            />

            <SideItem
              icon={<Clapperboard />}
              label={t.studio}
              active={page === 'studio'}
              onClick={() => {
                setPage('studio');
                setMobileMenu(false);
              }}
            />

            <SideItem
              icon={<ChartNoAxesCombined />}
              label={t.analytics}
              active={page === 'performance'}
              onClick={() => {
                setPage('performance');
                setMobileMenu(false);
              }}
            />

            <SideItem
              icon={<UserRound />}
              label={t.profile}
              active={page === 'account'}
              onClick={() => {
                setPage('account');
                setMobileMenu(false);
              }}
            />

            <div className="side-label space-top">
              YOUR JOURNEY
            </div>

            <SideItem
              icon={<Compass />}
              label={t.discover}
              onClick={() => {
                setQ(0);
                setPage('onboarding');
                setMobileMenu(false);
              }}
            />

            <SideItem
              icon={<Target />}
              label={t.growth}
              active={page === 'growth'}
              onClick={() => {
                setPage('growth');
                setMobileMenu(false);
              }}
            />

            <div className="sidebar-bottom">

              <div className="mini-profile">
                <div className="avatar">
                  {user.name[0]}
                </div>

                <div>
                  <b>{user.name}</b>
                  <small>{user.kind}</small>
                </div>
              </div>

              <button
                className="logout-link"
                onClick={logout}
              >
                <LogOut size={16} />
                {t.logout}
              </button>

            </div>
          </aside>

          <main className="main-content">

            <AnimatePresence mode="wait">
                <AnimatePresence>
  {themeReveal && (
    <motion.div
      className="theme-reveal"
      initial={{
        left: themeReveal.x - 12,
        top: themeReveal.y - 12,
        scale: 0
      }}
      animate={{
        scale: themeReveal.scale
      }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }}
      onAnimationComplete={finishThemeReveal}
      style={{
        background: themeReveal.nextDark ? '#080d1d' : '#f5f7ff'
      }}
    />
  )}
</AnimatePresence>
              <motion.div
                key={page}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  y: -8
                }}
                transition={{
                  duration: 0.2
                }}
                className="page-wrap"
              >

                {page === 'home' && (
                  <HomePage
                    user={user}
                    t={t}
                    rtl={rtl}
                    go={setPage}
                    identity={store.identity}
                  />
                )}

                {page === 'onboarding' && (
                  <Onboarding
                    q={q}
                    answers={store.answers}
                    onToggle={toggleAnswer}
                    onNext={completeQuestion}
                    onBack={() =>
                      q
                        ? setQ(q - 1)
                        : setPage('home')
                    }
                    lang={lang}
                  />
                )}

                {page === 'results' && (
                  <Results
                    answers={store.answers}
                    lang={lang}
                    onContinue={() => setPage('identity')}
                  />
                )}

                {page === 'identity' && (
                  <IdentityPage
                    identity={store.identity}
                    onChange={identity => update({ identity })}
                    onSave={saveIdentity}
                    lang={lang}
                  />
                )}

                {page === 'studio' && (
                  <Studio
                    tab={tab}
                    setTab={setTab}
                    savedIdeas={store.savedIdeas}
                    saveIdea={id =>
                      update({
                        savedIdeas: store.savedIdeas.includes(id)
                          ? store.savedIdeas.filter(x => x !== id)
                          : [...store.savedIdeas, id]
                      })
                    }
                    toast={setToast}
                    posts={store.posts}
                    setPosts={posts => update({ posts })}
                    savedScripts={store.savedScripts}
                    setSavedScripts={savedScripts =>
                      update({ savedScripts })
                    }
                  />
                )}

                {page === 'growth' && (
                  <GrowthPlan
                    tab={growthTab}
                    setTab={setGrowthTab}
                    tasks={store.tasks}
                    setTasks={tasks => update({ tasks })}
                    lang={lang}
                  />
                )}

                {page === 'performance' && (
                  <Performance />
                )}

                {page === 'account' && (
                  <Account
  user={user}
  lang={lang}
  logout={logout}
  setting={setting}
  setSetting={setSetting}
  reset={() => {
    localStorage.removeItem(key);
    setStore(blank);
    setToast('Demo data reset');
  }}
  toast={setToast}
/>
                )}

              </motion.div>
            </AnimatePresence>

          </main>

          <BottomNav
            page={page}
            setPage={setPage}
            t={t}
          />

          {mobileMenu && (
            <div
              className="scrim"
              onClick={() => setMobileMenu(false)}
            />
          )}

          <Toast text={toast} />

        </>
      ) : (
        <Login
          onLogin={login}
          lang={lang}
          setLang={setLang}
        />
      )}

      {/* Splash مستقلة عن تسجيل الدخول والتطبيق */}
      {/* تظهر فوق المحتوى في الحالتين */}
      <AnimatePresence>
        {splash && (
          <Splash
            onDone={() => setSplash(false)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}

function SideItem({
  icon,
  label,
  active,
  onClick
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`side-item ${active ? 'active' : ''}`}
    >
      {icon}
      <span>{label}</span>
      <ChevronRight size={15} />
    </button>
  );
}

function HomePage({
  user,
  t,
  rtl,
  go,
  identity
}: {
  user: DemoUser;
  t: any;
  rtl: boolean;
  go: (p: Page) => void;
  identity: Identity;
}) {
  return (
    <>
      <section className="welcome-row">

        <div>

          

          <h1>
            {rtl ? 'اكتشف مستقبلك مع' : 'Find your voice.'}
            <br />

            {rtl ? 'MENTOR' : 'Build your'}

            <em>
              {rtl ? '' : 'influence.'}
            </em>
          </h1>

          <p>
            {rtl
              ? 'ابنِ هويتك الرقمية، وكن مؤثرًا في مجالك المفضل.'
              : 'Discover your niche. Build your identity. Start creating.'}
          </p>

          <Button onClick={() => go('onboarding')}>
            {t.journey}
            <ArrowRight size={17} />
          </Button>

        </div>

        <div className="hero-art">

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="hero-symbol">
            <Logo large />
          </div>

          <div className="floating-chip chip-a">
            <Compass size={16} />
            Discover
          </div>

          <div className="floating-chip chip-b">
            <Rocket size={16} />
            Influence
          </div>

          <div className="hero-blue-shape" />

        </div>

      </section>

      <section className="section-block">

        <div className="section-heading">

          <div>
            <span className="eyebrow">
              A CLEAR PATH FORWARD
            </span>

            <h2>{t.why}</h2>
            <p>{t.whyText}</p>
          </div>

          <button
            className="text-link"
            onClick={() => go('growth')}
          >
            View your roadmap
            <ArrowRight size={15} />
          </button>

        </div>

        <div className="feature-grid">

          <Feature
            icon={<Compass />}
            title={rtl ? 'اكتشف شغفك' : 'Discover Your Niche'}
            text="Find the topics and formats that fit you."
            onClick={() => go('onboarding')}
          />

          <Feature
            icon={<Target />}
            title={rtl ? 'ابنِ هويتك' : 'Build Your Identity'}
            text="Shape a personal brand people remember."
            onClick={() => go('identity')}
          />

          <Feature
            icon={<Rocket />}
            title={rtl ? 'حقق تأثيرك' : 'Grow Your Influence'}
            text="Turn consistent creation into real impact."
            onClick={() => go('growth')}
          />

        </div>

      </section>

      <section className="dashboard-grid">

        <Card className="welcome-card">

          <div className="card-top">

            <div>
              <span className="eyebrow">
                YOUR PROFILE
              </span>

              <h3>
                Welcome, {user.name.split(' ')[0]}
              </h3>

              <p>
                {identity.brand ||
                  'Your personal brand is waiting to take shape.'}
              </p>
            </div>

            <div className="avatar big">
              {user.name[0]}
            </div>

          </div>

          <div className="profile-progress">

            <div>
              <span>Profile completion</span>

              <b>
                {identity.brand ? 75 : 35}%
              </b>
            </div>

            <div className="progress">
              <i
                style={{
                  width: identity.brand ? '75%' : '35%'
                }}
              />
            </div>

          </div>

          <button
            className="text-link"
            onClick={() => go('identity')}
          >
            Complete your identity
            <ArrowRight size={15} />
          </button>

        </Card>

        <Card className="quick-card">

          <span className="eyebrow">
            QUICK ACCESS
          </span>

          <h3>
            Make your next move
          </h3>

          <div className="quick-actions">

            <button onClick={() => go('studio')}>
              <Lightbulb />
              <span>Generate ideas</span>
              <ChevronRight />
            </button>

            <button onClick={() => go('growth')}>
              <TrendingUp />
              <span>Growth plan</span>
              <ChevronRight />
            </button>

            <button onClick={() => go('performance')}>
              <ChartNoAxesCombined />
              <span>View performance</span>
              <ChevronRight />
            </button>

          </div>

        </Card>

      </section>
    </>
  );
}

function Feature({
  icon,
  title,
  text,
  onClick
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <button
      className="feature-card"
      onClick={onClick}
    >
      <div className="feature-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{text}</p>

      <span className="feature-arrow">
        <ArrowRight size={16} />
      </span>
    </button>
  );
}

function Onboarding({
  q,
  answers,
  onToggle,
  onNext,
  onBack,
  lang
}: {
  q: number;
  answers: string[][];
  onToggle: (i: number, v: string) => void;
  onNext: () => void;
  onBack: () => void;
  lang: string;
}) {
  const item = questions[q];
  const ar = lang === 'ar';

  const icons = [
    <Monitor />,
    <Gamepad2 />,
    <GraduationCap />,
    <Palette />,
    <Trophy />,
    <Briefcase />
  ];

  return (
    <div className="narrow-page">

      <div className="step-head">

        <button
          className="icon-button"
          onClick={onBack}
        >
          {ar ? <ArrowRight /> : <ArrowLeft />}
        </button>

        <div className="step-meta">
          <span>
            {ar ? 'اكتشاف مجالك' : 'DISCOVER YOUR NICHE'}
          </span>

          <b>
            {q + 1} / 6
          </b>
        </div>

      </div>

      <div className="progress">
        <i
          style={{
            width: `${((q + 1) / 6) * 100}%`
          }}
        />
      </div>

      <div className="question-block">

        <span className="eyebrow">
          {ar ? 'خطوة' : 'STEP'} 0{q + 1}
        </span>

        <h1>
          {ar ? item.ar : item.en}
        </h1>

        <p>
          {ar
            ? 'اختر كل ما ينطبق عليك.'
            : 'Choose the options that feel right for you.'}
        </p>

      </div>

      <div className={`option-grid ${q === 0 ? 'six' : ''}`}>

        {item.options.map((o, i) => (
          <button
            key={o}
            onClick={() => onToggle(q, o)}
            className={`option-card ${
              answers[q].includes(o) ? 'selected' : ''
            }`}
          >

            {q === 0 && (
              <span className="option-icon">
                {icons[i]}
              </span>
            )}

            <span>
              {ar
                ? ({
                    Technology: 'التكنولوجيا',
                    Gaming: 'الألعاب',
                    Education: 'التعليم',
                    Fashion: 'الأزياء',
                    Sports: 'الرياضة',
                    Business: 'الأعمال',
                    Videos: 'فيديوهات',
                    'Short Posts': 'منشورات قصيرة',
                    Tutorials: 'شروحات',
                    'Live Streams': 'بث مباشر',
                    Articles: 'مقالات',
                    Instagram: 'إنستجرام',
                    TikTok: 'تيك توك',
                    YouTube: 'يوتيوب',
                    LinkedIn: 'لينكدإن',
                    Facebook: 'فيسبوك'
                  } as any)[o] || o
                : o}
            </span>

            {answers[q].includes(o) && (
              <Check size={16} />
            )}

          </button>
        ))}

      </div>

      <div className="step-footer">

        <span>
          {answers[q].length} {ar ? 'تم الاختيار' : 'selected'}
        </span>

        <Button onClick={onNext}>
          {q === 5
            ? ar
              ? 'عرض النتائج'
              : 'See Results'
            : ar
              ? 'التالي'
              : 'Next'}

          <ArrowRight size={16} />
        </Button>

      </div>

    </div>
  );
}

function Results({
  answers,
  lang,
  onContinue
}: {
  answers: string[][];
  lang: string;
  onContinue: () => void;
}) {
  const ar = lang === 'ar';
  const interest = answers[0][0] || 'your interests';

  const recs = [
    {
      name: ar ? 'صانع محتوى' : 'Content Creator',
      desc: ar
        ? 'شارك المعرفة وألهم الآخرين.'
        : 'Share knowledge and inspire others.',
      match: 94,
      icon: <Clapperboard />
    },
    {
      name: ar ? 'مؤثر متخصص' : 'Niche Influencer',
      desc: `${ar ? 'استكشف' : 'Explore'} ${interest} ${
        ar
          ? 'وحوّل شغفك إلى تأثير.'
          : 'and turn your passion into influence.'
      }`,
      match: 88,
      icon: <Star />
    },
    {
      name: ar ? 'صانع محتوى تعليمي' : 'Educational Creator',
      desc: ar
        ? 'حوّل التعلم إلى أثر ملموس.'
        : 'Turn learning into meaningful impact.',
      match: 82,
      icon: <GraduationCap />
    }
  ];

  return (
    <div className="narrow-page results-page">

      <div className="result-hero">

        

        <span className="eyebrow">
          YOUR PERSONALIZED PROFILE
        </span>

        <h1>
          {ar ? 'نتائج تحليل شخصيتك' : 'Your Results'}
        </h1>

        <p>
          {ar
            ? 'بناءً على إجاباتك، إليك المجالات الأقرب إليك.'
            : 'Based on your answers, here are your top matches.'}
        </p>

      </div>

      <div className="result-list">

        {recs.map((r, i) => (
          <Card
            className="result-card"
            key={r.name}
          >

            <div className="result-icon">
              {r.icon}
            </div>

            <div className="result-copy">

              <span className="match-label">
                {r.match}% MATCH
              </span>

              <h3>{r.name}</h3>

              <p>{r.desc}</p>

              <div className="match-track">
                <i
                  style={{
                    width: `${r.match}%`
                  }}
                />
              </div>

            </div>

            <span className="result-rank">
              0{i + 1}
            </span>

          </Card>
        ))}

      </div>

      <Button
        full
        onClick={onContinue}
      >
        {ar ? 'حفظ ومتابعة' : 'Save & Continue'}
        <ArrowRight size={17} />
      </Button>

    </div>
  );
}

function IdentityPage({
  identity,
  onChange,
  onSave,
  lang
}: {
  identity: Identity;
  onChange: (v: Identity) => void;
  onSave: () => void;
  lang: string;
}) {
  const ar = lang === 'ar';

  const set = (k: keyof Identity, v: string) =>
    onChange({
      ...identity,
      [k]: v
    });

  return (
    <div className="narrow-page identity-page">

      <div className="question-block">

        <span className="eyebrow">
          MAKE IT YOURS
        </span>

        <h1>
          {ar
            ? 'ابنِ هويتك الرقمية'
            : 'Build Your Digital Identity'}
        </h1>

        <p>
          {ar
            ? 'حدد ملامح علامتك الشخصية ورسالتك.'
            : 'Define your personal brand and the value you bring.'}
        </p>

      </div>

      <div className="identity-form">

        <Field
          label={ar ? 'اسم العلامة الشخصية' : 'Personal Brand'}
          hint={ar ? 'أسلوبك وهويتك الفريدة' : 'Your unique style'}
          value={identity.brand}
          onChange={v => set('brand', v)}
          placeholder={
            ar
              ? 'مثال: أحمد يشرح التقنية'
              : 'e.g. Ahmed Explains Tech'
          }
        />

        <Field
          label={ar ? 'الجمهور المستهدف' : 'Target Audience'}
          hint={ar ? 'لمن تقدم محتواك؟' : 'Who you speak to'}
          value={identity.audience}
          onChange={v => set('audience', v)}
          placeholder={
            ar
              ? 'طلاب، رواد أعمال، مبتدئون...'
              : 'Students, founders, beginners...'
          }
        />

        <div className="field">

          <label>
            {ar ? 'شخصية المحتوى' : 'Content Personality'}
          </label>

          <small>
            {ar
              ? 'اختر نبرة تواصلك'
              : 'Choose your communication tone'}
          </small>

          <div className="tone-grid">

            {[
              'Professional',
              'Friendly',
              'Educational',
              'Inspirational',
              'Entertaining'
            ].map(x => (
              <button
                key={x}
                onClick={() => set('tone', x)}
                className={identity.tone === x ? 'chosen' : ''}
              >
                {ar
                  ? ({
                      Professional: 'احترافي',
                      Friendly: 'ودود',
                      Educational: 'تعليمي',
                      Inspirational: 'ملهم',
                      Entertaining: 'ترفيهي'
                    } as any)[x]
                  : x}
              </button>
            ))}

          </div>

        </div>

        <Field
          label={ar ? 'تموضع العلامة' : 'Brand Positioning'}
          hint={
            ar
              ? 'ما القيمة التي تقدمها؟'
              : 'What makes your perspective valuable?'
          }
          value={identity.positioning}
          onChange={v => set('positioning', v)}
          placeholder={
            ar
              ? 'أساعد ... على ... من خلال ...'
              : 'I help ... achieve ... through ...'
          }
          multiline
        />

      </div>

      <Button
        full
        onClick={onSave}
      >
        {ar ? 'حفظ ومتابعة' : 'Save & Continue'}
        <ArrowRight size={17} />
      </Button>

    </div>
  );
}

function GrowthPlan({
  tab,
  setTab,
  tasks: done,
  setTasks,
  lang
}: {
  tab: 'short' | 'long';
  setTab: (v: 'short' | 'long') => void;
  tasks: boolean[];
  setTasks: (v: boolean[]) => void;
  lang: string;
}) {
  const ar = lang === 'ar';

  const list = done.slice(
    tab === 'short' ? 0 : 3,
    tab === 'short' ? 3 : 8
  );

  const progress =
    list.filter(Boolean).length / list.length * 100;

  return (
    <>
      <div className="page-intro">

        <span className="eyebrow">
          YOUR PERSONALIZED ROADMAP
        </span>

        <h1>
          {ar ? 'خطة النمو' : 'Growth Plan'}
        </h1>

        <p>
          {ar
            ? 'خطوات عملية تساعدك على بناء حضورك'
            : 'A clear, actionable roadmap to build your influence.'}
        </p>

      </div>

      <div className="segmented">

        <button
          className={tab === 'short' ? 'active' : ''}
          onClick={() => setTab('short')}
        >
          {ar ? 'قصير المدى' : 'Short Term'}
        </button>

        <button
          className={tab === 'long' ? 'active' : ''}
          onClick={() => setTab('long')}
        >
          {ar ? 'طويل المدى' : 'Long Term'}
        </button>

      </div>

      <Card className="growth-progress">

        <div className="progress-ring">
          <b>{Math.round(progress)}%</b>
        </div>

        <div>

          <span className="eyebrow">
            YOUR PROGRESS
          </span>

          <h3>
            {ar
              ? 'أنت على الطريق الصحيح!'
              : "You're on the right track!"}
          </h3>

          <p>
            {list.filter(Boolean).length} of {list.length} objectives completed
          </p>

        </div>

      </Card>

      <div className="task-list">

        {tasks[tab === 'short' ? 0 : 1].map((task, i) => (
          <button
            className={`task-row ${list[i] ? 'done' : ''}`}
            key={task}
            onClick={() => {
              const offset = tab === 'short' ? 0 : 3;
              const next = [...done];

              next[offset + i] = !next[offset + i];

              setTasks(next);
            }}
          >

            <span className="task-check">
              {list[i] && <Check size={16} />}
            </span>

            <span>
              {ar
                ? ({
                    'Create 3 engaging videos': 'أنشئ 3 فيديوهات جذابة',
                    'Grow your audience': 'وسّع جمهورك',
                    'Collaborate with creators': 'تعاون مع صناع محتوى',
                    'Build a recognizable personal brand': 'ابنِ علامة شخصية مميزة',
                    'Establish audience trust': 'عزّز ثقة جمهورك',
                    'Become an authority in your niche': 'كن مرجعًا في مجالك',
                    'Create consistent content': 'حافظ على نشر محتوى منتظم',
                    'Achieve sustainable growth': 'حقق نموًا مستدامًا'
                  } as any)[task]
                : task}
            </span>

            <ChevronRight size={17} />

          </button>
        ))}

      </div>

      <div className="growth-quote">

        <Rocket />

        <div>

          <b>
            {ar
              ? 'كل خطوة صغيرة تصنع فرقًا.'
              : 'Small steps create lasting momentum.'}
          </b>

          <p>
            Keep showing up. Your influence grows with consistency.
          </p>

        </div>

      </div>
    </>
  );
}