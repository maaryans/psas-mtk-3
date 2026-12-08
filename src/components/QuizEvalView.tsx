import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Volume2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Flag,
} from 'lucide-react';
import { BAB_LIST, TRACEABILITY_MATRIX } from '../data/curriculum';
import { QUESTION_BANK } from '../data/questions';
import { EvaluationAttempt, QuestionItem, StudentProgress } from '../types/mpi';
import { RenderQuestionVisual } from './MathIllustrations';

interface QuizEvalViewProps {
  initialMode?: 'latihan' | 'evaluasi' | 'adaptif';
  initialIktpFilter?: string;
  progress: StudentProgress;
  onSaveAttempt: (attempt: EvaluationAttempt) => void;
  onGoToLesson: (babId: string) => void;
}

type UserAnswerValue = number | boolean | string | Record<string, string>;

function normalizeText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\./g, '');
}

function evaluateQuestion(q: QuestionItem, ans: UserAnswerValue | undefined): {
  isAnswered: boolean;
  earned: number;
  isFullyCorrect: boolean;
} {
  if (ans === undefined || ans === null) {
    return { isAnswered: false, earned: 0, isFullyCorrect: false };
  }
  if (q.type === 'pg') {
    const ok = ans === q.correctOptionIndex;
    return { isAnswered: true, earned: ok ? q.maxScore : 0, isFullyCorrect: ok };
  }
  if (q.type === 'bs') {
    const ok = ans === q.correctBool;
    return { isAnswered: true, earned: ok ? q.maxScore : 0, isFullyCorrect: ok };
  }
  if (q.type === 'isian') {
    const val = String(ans).trim();
    if (!val) return { isAnswered: false, earned: 0, isFullyCorrect: false };
    const norm = normalizeText(val);
    const ok = (q.acceptedAnswers || []).some((acc) => normalizeText(acc) === norm);
    return { isAnswered: true, earned: ok ? q.maxScore : 0, isFullyCorrect: ok };
  }
  if (q.type === 'menjodohkan') {
    const map = ans as Record<string, string>;
    const pairs = q.pairs || [];
    const filledCount = pairs.filter((p) => Boolean(map[p.id])).length;
    if (filledCount === 0) return { isAnswered: false, earned: 0, isFullyCorrect: false };
    const correctPairs = pairs.filter((p) => map[p.id] === p.right).length;
    const earned = Number(((correctPairs / pairs.length) * q.maxScore).toFixed(2));
    return {
      isAnswered: filledCount === pairs.length,
      earned,
      isFullyCorrect: correctPairs === pairs.length,
    };
  }
  return { isAnswered: false, earned: 0, isFullyCorrect: false };
}

