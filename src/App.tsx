import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  Type,
  Menu,
  X,
} from 'lucide-react';
import { SCHOOL_IDENTITY } from './data/curriculum';
import { AppTab, EvaluationAttempt, LeaderboardEntry, StudentProgress } from './types/mpi';
import { HomeView } from './components/HomeView';
import { MaterialsView } from './components/MaterialsView';
import { VirtualLabView } from './components/VirtualLabView';
import { QuizEvalView } from './components/QuizEvalView';
import { AnalyticsPortfolioView } from './components/AnalyticsPortfolioView';

const STORAGE_KEY_PROGRESS = 'mpi_sdn_pagebarang01_mat3_progress_v1';
const STORAGE_KEY_LEADERBOARD = 'mpi_sdn_pagebarang01_mat3_leaderboard_v1';
const STORAGE_KEY_THEME = 'mpi_sdn_pagebarang01_mat3_theme_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: 'Siswa Kelas 3',
  completedIktp: [],
  formativePassedIktp: [],
  reflections: {},
  gameHighScores: { quickMath: 0, conversionDash: 0 },
  points: 0,
  attempts: [],
};

function loadInitialProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadInitialLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LEADERBOARD);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('beranda');
  const [selectedBabForMaterials, setSelectedBabForMaterials] = useState<string | undefined>(undefined);
  const [quizInitMode, setQuizInitMode] = useState<'latihan' | 'evaluasi' | 'adaptif'>('latihan');
  const [quizInitIktp, setQuizInitIktp] = useState<string>('all');

  const [progress, setProgress] = useState<StudentProgress>(loadInitialProgress);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(loadInitialLeaderboard);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_THEME) === 'dark';
    } catch {
      return false;
    }
  });
  const [largeText, setLargeText] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_KEY_THEME, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage quota error
    }
  }, [isDark]);

  // Persist student progress & sync local leaderboard
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
    } catch {
      // ignore storage quota error
    }
    setLeaderboard((prev) => {
      const name = progress.studentName || 'Siswa Kelas 3';
      const bestUas = progress.attempts
        .filter((a) => a.mode === 'evaluasi')
        .reduce((m, a) => Math.max(m, a.normalizedScore), 0);
      const existingIdx = prev.findIndex((e) => e.studentName.toLowerCase() === name.toLowerCase());
      const entry: LeaderboardEntry = {
        id: existingIdx >= 0 ? prev[existingIdx].id : `lb-${Date.now()}`,
        studentName: name,
        points: progress.points,
        bestUasScore: bestUas,
        completedLessons: progress.completedIktp.length,
        updatedAt: new Date().toISOString(),
      };
      const next =
        existingIdx >= 0
          ? prev.map((e, i) => (i === existingIdx ? entry : e))
          : [...prev, entry];
      const sorted = next.sort((a, b) => b.points - a.points || b.bestUasScore - a.bestUasScore).slice(0, 10);
      try {
        localStorage.setItem(STORAGE_KEY_LEADERBOARD, JSON.stringify(sorted));
      } catch {
        // ignore
      }
      return sorted;
    });
  }, [progress]);

  // Track scroll position for floating scroll-to-top button
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 240);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track fullscreen changes
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside some preview iframes
    }
  };

  const navigateTo = (tab: AppTab, babId?: string) => {
    if (babId) setSelectedBabForMaterials(babId);
    if (tab === 'evaluasi') {
      setQuizInitMode('latihan');
      setQuizInitIktp('all');
    }
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startUasDirect = () => {
    setQuizInitMode('evaluasi');
    setQuizInitIktp('all');
    setActiveTab('evaluasi');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const practiceSpecificIktp = (iktpId: string) => {
    setQuizInitMode('latihan');
    setQuizInitIktp(iktpId);
    setActiveTab('evaluasi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCompleteIktp = (iktpId: string) => {
    setProgress((prev) => {
      const exists = prev.completedIktp.includes(iktpId);
      const completedIktp = exists
        ? prev.completedIktp.filter((id) => id !== iktpId)
        : [...prev.completedIktp, iktpId];
      return {
        ...prev,
        completedIktp,
        points: exists ? Math.max(0, prev.points - 15) : prev.points + 15,
      };
    });
  };

  const handlePassFormative = (iktpId: string) => {
    setProgress((prev) => {
      if (prev.formativePassedIktp.includes(iktpId)) return prev;
      return {
        ...prev,
        formativePassedIktp: [...prev.formativePassedIktp, iktpId],
        points: prev.points + 10,
      };
    });
  };

  const handleSaveReflection = (iktpId: string, text: string) => {
    setProgress((prev) => {
      const hadBefore = Boolean(prev.reflections[iktpId]);
      return {
        ...prev,
        reflections: { ...prev.reflections, [iktpId]: text },
        points: !hadBefore && text ? prev.points + 10 : prev.points,
      };
    });
  };

  const handleSaveGameScore = (game: 'quickMath' | 'conversionDash', score: number) => {
    setProgress((prev) => ({
      ...prev,
      gameHighScores: {
        ...prev.gameHighScores,
        [game]: Math.max(prev.gameHighScores[game], score),
      },
      points: prev.points + Math.round(score / 5),
    }));
  };

  const handleSaveAttempt = (attempt: EvaluationAttempt) => {
    setProgress((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts],
      points: prev.points + Math.round(attempt.normalizedScore / 2),
    }));
  };

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'materi', label: 'Materi' },
    { id: 'lab', label: 'Lab & Game' },
    { id: 'evaluasi', label: 'Evaluasi UAS' },
    { id: 'analitik', label: 'Analitik & Panduan' },
  ];

  return (
    <div
      className={`min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100 ${
        largeText ? 'text-base sm:text-[17px]' : ''
      }`}
    >
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('beranda');
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-white"
          >
            Matematika Kelas 3
          </a>

          {/* Zone 2: 5 Single-Line Text Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                    active
                      ? 'border-b-2 border-sky-600 font-semibold text-sky-700 dark:border-sky-400 dark:text-sky-300'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={startUasDirect}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Mulai UAS
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Buka menu navigasi"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden dark:border-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                    activeTab === item.id
                      ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Workspace Accessibility & Preferences Bar (below top bar) */}
      <div className="border-b border-slate-200 bg-slate-100/70 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 text-xs">
          <div className="text-slate-600 dark:text-slate-300">
            Murid: <strong className="text-slate-900 dark:text-white">{progress.studentName}</strong>
            <span className="mx-2 text-slate-400">·</span>
            <span>{progress.completedIktp.length}/13 IKTP dikuasai</span>
            <span className="mx-2 text-slate-400">·</span>
            <span className="font-math font-semibold text-amber-700 dark:text-amber-300">{progress.points} poin</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLargeText((v) => !v)}
              aria-pressed={largeText}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Type className="h-3.5 w-3.5" />
              <span>{largeText ? 'Teks Besar: Aktif' : 'Teks Normal'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((v) => !v)}
              aria-pressed={isDark}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-sky-600" />}
              <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-pressed={isFullscreen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              <span>{isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'beranda' && (
          <HomeView progress={progress} onNavigate={navigateTo} onStartUas={startUasDirect} />
        )}
        {activeTab === 'materi' && (
          <MaterialsView
            initialBabId={selectedBabForMaterials}
            progress={progress}
            onToggleCompleteIktp={handleToggleCompleteIktp}
            onPassFormative={handlePassFormative}
            onSaveReflection={handleSaveReflection}
            onGoToLab={() => navigateTo('lab')}
            onPracticeIktp={practiceSpecificIktp}
          />
        )}
        {activeTab === 'lab' && (
          <VirtualLabView
            highScores={progress.gameHighScores}
            onSaveGameScore={handleSaveGameScore}
          />
        )}
        {activeTab === 'evaluasi' && (
          <QuizEvalView
            initialMode={quizInitMode}
            initialIktpFilter={quizInitIktp}
            progress={progress}
            onSaveAttempt={handleSaveAttempt}
            onGoToLesson={(babId) => navigateTo('materi', babId)}
          />
        )}
        {activeTab === 'analitik' && (
          <AnalyticsPortfolioView
            progress={progress}
            leaderboard={leaderboard}
            onUpdateStudentName={(studentName) => setProgress((prev) => ({ ...prev, studentName }))}
            onUploadLogo={(customLogoDataUrl) => setProgress((prev) => ({ ...prev, customLogoDataUrl }))}
            onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
            onPracticeIktp={practiceSpecificIktp}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white py-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-slate-400">
          <div>
            MPI Matematika {SCHOOL_IDENTITY.grade} · {SCHOOL_IDENTITY.school} · Guru: {SCHOOL_IDENTITY.teachers} ({SCHOOL_IDENTITY.academicYear})
          </div>
          <div>Progres belajar tersimpan lokal pada browser perangkat ini.</div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button (Bottom-Right Corner) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Naik ke atas"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-slate-800 shadow-lg hover:border-sky-500 hover:text-sky-700 transition-transform dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400"
        >
          <ArrowUp className="h-4 w-4" />
          <span>Ke Atas</span>
        </button>
      )}
    </div>
  );
}
