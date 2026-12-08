export type AppTab = 'beranda' | 'materi' | 'lab' | 'evaluasi' | 'analitik';

export type QuestionType = 'pg' | 'bs' | 'menjodohkan' | 'isian';
export type CognitiveLevel = 'C1' | 'C2' | 'C3';
export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Sulit';

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export type QuestionVisual =
  | { kind: 'dienes'; value: number; caption?: string }
  | { kind: 'ruler'; lengthCm: number; itemLabel: string; itemType: 'pencil' | 'eraser' | 'clip' | 'marker' | 'bottle' }
  | { kind: 'scale'; valueKg?: number; valueGram?: number; scaleType: 'dial-kg' | 'dial-gram' | 'market' | 'digital'; itemLabel: string }
  | { kind: 'groups'; groups: number; perGroup: number; itemLabel: string; itemShape: 'apple' | 'marble' | 'candy' | 'strawberry' }
  | { kind: 'balance'; leftText: string; rightText: string; highlightUnknown?: boolean };

export interface QuestionItem {
  id: string;
  number: number;
  iktpId: string;
  babId: string;
  tpId: string;
  type: QuestionType;
  cognitive: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  prompt: string;
  contextPassage?: string;
  visual?: QuestionVisual;
  // For 'pg'
  options?: string[];
  correctOptionIndex?: number;
  // For 'bs'
  correctBool?: boolean;
  // For 'menjodohkan'
  pairs?: MatchingPair[];
  // For 'isian'
  acceptedAnswers?: string[];
  answerPlaceholder?: string;
  unitHint?: string;
  // Explanations
  explanationCorrect: string;
  explanationIncorrect: string;
  maxScore: number;
  sourceNote: 'Adaptasi Modul Sumber' | 'Pengembangan Selaras Modul';
}

export interface IKTPTraceability {
  iktpId: string;
  iktpCode: string;
  iktpStatement: string;
  tpId: string;
  tpTitle: string;
  tpStatement: string;
  babId: string;
  babTitle: string;
  prerequisite: string;
  coreMaterial: string;
  contextExample: string;
  understandActivity: string;
  applyActivity: string;
  reflectActivity: string;
  assessmentTypes: string;
  questionIds: string[];
  successCriteria: string;
  remedialPlan: string;
  enrichmentPlan: string;
}

export interface BabInfo {
  id: string;
  code: string;
  title: string;
  cpLabel: string;
  cpIntro: string;
  cpPoints: string[];
  modulPages: string;
  summary: string;
}

export interface LessonSlide {
  title: string;
  narration: string;
  keyFormula?: string;
  visualHint?: QuestionVisual;
}

export interface FormativeMiniQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonUnit {
  iktpId: string;
  babId: string;
  subbabCode: string;
  title: string;
  apersepsi: string;
  pertanyaanPemantik: string;
  tujuanSingkat: string;
  prasyarat: string;
  konsepInti: string[];
  contohKonkret: {
    judul: string;
    soal: string;
    langkah: string[];
    jawaban: string;
    sumber: string;
  };
  miskonsepsiUmum: {
    salahPaham: string;
    pelurusan: string;
  };
  aktivitasMemahami: string;
  aktivitasMengaplikasi: string;
  aktivitasMerefleksi: string;
  slides: LessonSlide[];
  formativeCheck: FormativeMiniQuestion;
  rangkuman: string;
  remedial: string;
  pengayaan: string;
  visual?: QuestionVisual;
}

export interface EvaluationAttempt {
  id: string;
  timestamp: string;
  mode: 'latihan' | 'evaluasi' | 'adaptif';
  studentName: string;
  totalQuestions: number;
  answeredCount: number;
  rawScore: number;
  maxScore: number;
  normalizedScore: number;
  durationSeconds: number;
  iktpBreakdown: Record<string, { earned: number; max: number; correct: number; total: number }>;
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  points: number;
  bestUasScore: number;
  completedLessons: number;
  updatedAt: string;
}

export interface StudentProgress {
  studentName: string;
  completedIktp: string[];
  formativePassedIktp: string[];
  reflections: Record<string, string>;
  gameHighScores: {
    quickMath: number;
    conversionDash: number;
  };
  points: number;
  attempts: EvaluationAttempt[];
  customLogoDataUrl?: string;
}