function getShuffledRightOptions(q: QuestionItem): string[] {
  const rights = (q.pairs || []).map((p) => p.right);
  if (rights.length <= 1) return rights;
  // Deterministic rotation based on question number so options are never identically aligned
  const shift = (q.number % (rights.length - 1)) + 1;
  return [...rights.slice(shift), ...rights.slice(0, shift)];
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const QuizEvalView: React.FC<QuizEvalViewProps> = ({
  initialMode = 'latihan',
  initialIktpFilter = 'all',
  progress,
  onSaveAttempt,
  onGoToLesson,
}) => {
  const [mode, setMode] = useState<'latihan' | 'evaluasi' | 'adaptif'>(initialMode);
  const [babFilter, setBabFilter] = useState<string>('all');
  const [iktpFilter, setIktpFilter] = useState<string>(initialIktpFilter);
  const [typeFilter, setTypeFilter] = useState<string>('all');

  // Active session state
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, UserAnswerValue>>({});
  const [checkedPractice, setCheckedPractice] = useState<Record<string, boolean>>({});
  const [selectedMatchLeft, setSelectedMatchLeft] = useState<string | null>(null);

  // Evaluasi UAS timer & submission
  const UAS_DURATION = 52 * 60; // 52 menit sesuai spesifikasi
  const [uasStarted, setUasStarted] = useState<boolean>(initialMode === 'evaluasi');
  const [secondsLeft, setSecondsLeft] = useState<number>(UAS_DURATION);
  const [submittedAttempt, setSubmittedAttempt] = useState<EvaluationAttempt | null>(null);
  const [confirmSubmitWarning, setConfirmSubmitWarning] = useState<boolean>(false);

  // Adaptive quiz state
  const [adaptiveStep, setAdaptiveStep] = useState<number>(0);
  const [adaptiveLevel, setAdaptiveLevel] = useState<'Mudah' | 'Sedang' | 'Sulit'>('Sedang');
  const [adaptiveHistory, setAdaptiveHistory] = useState<
    { question: QuestionItem; correct: boolean; level: string }[]
  >([]);
  const [adaptiveCurrentId, setAdaptiveCurrentId] = useState<string>('Q02');

  useEffect(() => {
    setMode(initialMode);
    if (initialMode === 'evaluasi') {
      setUasStarted(true);
      setSecondsLeft(UAS_DURATION);
      setSubmittedAttempt(null);
      setAnswers({});
      setCurrentIdx(0);
    }
  }, [initialMode, UAS_DURATION]);

  useEffect(() => {
    if (initialIktpFilter && initialIktpFilter !== 'all') {
      setIktpFilter(initialIktpFilter);
      setMode('latihan');
      setCurrentIdx(0);
    }
  }, [initialIktpFilter]);

  const activeQuestions = useMemo(() => {
    if (mode === 'evaluasi') return QUESTION_BANK;
    return QUESTION_BANK.filter((q) => {
      if (babFilter !== 'all' && q.babId !== babFilter) return false;
      if (iktpFilter !== 'all' && q.iktpId !== iktpFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      return true;
    });
  }, [mode, babFilter, iktpFilter, typeFilter]);

  const currentQuestion: QuestionItem | undefined =
    mode === 'adaptif'
      ? QUESTION_BANK.find((q) => q.id === adaptiveCurrentId) || QUESTION_BANK[0]
      : activeQuestions[Math.min(currentIdx, Math.max(0, activeQuestions.length - 1))];

  // Timer countdown for Evaluasi UAS
  useEffect(() => {
    if (mode !== 'evaluasi' || !uasStarted || submittedAttempt) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, uasStarted, submittedAttempt]);

  useEffect(() => {
    if (mode === 'evaluasi' && uasStarted && !submittedAttempt && secondsLeft === 0) {
      finalizeEvaluation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  useEffect(() => {
    setSelectedMatchLeft(null);
  }, [currentQuestion?.id]);

  const speakQuestion = (q: QuestionItem) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const text = `${q.contextPassage ? q.contextPassage + '. ' : ''}${q.prompt}`;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  };

  const finalizeEvaluation = () => {
    const iktpBreakdown: EvaluationAttempt['iktpBreakdown'] = {};
    let rawScore = 0;
    let answeredCount = 0;

    for (const q of QUESTION_BANK) {
      const res = evaluateQuestion(q, answers[q.id]);
      if (res.isAnswered) answeredCount += 1;
      rawScore += res.earned;

      if (!iktpBreakdown[q.iktpId]) {
        iktpBreakdown[q.iktpId] = { earned: 0, max: 0, correct: 0, total: 0 };
      }
      iktpBreakdown[q.iktpId].earned += res.earned;
      iktpBreakdown[q.iktpId].max += q.maxScore;
      iktpBreakdown[q.iktpId].total += 1;
      if (res.isFullyCorrect) iktpBreakdown[q.iktpId].correct += 1;
    }

    const maxScore = QUESTION_BANK.length; // 52
    const normalizedScore = Math.round((rawScore / maxScore) * 100);
    const attempt: EvaluationAttempt = {
      id: `att-${Date.now()}`,
      timestamp: new Date().toISOString(),
      mode: 'evaluasi',
      studentName: progress.studentName || 'Siswa Kelas 3',
      totalQuestions: maxScore,
      answeredCount,
      rawScore: Number(rawScore.toFixed(2)),
      maxScore,
      normalizedScore,
      durationSeconds: UAS_DURATION - secondsLeft,
      iktpBreakdown,
    };

    setSubmittedAttempt(attempt);
    setConfirmSubmitWarning(false);
    onSaveAttempt(attempt);
  };

  const handleSavePracticeSnapshot = () => {
    if (activeQuestions.length === 0) return;
    const iktpBreakdown: EvaluationAttempt['iktpBreakdown'] = {};
    let rawScore = 0;
    let answeredCount = 0;
    for (const q of activeQuestions) {
      const res = evaluateQuestion(q, answers[q.id]);
      if (res.isAnswered) answeredCount += 1;
      rawScore += res.earned;
      if (!iktpBreakdown[q.iktpId]) {
        iktpBreakdown[q.iktpId] = { earned: 0, max: 0, correct: 0, total: 0 };
      }
      iktpBreakdown[q.iktpId].earned += res.earned;
      iktpBreakdown[q.iktpId].max += q.maxScore;
      iktpBreakdown[q.iktpId].total += 1;
      if (res.isFullyCorrect) iktpBreakdown[q.iktpId].correct += 1;
    }
    const maxScore = activeQuestions.length;
    onSaveAttempt({
      id: `lat-${Date.now()}`,
      timestamp: new Date().toISOString(),
      mode: 'latihan',
      studentName: progress.studentName || 'Siswa Kelas 3',
      totalQuestions: maxScore,
      answeredCount,
      rawScore: Number(rawScore.toFixed(2)),
      maxScore,
      normalizedScore: Math.round((rawScore / maxScore) * 100),
      durationSeconds: 0,
      iktpBreakdown,
    });
  };

  const handleCheckAdaptive = () => {
    if (!currentQuestion) return;
    const res = evaluateQuestion(currentQuestion, answers[currentQuestion.id]);
    setCheckedPractice((prev) => ({ ...prev, [currentQuestion.id]: true }));
    const nextHistory = [
      ...adaptiveHistory.filter((h) => h.question.id !== currentQuestion.id),
      { question: currentQuestion, correct: res.isFullyCorrect, level: adaptiveLevel },
    ];
    setAdaptiveHistory(nextHistory);

    // Pick next level based on response
    const nextLvl: 'Mudah' | 'Sedang' | 'Sulit' = res.isFullyCorrect
      ? adaptiveLevel === 'Mudah'
        ? 'Sedang'
        : 'Sulit'
      : adaptiveLevel === 'Sulit'
        ? 'Sedang'
        : 'Mudah';
    setAdaptiveLevel(nextLvl);
  };

  const goNextAdaptive = () => {
    const seenIds = new Set(adaptiveHistory.map((h) => h.question.id));
    seenIds.add(adaptiveCurrentId);
    const poolByLevel = QUESTION_BANK.filter((q) => !seenIds.has(q.id) && q.difficulty === adaptiveLevel);
    const fallbackPool = QUESTION_BANK.filter((q) => !seenIds.has(q.id));
    const nextQ = poolByLevel[0] || fallbackPool[0];
    if (nextQ) {
      setAdaptiveCurrentId(nextQ.id);
      setAdaptiveStep((s) => s + 1);
    }
  };

  const resetUas = () => {
    setAnswers({});
    setCheckedPractice({});
    setSubmittedAttempt(null);
    setConfirmSubmitWarning(false);
    setSecondsLeft(UAS_DURATION);
    setCurrentIdx(0);
    setUasStarted(true);
  };

  const renderQuestionInteractiveBody = (q: QuestionItem, locked: boolean) => {
    const val = answers[q.id];

    if (q.type === 'pg') {
      return (
        <div className="space-y-2.5">
          {(q.options || []).map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            const selected = val === idx;
            const isCorrect = idx === q.correctOptionIndex;
            let cls =
              'border-slate-200 bg-white text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
            if (locked) {
              if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100';
              else if (selected) cls = 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100';
            } else if (selected) {
              cls = 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={locked}
                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${cls}`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/25 font-math text-xs font-bold">
                  {letter}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (q.type === 'bs') {
      return (
        <div className="grid grid-cols-2 gap-3 max-w-md">
          {[
            { label: 'Benar', boolVal: true },
            { label: 'Salah', boolVal: false },
          ].map((item) => {
            const selected = val === item.boolVal;
            const isCorrect = q.correctBool === item.boolVal;
            let cls =
              'border-slate-200 bg-white text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
            if (locked) {
              if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100';
              else if (selected) cls = 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100';
            } else if (selected) {
              cls = 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100';
            }
            return (
              <button
                key={item.label}
                type="button"
                disabled={locked}
                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: item.boolVal }))}
                className={`rounded-xl border px-4 py-3.5 text-center text-sm font-bold transition-colors ${cls}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      );
    }

    if (q.type === 'menjodohkan') {
      const pairs = q.pairs || [];
      const currentMap = (val as Record<string, string>) || {};
      const rightOptions = getShuffledRightOptions(q);

      return (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cara menjawab: klik satu kotak di sebelah <strong>kiri</strong>, lalu klik pasangannya di sebelah <strong>kanan</strong> (atau pilih lewat daftar pilihan).
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Pernyataan Kiri</div>
              {pairs.map((p, idx) => {
                const chosenRight = currentMap[p.id];
                const isSelectedLeft = selectedMatchLeft === p.id;
                const isRightCorrect = chosenRight === p.right;
                let borderCls = 'border-slate-200 dark:border-slate-700';
                if (locked) {
                  borderCls = isRightCorrect
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40'
                    : 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40';
                } else if (isSelectedLeft) {
                  borderCls = 'border-sky-600 bg-sky-50 dark:border-sky-400 dark:bg-sky-950/50';
                }
                return (
                  <div key={p.id} className={`rounded-xl border p-3 ${borderCls}`}>
                    <button
                      type="button"
                      disabled={locked}
                      onClick={() => setSelectedMatchLeft(isSelectedLeft ? null : p.id)}
                      className="w-full text-left text-sm font-semibold text-slate-900 dark:text-white"
                    >
                      {idx + 1}. {p.left}
                    </button>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <select
                        aria-label={`Pasangan untuk ${p.left}`}
                        disabled={locked}
                        value={chosenRight || ''}
                        onChange={(e) => {
                          const next = { ...currentMap, [p.id]: e.target.value };
                          if (!e.target.value) delete next[p.id];
                          setAnswers((prev) => ({ ...prev, [q.id]: next }));
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium dark:border-slate-600 dark:bg-slate-800"
                      >
                        <option value="">-- Pilih pasangan --</option>
                        {rightOptions.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                    {locked && !isRightCorrect && (
                      <div className="mt-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        Kunci: {p.right}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Pilihan Kanan {selectedMatchLeft ? '(Klik untuk memasangkan!)' : ''}
              </div>
              {rightOptions.map((r) => {
                const usedBy = pairs.find((p) => currentMap[p.id] === r);
                return (
                  <button
                    key={r}
                    type="button"
                    disabled={locked || !selectedMatchLeft}
                    onClick={() => {
                      if (!selectedMatchLeft) return;
                      const next = { ...currentMap, [selectedMatchLeft]: r };
                      setAnswers((prev) => ({ ...prev, [q.id]: next }));
                      setSelectedMatchLeft(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-colors ${
                      selectedMatchLeft
                        ? 'border-sky-400 bg-sky-50/70 hover:bg-sky-100 dark:border-sky-600 dark:bg-sky-950/40'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70'
                    }`}
                  >
                    <span>{r}</span>
                    {usedBy && (
                      <span className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                        Dipilih #{pairs.indexOf(usedBy) + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // Isian singkat
    return (
      <div className="max-w-md space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="text"
            disabled={locked}
            value={typeof val === 'string' ? val : ''}
            onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
            placeholder={q.answerPlaceholder || 'Ketik jawaban di sini...'}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-math text-base dark:border-slate-700 dark:bg-slate-900"
          />
          {q.unitHint && (
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
              {q.unitHint}
            </span>
          )}
        </div>
        {locked && (
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            Kunci jawaban: {q.acceptedAnswers?.[0]}
          </div>
        )}
      </div>
    );
  };

  const answeredInUas = useMemo(
    () => QUESTION_BANK.filter((q) => evaluateQuestion(q, answers[q.id]).isAnswered).length,
    [answers]
  );

  return (
    <section className="space-y-6">
      {/* Header & Mode Switch */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Kuis Adaptif, Mode Latihan &amp; Evaluasi UAS
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Total bank soal: 52 butir terkalibrasi (13 PG · 13 Benar/Salah · 13 Menjodohkan · 13 Isian Singkat) — 4 soal per IKTP.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
          {[
            { id: 'latihan' as const, label: 'Mode Latihan' },
            { id: 'adaptif' as const, label: 'Kuis Adaptif' },
            { id: 'evaluasi' as const, label: 'Simulasi UAS (52 Soal · 52 Menit)' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setCurrentIdx(0);
                if (m.id === 'evaluasi' && !uasStarted) {
                  setUasStarted(true);
                  setSecondsLeft(UAS_DURATION);
                }
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                mode === m.id
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* PRACTICE FILTERS */}
      {mode === 'latihan' && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter Latihan:</span>
          </div>
          <select
            aria-label="Filter Bab"
            value={babFilter}
            onChange={(e) => {
              setBabFilter(e.target.value);
              setIktpFilter('all');
              setCurrentIdx(0);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">Semua Bab (1–3)</option>
            {BAB_LIST.map((b) => (
              <option key={b.id} value={b.id}>
                {b.code}: {b.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter IKTP"
            value={iktpFilter}
            onChange={(e) => {
              setIktpFilter(e.target.value);
              setCurrentIdx(0);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">Semua IKTP (13 IKTP)</option>
            {TRACEABILITY_MATRIX.filter((t) => babFilter === 'all' || t.babId === babFilter).map((t) => (
              <option key={t.iktpId} value={t.iktpId}>
                {t.iktpCode} — {t.tpTitle.replace(/^Subbab \d+\.\d+ \/ TP: /, '')}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter Bentuk Soal"
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentIdx(0);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">Semua Bentuk (PG, B/S, Jodohkan, Isian)</option>
            <option value="pg">Pilihan Ganda Tunggal (13)</option>
            <option value="bs">Benar / Salah (13)</option>
            <option value="menjodohkan">Menjodohkan (13)</option>
            <option value="isian">Isian Singkat (13)</option>
          </select>

          <button
            type="button"
            onClick={handleSavePracticeSnapshot}
            className="ml-auto rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
          >
            Simpan Skor Latihan ke Analitik
          </button>
        </div>
      )}

      {/* EVALUASI UAS TOP BAR (TIMER & PROGRESS) */}
      {mode === 'evaluasi' && !submittedAttempt && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sky-200 bg-sky-50/80 p-4 dark:border-sky-800 dark:bg-sky-950/40">
          <div className="flex items-center gap-4 text-sm font-semibold">
            <span className="flex items-center gap-1.5 text-sky-900 dark:text-sky-100">
              <Clock className="h-4 w-4" />
              Sisa Waktu: <span className="font-math text-base">{formatTimer(secondsLeft)}</span>
            </span>
            <span className="text-slate-600 dark:text-slate-300">
              Terjawab: <span className="font-math">{answeredInUas} / 52</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            {!confirmSubmitWarning ? (
              <button
                type="button"
                onClick={() => {
                  if (answeredInUas < 52) setConfirmSubmitWarning(true);
                  else finalizeEvaluation();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Flag className="h-3.5 w-3.5" />
                <span>Kumpulkan UAS</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs dark:border-amber-700 dark:bg-amber-950/60">
                <span className="font-medium text-amber-900 dark:text-amber-100">
                  Masih ada {52 - answeredInUas} soal kosong. Tetap kumpulkan?
                </span>
                <button
                  type="button"
                  onClick={finalizeEvaluation}
                  className="rounded bg-emerald-600 px-2.5 py-1 font-bold text-white"
                >
                  Ya, Kumpulkan
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmSubmitWarning(false)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Lanjutkan Mengerjakan
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADAPTIVE BANNER */}
      {mode === 'adaptif' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-800/70 dark:bg-amber-950/35">
          <div className="text-sm">
            <span className="font-bold text-amber-900 dark:text-amber-200">Jalur Kuis Adaptif</span>
            <span className="mx-2 text-slate-400">·</span>
            <span className="text-slate-700 dark:text-slate-200">
              Tingkat Kesulitan Saat Ini: <strong className="font-math">{adaptiveLevel}</strong>
            </span>
            <span className="mx-2 text-slate-400">·</span>
            <span className="text-slate-600 dark:text-slate-300">
              Soal Dijawab: <strong className="font-math">{adaptiveHistory.length}</strong>
            </span>
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-300">
            Benar → level naik · Salah → turun ke Mudah &amp; rekomendasi materi IKTP
          </div>
        </div>
      )}

      {/* EVALUASI RESULT VIEW */}
      {mode === 'evaluasi' && submittedAttempt && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Hasil Simulasi Ulangan Akhir Semester
                </div>
                <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                  Nilai Kamu: <span className="font-math text-sky-600 dark:text-sky-400">{submittedAttempt.normalizedScore}</span> / 100
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Skor mentah: <strong className="font-math">{submittedAttempt.rawScore} / {submittedAttempt.maxScore}</strong> poin ·
                  Dijawab: <strong className="font-math">{submittedAttempt.answeredCount} / 52</strong> ·
                  Durasi: <strong className="font-math">{formatTimer(submittedAttempt.durationSeconds)}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={resetUas}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Ulangi Simulasi UAS</span>
              </button>
            </div>

            {/* IKTP Breakdown Grid */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TRACEABILITY_MATRIX.map((t) => {
                const stat = submittedAttempt.iktpBreakdown[t.iktpId];
                const pct = stat ? Math.round((stat.earned / stat.max) * 100) : 0;
                const needRemedial = pct < 75;
                return (
                  <div
                    key={t.iktpId}
                    className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-slate-500 dark:text-slate-400">{t.iktpCode}</span>
                        <span className={needRemedial ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}>
                          {pct}% ({needRemedial ? 'Perlu Remedial' : 'Tuntas'})
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2">
                        {t.tpTitle.replace(/^Subbab \d+\.\d+ \/ TP: /, '')}
                      </div>
                    </div>
                    {needRemedial && (
                      <button
                        type="button"
                        onClick={() => onGoToLesson(t.babId)}
                        className="mt-2 text-left text-[11px] font-semibold text-sky-600 hover:underline dark:text-sky-400"
                      >
                        Pelajari ulang di {t.babTitle.split(':')[0]} →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Full 52-Question Review with Explanations */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Pembahasan Lengkap 52 Soal UAS
            </h3>
            <div className="space-y-4">
              {QUESTION_BANK.map((q) => {
                const res = evaluateQuestion(q, answers[q.id]);
                return (
                  <div key={q.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        Soal #{q.number} · {q.iktpId.toUpperCase()} · {q.cognitive} · {q.difficulty}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-bold ${
                          res.isFullyCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {res.isFullyCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                        Skor: {res.earned} / {q.maxScore}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      <strong>Pembahasan:</strong>{' '}
                      {res.isFullyCorrect ? q.explanationCorrect : q.explanationIncorrect}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE QUESTION WORKSPACE */}
      {!(mode === 'evaluasi' && submittedAttempt) && currentQuestion && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Question Card */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-bold text-slate-900 dark:text-white">
                  {mode === 'adaptif'
                    ? `Soal Adaptif #${adaptiveStep + 1}`
                    : `Soal ${currentIdx + 1} dari ${activeQuestions.length}`}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{currentQuestion.iktpId.toUpperCase()}</span>
                <span aria-hidden="true"> · </span>
                <span>{currentQuestion.cognitive}</span>
                <span aria-hidden="true"> · </span>
                <span>{currentQuestion.difficulty}</span>
                <span aria-hidden="true"> · </span>
                <span>{currentQuestion.sourceNote}</span>
              </div>

              <button
                type="button"
                onClick={() => speakQuestion(currentQuestion)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Bacakan Soal</span>
              </button>
            </div>

            {currentQuestion.contextPassage && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                {currentQuestion.contextPassage}
              </div>
            )}

            {currentQuestion.visual && <RenderQuestionVisual visual={currentQuestion.visual} />}

            <div className="space-y-1">
              <div className="text-[11px] font-medium text-slate-400">
                Indikator: {currentQuestion.indicator}
              </div>
              <h2 className="text-base sm:text-lg font-bold leading-snug text-slate-900 dark:text-white">
                {currentQuestion.prompt}
              </h2>
            </div>

            {renderQuestionInteractiveBody(
              currentQuestion,
              mode !== 'evaluasi' && Boolean(checkedPractice[currentQuestion.id])
            )}

            {/* Action Buttons in Practice & Adaptive Mode */}
            {mode !== 'evaluasi' && (
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  {!checkedPractice[currentQuestion.id] ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (mode === 'adaptif') handleCheckAdaptive();
                        else setCheckedPractice((prev) => ({ ...prev, [currentQuestion.id]: true }));
                      }}
                      className="rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                    >
                      Periksa Jawaban &amp; Lihat Pembahasan
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setCheckedPractice((prev) => ({ ...prev, [currentQuestion.id]: false }));
                          setAnswers((prev) => {
                            const next = { ...prev };
                            delete next[currentQuestion.id];
                            return next;
                          });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Ulangi Soal Ini</span>
                      </button>

                      {mode === 'adaptif' && (
                        <button
                          type="button"
                          onClick={goNextAdaptive}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Lanjut Soal Adaptif Berikutnya ({adaptiveLevel})</span>
                        </button>
                      )}
                    </>
                  )}
                </div>

                {checkedPractice[currentQuestion.id] && (() => {
                  const res = evaluateQuestion(currentQuestion, answers[currentQuestion.id]);
                  return (
                    <div
                      className={`rounded-xl border p-4 text-sm space-y-2 ${
                        res.isFullyCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                          : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold">
                        {res.isFullyCorrect ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0" />
                        )}
                        <span>
                          {res.isFullyCorrect
                            ? `Benar! (+${res.earned} poin)`
                            : `Belum tepat (Skor ${res.earned} / ${currentQuestion.maxScore})`}
                        </span>
                      </div>
                      <p>{res.isFullyCorrect ? currentQuestion.explanationCorrect : currentQuestion.explanationIncorrect}</p>
                      {!res.isFullyCorrect && (
                        <button
                          type="button"
                          onClick={() => onGoToLesson(currentQuestion.babId)}
                          className="text-xs font-bold underline"
                        >
                          Pelajari kembali materi {currentQuestion.iktpId.toUpperCase()} →
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Prev / Next Navigation */}
            {mode !== 'adaptif' && (
              <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIdx <= 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Soal Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={currentIdx >= activeQuestions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                >
                  <span>Soal Berikutnya</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right Navigator Grid */}
          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-3">
            {mode !== 'adaptif' ? (
              <>
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Navigator Nomor Soal ({activeQuestions.length} butir)
                </div>
                <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5">
                  {activeQuestions.map((q, idx) => {
                    const active = idx === currentIdx;
                    const res = evaluateQuestion(q, answers[q.id]);
                    const checked = mode === 'latihan' && checkedPractice[q.id];
                    let btnCls =
                      'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
                    if (active) {
                      btnCls = 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950';
                    } else if (checked) {
                      btnCls = res.isFullyCorrect
                        ? 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                        : 'border-rose-500 bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200';
                    } else if (res.isAnswered) {
                      btnCls = 'border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200';
                    }
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-9 rounded-lg border font-math text-xs font-bold transition-colors ${btnCls}`}
                      >
                        {q.number}
                      </button>
                    );
                  })}
                </div>
                <div className="border-t border-slate-200 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400 space-y-1">
                  <div>Distribusi: PG (1–13) · B/S (14–26) · Jodohkan (27–39) · Isian (40–52)</div>
                  <div>Bobot: 1 poin/butir, nilai akhir = (Skor ÷ 52) × 100.</div>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Riwayat Adaptif ({adaptiveHistory.length} soal)
                </div>
                {adaptiveHistory.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Jawab soal pertama untuk melihat bagaimana sistem menyesuaikan kesulitan secara otomatis!
                  </p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {adaptiveHistory.map((item) => (
                      <li
                        key={item.question.id}
                        className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-800"
                      >
                        <span>
                          #{item.question.number} ({item.level})
                        </span>
                        <span className={item.correct ? 'font-bold text-emerald-600' : 'font-bold text-rose-600'}>
                          {item.correct ? 'Benar' : 'Salah'}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
};
