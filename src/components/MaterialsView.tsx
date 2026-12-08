import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Sparkles,
  RefreshCw,
  Send,
} from 'lucide-react';
import { BAB_LIST, TRACEABILITY_MATRIX } from '../data/curriculum';
import { LESSON_UNITS } from '../data/lessons';
import { StudentProgress } from '../types/mpi';
import { RenderQuestionVisual } from './MathIllustrations';

interface MaterialsViewProps {
  initialBabId?: string;
  progress: StudentProgress;
  onToggleCompleteIktp: (iktpId: string) => void;
  onPassFormative: (iktpId: string) => void;
  onSaveReflection: (iktpId: string, text: string) => void;
  onGoToLab: () => void;
  onPracticeIktp: (iktpId: string) => void;
}

export const MaterialsView: React.FC<MaterialsViewProps> = ({
  initialBabId,
  progress,
  onToggleCompleteIktp,
  onPassFormative,
  onSaveReflection,
  onGoToLab,
  onPracticeIktp,
}) => {
  const [selectedBabId, setSelectedBabId] = useState<string>(initialBabId || 'bab-1');
  const [selectedIktpId, setSelectedIktpId] = useState<string>('iktp-1.1.1');

  // Slide / Audio-Visual Player state
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Formative mini-check state
  const [formativeChoice, setFormativeChoice] = useState<number | null>(null);
  const [formativeSubmitted, setFormativeSubmitted] = useState<boolean>(false);

  // Reflection draft
  const [reflectionDraft, setReflectionDraft] = useState<string>('');
  const [reflectionSavedToast, setReflectionSavedToast] = useState<boolean>(false);

  useEffect(() => {
    if (initialBabId) {
      setSelectedBabId(initialBabId);
      const firstInBab = LESSON_UNITS.find((u) => u.babId === initialBabId);
      if (firstInBab) setSelectedIktpId(firstInBab.iktpId);
    }
  }, [initialBabId]);

  const currentBab = BAB_LIST.find((b) => b.id === selectedBabId) || BAB_LIST[0];
  const unitsInBab = LESSON_UNITS.filter((u) => u.babId === selectedBabId);
  const currentLesson =
    LESSON_UNITS.find((u) => u.iktpId === selectedIktpId) || unitsInBab[0] || LESSON_UNITS[0];
  const currentTrace = TRACEABILITY_MATRIX.find((t) => t.iktpId === currentLesson.iktpId)!;

  useEffect(() => {
    setSlideIdx(0);
    setFormativeChoice(null);
    setFormativeSubmitted(false);
    setReflectionDraft(progress.reflections[currentLesson.iktpId] || '');
    setReflectionSavedToast(false);
    stopSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLesson.iktpId]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const currentSlide = currentLesson.slides[slideIdx] || currentLesson.slides[0];
  const isCompleted = progress.completedIktp.includes(currentLesson.iktpId);
  const currentIndex = LESSON_UNITS.findIndex((u) => u.iktpId === currentLesson.iktpId);

  const handleBabChange = (babId: string) => {
    setSelectedBabId(babId);
    const first = LESSON_UNITS.find((u) => u.babId === babId);
    if (first) setSelectedIktpId(first.iktpId);
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveReflection(currentLesson.iktpId, reflectionDraft.trim());
    setReflectionSavedToast(true);
    setTimeout(() => setReflectionSavedToast(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Bab Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Materi Pembelajaran Interaktif
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Pilih Bab dan Subbab untuk mempelajari konsep, video slide bersuara, contoh modul, dan latihan formatif.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
          {BAB_LIST.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleBabChange(b.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedBabId === b.id
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {b.code}: {b.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Left Subbab Navigator + Right Lesson Workspace */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Sidebar Subbab List */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">{currentBab.cpLabel}</div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{currentBab.cpIntro}</p>
            <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
              {currentBab.cpPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 space-y-1.5">
            <div className="px-2 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Daftar Subbab ({unitsInBab.length} TP / IKTP)
            </div>
            {unitsInBab.map((unit) => {
              const active = unit.iktpId === currentLesson.iktpId;
              const done = progress.completedIktp.includes(unit.iktpId);
              return (
                <button
                  key={unit.iktpId}
                  type="button"
                  onClick={() => setSelectedIktpId(unit.iktpId)}
                  className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className={`text-[11px] font-semibold ${active ? 'text-sky-100 dark:text-slate-800' : 'text-slate-400'}`}>
                      Subbab {unit.subbabCode} · {unit.iktpId.toUpperCase()}
                    </div>
                    <div className="font-semibold leading-snug">{unit.title}</div>
                  </div>
                  {done && (
                    <CheckCircle2
                      className={`mt-1 h-4 w-4 shrink-0 ${active ? 'text-white dark:text-slate-950' : 'text-emerald-600 dark:text-emerald-400'}`}
                      aria-label="Selesai"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Lesson Content Area */}
        <article className="lg:col-span-8 space-y-6">
          {/* Header Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span>{currentTrace.babTitle}</span>
                <span aria-hidden="true"> · </span>
                <span className="font-semibold text-sky-700 dark:text-sky-300">{currentTrace.iktpCode}</span>
              </div>
              <button
                type="button"
                onClick={() => onToggleCompleteIktp(currentLesson.iktpId)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border border-slate-300 text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-200'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{isCompleted ? 'Sudah Dikuasai' : 'Tandai Selesai'}</span>
              </button>
            </div>

            <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              {currentLesson.subbabCode}. {currentLesson.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              <strong className="text-slate-800 dark:text-slate-100">Rumusan TP:</strong> {currentTrace.tpStatement}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              <strong className="text-slate-800 dark:text-slate-100">Target IKTP:</strong> {currentTrace.iktpStatement}
            </p>
          </div>

          {/* 1. Apersepsi, Pemantik, Tujuan & Prasyarat */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">1. Apersepsi &amp; Pertanyaan Pemantik</h3>
              <button
                type="button"
                onClick={() =>
                  isSpeaking
                    ? stopSpeech()
                    : speakText(`${currentLesson.apersepsi} ${currentLesson.pertanyaanPemantik}`)
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{isSpeaking ? 'Hentikan Suara' : 'Bacakan'}</span>
              </button>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{currentLesson.apersepsi}</p>
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-100">
              <strong>Pertanyaan Pemantik:</strong> {currentLesson.pertanyaanPemantik}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tujuan Belajar</div>
                <p className="mt-1 text-slate-700 dark:text-slate-200">{currentLesson.tujuanSingkat}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Prasyarat</div>
                <p className="mt-1 text-slate-700 dark:text-slate-200">{currentLesson.prasyarat}</p>
              </div>
            </div>
          </div>

          {/* 2. Teater Video/Slide Audio-Visual Interaktif */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  2. Teater Belajar Audio-Visual (Slide Penjelasan)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Putar narasi suara Bahasa Indonesia atau geser antar-slide (100% berjalan offline di browser).
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking
                      ? stopSpeech()
                      : speakText(`${currentSlide.title}. ${currentSlide.narration}`)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  {isSpeaking ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isSpeaking ? 'Jeda Narasi' : 'Putar Narasi'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span>
                  Slide {slideIdx + 1} dari {currentLesson.slides.length}
                </span>
                <div className="flex gap-1.5">
                  {currentLesson.slides.map((s, idx) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        setSlideIdx(idx);
                      }}
                      className={`h-2.5 w-7 rounded-full transition-colors ${
                        idx === slideIdx ? 'bg-sky-600 dark:bg-sky-400' : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{currentSlide.title}</h4>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{currentSlide.narration}</p>

              {currentSlide.keyFormula && (
                <div className="rounded-lg border border-sky-200 bg-white px-4 py-2.5 font-math text-sm font-semibold text-sky-800 dark:border-sky-800 dark:bg-slate-900 dark:text-sky-200">
                  {currentSlide.keyFormula}
                </div>
              )}

              {currentSlide.visualHint && <RenderQuestionVisual visual={currentSlide.visualHint} />}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={slideIdx === 0}
                  onClick={() => {
                    stopSpeech();
                    setSlideIdx((i) => Math.max(0, i - 1));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Slide Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={slideIdx >= currentLesson.slides.length - 1}
                  onClick={() => {
                    stopSpeech();
                    setSlideIdx((i) => Math.min(currentLesson.slides.length - 1, i + 1));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900"
                >
                  <span>Slide Berikutnya</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 3. Penjelasan Konsep, Contoh Konkret & Miskonsepsi */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3. Penjelasan Konsep, Contoh Modul &amp; Miskonsepsi Umum
            </h3>

            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
              {currentLesson.konsepInti.map((poin) => (
                <li key={poin} className="leading-relaxed">
                  {poin}
                </li>
              ))}
            </ul>

            {currentLesson.visual && <RenderQuestionVisual visual={currentLesson.visual} />}

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/35 space-y-2">
              <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                Contoh Konkret · {currentLesson.contohKonkret.judul}
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{currentLesson.contohKonkret.soal}</p>
              <ol className="list-decimal pl-5 text-sm text-slate-700 dark:text-slate-200 space-y-1">
                {currentLesson.contohKonkret.langkah.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ol>
              <div className="pt-1 font-math text-sm font-bold text-emerald-800 dark:text-emerald-300">
                Jawaban: {currentLesson.contohKonkret.jawaban}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Rujukan: {currentLesson.contohKonkret.sumber}
              </div>
            </div>

            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-800/70 dark:bg-rose-950/35 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 dark:text-rose-300">
                <AlertTriangle className="h-4 w-4" />
                <span>Hati-Hati Miskonsepsi Umum!</span>
              </div>
              <p className="text-sm text-rose-950 dark:text-rose-100">
                <strong>Kesalahan yang sering terjadi:</strong> {currentLesson.miskonsepsiUmum.salahPaham}
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-200">
                <strong>Cara yang benar:</strong> {currentLesson.miskonsepsiUmum.pelurusan}
              </p>
            </div>
          </div>

          {/* 4. Aktivitas 3 Pengalaman Belajar & Cek Formatif */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              4. Aktivitas Belajar &amp; Cek Pemahaman Formatif
            </h3>

            <div className="grid gap-3 sm:grid-cols-3 text-sm">
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="text-xs font-bold text-sky-700 dark:text-sky-300">Memahami</div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{currentLesson.aktivitasMemahami}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Mengaplikasi</div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{currentLesson.aktivitasMengaplikasi}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300">Merefleksi</div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{currentLesson.aktivitasMerefleksi}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onGoToLab}
                className="rounded-lg border border-sky-300 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200"
              >
                Coba di Laboratorium Virtual →
              </button>
              <button
                type="button"
                onClick={() => onPracticeIktp(currentLesson.iktpId)}
                className="rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                Latihan 4 Soal Khusus {currentTrace.iktpCode} →
              </button>
            </div>

            {/* Mini Formative Check */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60 space-y-3">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Latihan Formatif Cepat</div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{currentLesson.formativeCheck.question}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {currentLesson.formativeCheck.options.map((opt, idx) => {
                  const chosen = formativeChoice === idx;
                  const isRight = idx === currentLesson.formativeCheck.correctIndex;
                  let style =
                    'border-slate-200 bg-white text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
                  if (formativeSubmitted) {
                    if (isRight) style = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-100';
                    else if (chosen) style = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-100';
                  } else if (chosen) {
                    style = 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={formativeSubmitted}
                      onClick={() => setFormativeChoice(idx)}
                      className={`rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={formativeChoice === null || formativeSubmitted}
                  onClick={() => {
                    setFormativeSubmitted(true);
                    if (formativeChoice === currentLesson.formativeCheck.correctIndex) {
                      onPassFormative(currentLesson.iktpId);
                    }
                  }}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50 hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  Periksa Jawaban
                </button>
                {formativeSubmitted && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormativeChoice(null);
                      setFormativeSubmitted(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:underline dark:text-slate-300"
                  >
                    <RefreshCw className="h-3 w-3" /> Coba Lagi
                  </button>
                )}
              </div>
              {formativeSubmitted && (
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  <strong>
                    {formativeChoice === currentLesson.formativeCheck.correctIndex ? 'Benar!' : 'Belum tepat.'}
                  </strong>{' '}
                  {currentLesson.formativeCheck.explanation}
                </p>
              )}
            </div>
          </div>

          {/* 5. Refleksi, Rangkuman, Remedial & Pengayaan */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              5. Rangkuman, Refleksi Murid &amp; Tindak Lanjut
            </h3>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
              <strong>Rangkuman:</strong> {currentLesson.rangkuman}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                <div className="text-xs font-bold text-amber-800 dark:text-amber-300">Program Remedial</div>
                <p className="mt-1 text-slate-700 dark:text-slate-200">{currentLesson.remedial}</p>
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-900/60 dark:bg-sky-950/30">
                <div className="flex items-center gap-1 text-xs font-bold text-sky-800 dark:text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Program Pengayaan</span>
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-200">{currentLesson.pengayaan}</p>
              </div>
            </div>

            <form onSubmit={handleSaveReflection} className="space-y-2">
              <label htmlFor="reflection-input" className="block text-sm font-semibold text-slate-900 dark:text-white">
                Catatan Refleksi Kamu ({currentTrace.iktpCode})
              </label>
              <textarea
                id="reflection-input"
                rows={2}
                value={reflectionDraft}
                onChange={(e) => setReflectionDraft(e.target.value)}
                placeholder="Tuliskan hal baru yang kamu pahami atau bagian yang masih perlu dilatih..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Simpan ke Portofolio</span>
                </button>
                {reflectionSavedToast && (
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Tersimpan di portofolio lokal!
                  </span>
                )}
              </div>
            </form>

            {/* Prev / Next Subbab Navigation */}
            <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIndex <= 0}
                onClick={() => {
                  const prev = LESSON_UNITS[currentIndex - 1];
                  if (prev) {
                    setSelectedBabId(prev.babId);
                    setSelectedIktpId(prev.iktpId);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Subbab Sebelumnya</span>
              </button>
              <button
                type="button"
                disabled={currentIndex >= LESSON_UNITS.length - 1}
                onClick={() => {
                  const next = LESSON_UNITS[currentIndex + 1];
                  if (next) {
                    setSelectedBabId(next.babId);
                    setSelectedIktpId(next.iktpId);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
              >
                <span>Subbab Berikutnya</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
