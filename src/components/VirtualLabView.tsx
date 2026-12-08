import React, { useMemo, useState } from 'react';
import {
  Blocks,
  Scale,
  Ruler,
  Gamepad2,
  GitBranch,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import { DienesBlocksVisual, RulerVisual, ScaleVisual } from './MathIllustrations';

interface VirtualLabViewProps {
  highScores: { quickMath: number; conversionDash: number };
  onSaveGameScore: (game: 'quickMath' | 'conversionDash', score: number) => void;
}

type LabTab = 'blok' | 'kalimat' | 'ukur' | 'flowchart' | 'game';

const LENGTH_LADDER = [
  { unit: 'km', label: 'Kilometer', factorToM: 1000 },
  { unit: 'hm', label: 'Hektometer', factorToM: 100 },
  { unit: 'dam', label: 'Dekameter', factorToM: 10 },
  { unit: 'm', label: 'Meter', factorToM: 1 },
  { unit: 'dm', label: 'Desimeter', factorToM: 0.1 },
  { unit: 'cm', label: 'Sentimeter', factorToM: 0.01 },
  { unit: 'mm', label: 'Milimeter', factorToM: 0.001 },
];

const WEIGHT_LADDER = [
  { unit: 'ton', label: 'Ton', factorToG: 1000000 },
  { unit: 'kuintal', label: 'Kuintal', factorToG: 100000 },
  { unit: 'kg', label: 'Kilogram', factorToG: 1000 },
  { unit: 'hg (ons)', label: 'Hektogram / Ons', factorToG: 100 },
  { unit: 'dag', label: 'Dekagram', factorToG: 10 },
  { unit: 'g', label: 'Gram', factorToG: 1 },
  { unit: 'cg', label: 'Centigram', factorToG: 0.01 },
];

const FLOWCHART_MODULES = [
  {
    id: 'compare',
    title: 'Alur Membandingkan Bilangan 3 Angka',
    steps: [
      { label: '1. Cek Angka Ratusan (Paling Kiri)', detail: 'Jika berbeda, bilangan dengan ratusan lebih besar langsung menang. Contoh: 301 > 211.' },
      { label: '2. Ratusan Sama? Cek Angka Puluhan', detail: 'Contoh: pada 351 dan 345, ratusannya sama (3), lihat puluhannya: 5 > 4, jadi 351 > 345.' },
      { label: '3. Puluhan Sama? Cek Angka Satuan', detail: 'Contoh: pada 468 dan 462, bandingkan 8 dan 2 → 468 > 462.' },
      { label: '4. Pasang Simbol > , < , atau =', detail: 'Mulut terbuka selalu menghadap ke bilangan yang lebih besar!' },
    ],
  },
  {
    id: 'sentence',
    title: 'Alur Kalimat Matematika Nilai Misteri',
    steps: [
      { label: '1. Tentukan Jenis Kalimat (+ atau −)', detail: 'Amati apakah cerita menggabungkan benda (+) atau mengambil/mengurangi (−).' },
      { label: '2. Jika Penjumlahan: A + □ = C', detail: 'Total ada di sebelah kanan (=). Maka □ = C − A. Contoh: 18 + □ = 25 → □ = 25 − 18 = 7.' },
      { label: '3. Jika Pengurangan Tengah Hilang: A − □ = C', detail: 'Angka paling depan paling besar! Maka □ = A − C. Contoh: 38 − b = 12 → b = 38 − 12 = 26.' },
      { label: '4. Jika Pengurangan Depan Hilang: □ − B = C', detail: 'Mencari jumlah awal! Maka □ = C + B. Contoh: □ − 5 = 12 → □ = 12 + 5 = 17.' },
    ],
  },
  {
    id: 'convert',
    title: 'Alur Konversi Satuan Panjang & Berat',
    steps: [
      { label: '1. Tentukan Satuan Asal & Tujuan', detail: 'Cek apakah naik atau turun di tangga satuan (misal m → cm turun 2 tangga; kg → g turun 3 tangga).' },
      { label: '2. Turun = Kali 10 Tiap Tangga', detail: 'Setiap turun 1 tangga tambah satu angka nol (×10). Contoh: 4 m = 400 cm; 5 kg = 5.000 g.' },
      { label: '3. Naik = Bagi 10 Tiap Tangga', detail: 'Setiap naik 1 tangga kurangi satu angka nol (:10). Contoh: 30 ons = 3 kg; 400 cm = 4 m.' },
      { label: '4. Satuan Campuran? Ubah Satu per Satu!', detail: 'Contoh: 1 km 2 hm = 1.000 m + 200 m = 1.200 m (jangan ditempel jadi 12 m!).' },
    ],
  },
];

function numberToIndonesianWords(n: number): string {
  if (n === 0) return 'nol';
  if (n === 1000) return 'seribu';
  const units = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
  const r = Math.floor(n / 100);
  const rem = n % 100;
  const p = Math.floor(rem / 10);
  const s = rem % 10;
  const parts: string[] = [];
  if (r === 1) parts.push('seratus');
  else if (r > 1) parts.push(`${units[r]} ratus`);
  if (rem >= 10 && rem <= 19) {
    if (rem === 10) parts.push('sepuluh');
    else if (rem === 11) parts.push('sebelas');
    else parts.push(`${units[s]} belas`);
  } else {
    if (p > 0) parts.push(`${units[p]} puluh`);
    if (s > 0) parts.push(units[s]);
  }
  return parts.join(' ');
}

interface QuickChallenge {
  prompt: string;
  answer: number;
  choices: number[];
  hint: string;
}

function generateQuickChallenge(): QuickChallenge {
  const kind = Math.floor(Math.random() * 4);
  let prompt = '';
  let answer = 0;
  let hint = '';

  if (kind === 0) {
    // Penjumlahan sampai 100
    const a = 15 + Math.floor(Math.random() * 40);
    const b = 12 + Math.floor(Math.random() * 40);
    answer = a + b;
    prompt = `${a} + ${b} = ?`;
    hint = 'Jumlahkan dari satuan dulu, ingat teknik menyimpan jika ≥ 10.';
  } else if (kind === 1) {
    // Kalimat matematika misteri
    const a = 12 + Math.floor(Math.random() * 35);
    const missing = 8 + Math.floor(Math.random() * 25);
    const total = a + missing;
    answer = missing;
    prompt = `${a} + ... = ${total}`;
    hint = `Kurangkan ${total} − ${a}`;
  } else if (kind === 2) {
    // Perkalian / pembagian sederhana
    const g = 3 + Math.floor(Math.random() * 6);
    const p = 4 + Math.floor(Math.random() * 7);
    answer = g * p;
    prompt = `${g} × ${p} = ?`;
    hint = `${g} kelompok berisi ${p}`;
  } else {
    // Konversi cepat
    const val = 2 + Math.floor(Math.random() * 8);
    if (Math.random() > 0.5) {
      answer = val * 100;
      prompt = `${val} meter = ... cm`;
      hint = '1 meter = 100 cm';
    } else {
      answer = val * 10;
      prompt = `${val} kg = ... ons`;
      hint = '1 kg = 10 ons';
    }
  }

  const wrongSet = new Set<number>();
  while (wrongSet.size < 3) {
    const delta = (Math.floor(Math.random() * 5) + 1) * (Math.random() > 0.5 ? 1 : -1) * (answer > 50 ? 10 : 1);
    const candidate = Math.max(1, answer + delta);
    if (candidate !== answer) wrongSet.add(candidate);
  }
  const choices = [answer, ...Array.from(wrongSet)].sort(() => Math.random() - 0.5);
  return { prompt, answer, choices, hint };
}

export const VirtualLabView: React.FC<VirtualLabViewProps> = ({ highScores, onSaveGameScore }) => {
  const [activeLab, setActiveLab] = useState<LabTab>('blok');

  // Lab 1: Kubus Satuan & Nilai Tempat
  const [blockVal, setBlockVal] = useState<number>(245);
  const [compareRight, setCompareRight] = useState<number>(351);

  // Lab 2: Kalimat Matematika Misteri
  const [eqType, setEqType] = useState<'add-missing' | 'sub-middle' | 'sub-front'>('add-missing');
  const [eqA, setEqA] = useState<number>(18);
  const [eqResult, setEqResult] = useState<number>(25);
  const [eqGuess, setEqGuess] = useState<string>('');
  const [eqFeedback, setEqFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Lab 3: Penggaris & Konversi
  const [rulerLen, setRulerLen] = useState<number>(12);
  const [rulerItem, setRulerItem] = useState<'pencil' | 'eraser' | 'marker' | 'clip'>('pencil');
  const [scaleKg, setScaleKg] = useState<number>(3);
  const [convCategory, setConvCategory] = useState<'panjang' | 'berat'>('panjang');
  const [convInput, setConvInput] = useState<number>(4);
  const [convFromIdx, setConvFromIdx] = useState<number>(3); // m
  const [convToIdx, setConvToIdx] = useState<number>(5); // cm

  // Flowchart
  const [selectedFlowId, setSelectedFlowId] = useState<string>('compare');
  const [activeFlowStep, setActiveFlowStep] = useState<number>(0);

  // Game Edukasi
  const [gameActive, setGameActive] = useState<boolean>(false);
  const [gameRound, setGameRound] = useState<number>(1);
  const [gameScore, setGameScore] = useState<number>(0);
  const [challenge, setChallenge] = useState<QuickChallenge>(() => generateQuickChallenge());
  const [gameFeedback, setGameFeedback] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState<boolean>(false);

  const expectedEqAnswer = useMemo(() => {
    if (eqType === 'add-missing') return eqResult - eqA;
    if (eqType === 'sub-middle') return eqA - eqResult;
    return eqResult + eqA;
  }, [eqType, eqA, eqResult]);

  const checkEquation = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(eqGuess.trim());
    if (!eqGuess.trim() || Number.isNaN(num)) {
      setEqFeedback({ ok: false, msg: 'Masukkan bilangan bulat yang valid terlebih dahulu.' });
      return;
    }
    if (num === expectedEqAnswer) {
      setEqFeedback({ ok: true, msg: `Benar! Nilai kotak misteri adalah ${expectedEqAnswer}. Kedua sisi timbangan seimbang!` });
    } else {
      const hint =
        eqType === 'add-missing'
          ? `Untuk ${eqA} + □ = ${eqResult}, kurangkan ${eqResult} − ${eqA}.`
          : eqType === 'sub-middle'
            ? `Untuk ${eqA} − □ = ${eqResult}, kurangkan ${eqA} − ${eqResult}.`
            : `Untuk □ − ${eqA} = ${eqResult}, jumlahkan ${eqResult} + ${eqA}.`;
      setEqFeedback({ ok: false, msg: `Belum tepat. ${hint}` });
    }
  };

  const conversionResult = useMemo(() => {
    if (convCategory === 'panjang') {
      const from = LENGTH_LADDER[Math.min(convFromIdx, LENGTH_LADDER.length - 1)];
      const to = LENGTH_LADDER[Math.min(convToIdx, LENGTH_LADDER.length - 1)];
      const val = (convInput * from.factorToM) / to.factorToM;
      const steps = convToIdx - convFromIdx;
      return { fromUnit: from.unit, toUnit: to.unit, val, steps };
    } else {
      const from = WEIGHT_LADDER[Math.min(convFromIdx, WEIGHT_LADDER.length - 1)];
      const to = WEIGHT_LADDER[Math.min(convToIdx, WEIGHT_LADDER.length - 1)];
      const val = (convInput * from.factorToG) / to.factorToG;
      return { fromUnit: from.unit, toUnit: to.unit, val, steps: convToIdx - convFromIdx };
    }
  }, [convCategory, convInput, convFromIdx, convToIdx]);

  const startGame = () => {
    setGameActive(true);
    setGameOver(false);
    setGameRound(1);
    setGameScore(0);
    setGameFeedback(null);
    setChallenge(generateQuickChallenge());
  };

  const answerGame = (choice: number) => {
    if (gameOver) return;
    const isCorrect = choice === challenge.answer;
    const nextScore = isCorrect ? gameScore + 10 : gameScore;
    setGameScore(nextScore);
    setGameFeedback(
      isCorrect
        ? `Benar! +10 poin (${challenge.prompt.replace('?', String(challenge.answer))})`
        : `Kurang tepat. Jawaban yang benar adalah ${challenge.answer}. (${challenge.hint})`
    );

    if (gameRound >= 10) {
      setGameOver(true);
      setGameActive(false);
      onSaveGameScore('quickMath', nextScore);
    } else {
      setTimeout(() => {
        setGameRound((r) => r + 1);
        setGameFeedback(null);
        setChallenge(generateQuickChallenge());
      }, 900);
    }
  };

  const currentFlow = FLOWCHART_MODULES.find((f) => f.id === selectedFlowId) || FLOWCHART_MODULES[0];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Laboratorium Virtual, Flowchart & Game Edukasi
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Eksperimen langsung dengan kubus satuan, timbangan kalimat matematika, penggaris & tangga konversi, alur berpikir, serta tantangan hitung cepat.
          </p>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
        {[
          { id: 'blok' as LabTab, label: 'Lab Kubus & Nilai Tempat', icon: Blocks },
          { id: 'kalimat' as LabTab, label: 'Lab Kalimat Matematika', icon: Scale },
          { id: 'ukur' as LabTab, label: 'Lab Penggaris & Konversi', icon: Ruler },
          { id: 'flowchart' as LabTab, label: 'Flowchart Interaktif', icon: GitBranch },
          { id: 'game' as LabTab, label: 'Game Hitung Cepat', icon: Gamepad2 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeLab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveLab(tab.id)}
              className={`flex min-h-[42px] items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* LAB 1: KUBUS SATUAN */}
      {activeLab === 'blok' && (
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Panggung Blok Kubus Satuan (1 – 999)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Geser pengatur angka di sebelah kanan untuk melihat bagaimana kubus ratusan, batang puluhan, dan kubus satuan terbentuk.
            </p>
            <div className="mt-4">
              <DienesBlocksVisual
                value={blockVal}
                caption={`Dibaca: "${numberToIndonesianWords(blockVal)}"`}
              />
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Bandingkan dengan Bilangan Kedua
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-3 font-math text-xl font-bold">
                <span className="rounded-lg bg-sky-100 px-3 py-1.5 text-sky-900 dark:bg-sky-900/50 dark:text-sky-100">
                  {blockVal}
                </span>
                <span className="text-amber-600 dark:text-amber-400">
                  {blockVal > compareRight ? '>' : blockVal < compareRight ? '<' : '='}
                </span>
                <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-100">
                  {compareRight}
                </span>
                <span className="font-sans text-sm font-medium text-slate-600 dark:text-slate-300">
                  ({blockVal > compareRight ? 'lebih dari' : blockVal < compareRight ? 'kurang dari' : 'sama dengan'})
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="block-slider">Bilangan Utama</label>
                  <span className="font-math text-lg text-sky-600 dark:text-sky-400">{blockVal}</span>
                </div>
                <input
                  id="block-slider"
                  type="range"
                  min={1}
                  max={999}
                  value={blockVal}
                  onChange={(e) => setBlockVal(Number(e.target.value))}
                  className="mt-2 w-full accent-sky-600"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-slate-200 p-3 text-center dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Ratusan</div>
                  <div className="mt-1 font-math text-2xl font-bold text-sky-600 dark:text-sky-400">
                    {Math.floor(blockVal / 100)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 p-3 text-center dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Puluhan</div>
                  <div className="mt-1 font-math text-2xl font-bold text-amber-600 dark:text-amber-400">
                    {Math.floor((blockVal % 100) / 10)}
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 p-3 text-center dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Satuan</div>
                  <div className="mt-1 font-math text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {blockVal % 10}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-semibold">
                  <label htmlFor="compare-slider">Bilangan Pembanding</label>
                  <span className="font-math text-lg text-emerald-600 dark:text-emerald-400">{compareRight}</span>
                </div>
                <input
                  id="compare-slider"
                  type="range"
                  min={1}
                  max={999}
                  value={compareRight}
                  onChange={(e) => setCompareRight(Number(e.target.value))}
                  className="mt-2 w-full accent-emerald-600"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 w-full">Contoh dari Modul:</span>
              {[245, 532, 908, 202].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setBlockVal(preset)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-math text-xs font-semibold hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LAB 2: KALIMAT MATEMATIKA */}
      {activeLab === 'kalimat' && (
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Timbangan Keseimbangan Kalimat Matematika
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Pilih pola kalimat matematika, atur angkanya, lalu temukan nilai kotak misteri (<span className="font-math">□</span>) agar kiri dan kanan seimbang!
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { id: 'add-missing' as const, label: 'Penjumlahan: A + □ = C', defA: 18, defR: 25 },
                { id: 'sub-middle' as const, label: 'Pengurangan Tengah: A − □ = C', defA: 38, defR: 12 },
                { id: 'sub-front' as const, label: 'Pengurangan Depan: □ − B = C', defA: 5, defR: 12 },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setEqType(m.id);
                    setEqA(m.defA);
                    setEqResult(m.defR);
                    setEqGuess('');
                    setEqFeedback(null);
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    eqType === m.id
                      ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Kalimat Matematika Saat Ini
              </div>
              <div className="mt-3 flex items-center justify-center gap-3 font-math text-2xl sm:text-3xl font-bold">
                {eqType === 'add-missing' && (
                  <>
                    <span className="text-sky-700 dark:text-sky-300">{eqA}</span>
                    <span>+</span>
                    <span className="rounded-lg border-2 border-dashed border-amber-500 bg-amber-50 px-4 py-1 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                      {eqFeedback?.ok ? expectedEqAnswer : '?'}
                    </span>
                    <span>=</span>
                    <span className="text-emerald-700 dark:text-emerald-300">{eqResult}</span>
                  </>
                )}
                {eqType === 'sub-middle' && (
                  <>
                    <span className="text-sky-700 dark:text-sky-300">{eqA}</span>
                    <span>−</span>
                    <span className="rounded-lg border-2 border-dashed border-amber-500 bg-amber-50 px-4 py-1 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                      {eqFeedback?.ok ? expectedEqAnswer : '?'}
                    </span>
                    <span>=</span>
                    <span className="text-emerald-700 dark:text-emerald-300">{eqResult}</span>
                  </>
                )}
                {eqType === 'sub-front' && (
                  <>
                    <span className="rounded-lg border-2 border-dashed border-amber-500 bg-amber-50 px-4 py-1 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                      {eqFeedback?.ok ? expectedEqAnswer : '?'}
                    </span>
                    <span>−</span>
                    <span className="text-sky-700 dark:text-sky-300">{eqA}</span>
                    <span>=</span>
                    <span className="text-emerald-700 dark:text-emerald-300">{eqResult}</span>
                  </>
                )}
              </div>
            </div>

            <form onSubmit={checkEquation} className="mt-5 flex flex-wrap items-center gap-3">
              <label htmlFor="eq-guess" className="text-sm font-semibold">
                Tebak nilai kotak (?):
              </label>
              <input
                id="eq-guess"
                type="number"
                value={eqGuess}
                onChange={(e) => setEqGuess(e.target.value)}
                placeholder="Angka"
                className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 font-math text-sm dark:border-slate-700 dark:bg-slate-800"
              />
              <button
                type="submit"
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                Periksa Keseimbangan
              </button>
            </form>

            {eqFeedback && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                  eqFeedback.ok
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
                }`}
              >
                {eqFeedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{eqFeedback.msg}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Atur Bilangan Soal</h3>
            <div>
              <div className="flex justify-between text-sm font-medium">
                <label htmlFor="eqA-range">{eqType === 'sub-front' ? 'Bilangan Pengurang (B)' : 'Bilangan Awal (A)'}</label>
                <span className="font-math">{eqA}</span>
              </div>
              <input
                id="eqA-range"
                type="range"
                min={5}
                max={eqType === 'sub-middle' ? 85 : 50}
                value={eqA}
                onChange={(e) => {
                  const nextA = Number(e.target.value);
                  setEqA(nextA);
                  if (eqType === 'add-missing' && eqResult <= nextA) setEqResult(nextA + 10);
                  if (eqType === 'sub-middle' && eqResult >= nextA) setEqResult(Math.max(1, nextA - 5));
                  setEqFeedback(null);
                }}
                className="mt-1.5 w-full accent-sky-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium">
                <label htmlFor="eqR-range">Hasil di Kanan (C)</label>
                <span className="font-math">{eqResult}</span>
              </div>
              <input
                id="eqR-range"
                type="range"
                min={eqType === 'add-missing' ? eqA + 1 : 1}
                max={eqType === 'sub-middle' ? Math.max(1, eqA - 1) : 95}
                value={eqResult}
                onChange={(e) => {
                  setEqResult(Number(e.target.value));
                  setEqFeedback(null);
                }}
                className="mt-1.5 w-full accent-emerald-600"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950/60">
              <div className="font-semibold text-slate-800 dark:text-slate-100">Rumus Hubungan:</div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                {eqType === 'add-missing' && 'Karena penjumlahan mencari bagian yang hilang, gunakan kebalikannya: Total − Bagian yang ada.'}
                {eqType === 'sub-middle' && 'Karena pengurang yang hilang, kurangkan angka paling depan (terbesar) dengan sisanya.'}
                {eqType === 'sub-front' && 'Karena angka paling depan (jumlah mula-mula) yang hilang, tambahkan Sisa + Pengurang!'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LAB 3: PENGGARIS, TIMBANGAN & TANGGA KONVERSI */}
      {activeLab === 'ukur' && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Penggaris Virtual */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Simulator Penggaris Baku (cm & mm)</h2>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'pencil' as const, label: 'Pensil' },
                  { id: 'eraser' as const, label: 'Penghapus' },
                  { id: 'marker' as const, label: 'Spidol' },
                  { id: 'clip' as const, label: 'Klip Kertas' },
                ].map((obj) => (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => setRulerItem(obj.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      rulerItem === obj.id
                        ? 'bg-sky-600 text-white'
                        : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {obj.label}
                  </button>
                ))}
              </div>
              <div>
                <div className="flex justify-between text-sm font-semibold">
                  <label htmlFor="ruler-slider">Panjang Benda</label>
                  <span className="font-math text-sky-600 dark:text-sky-400">
                    {rulerLen} cm = {rulerLen * 10} mm
                  </span>
                </div>
                <input
                  id="ruler-slider"
                  type="range"
                  min={2}
                  max={14}
                  value={rulerLen}
                  onChange={(e) => setRulerLen(Number(e.target.value))}
                  className="mt-1.5 w-full accent-sky-600"
                />
              </div>
              <RulerVisual
                lengthCm={rulerLen}
                itemLabel={`Panjang benda terukur tepat ${rulerLen} cm (${rulerLen * 10} mm)`}
                itemType={rulerItem}
              />
            </div>

            {/* Timbangan Jarum Virtual */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Simulator Timbangan Jarum (kg, ons, gram)</h2>
              <div>
                <div className="flex justify-between text-sm font-semibold">
                  <label htmlFor="scale-slider">Berat Benda</label>
                  <span className="font-math text-emerald-600 dark:text-emerald-400">
                    {scaleKg} kg = {scaleKg * 10} ons = {scaleKg * 1000} g
                  </span>
                </div>
                <input
                  id="scale-slider"
                  type="range"
                  min={1}
                  max={5}
                  value={scaleKg}
                  onChange={(e) => setScaleKg(Number(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-600"
                />
              </div>
              <ScaleVisual
                valueKg={scaleKg}
                scaleType="dial-kg"
                itemLabel={`Jarum menunjuk ${scaleKg} kg (setara ${scaleKg * 10} ons atau ${scaleKg * 1000} gram)`}
              />
            </div>
          </div>

          {/* Konverter Tangga Satuan */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Kalkulator & Tangga Konversi Satuan Baku</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Pilih jenis pengukuran, masukkan angka, lalu pilih satuan asal dan satuan tujuan.
                </p>
              </div>
              <div className="flex gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setConvCategory('panjang');
                    setConvFromIdx(3);
                    setConvToIdx(5);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    convCategory === 'panjang' ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Satuan Panjang
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConvCategory('berat');
                    setConvFromIdx(2);
                    setConvToIdx(5);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    convCategory === 'berat' ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Satuan Berat
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-4 items-end">
              <div>
                <label htmlFor="conv-num" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Nilai Angka
                </label>
                <input
                  id="conv-num"
                  type="number"
                  min={0}
                  value={convInput}
                  onChange={(e) => setConvInput(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-math text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label htmlFor="conv-from" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Dari Satuan
                </label>
                <select
                  id="conv-from"
                  value={convFromIdx}
                  onChange={(e) => setConvFromIdx(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  {(convCategory === 'panjang' ? LENGTH_LADDER : WEIGHT_LADDER).map((u, idx) => (
                    <option key={u.unit} value={idx}>
                      {u.unit} ({u.label})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="conv-to" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Ke Satuan
                </label>
                <select
                  id="conv-to"
                  value={convToIdx}
                  onChange={(e) => setConvToIdx(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  {(convCategory === 'panjang' ? LENGTH_LADDER : WEIGHT_LADDER).map((u, idx) => (
                    <option key={u.unit} value={idx}>
                      {u.unit} ({u.label})
                    </option>
                  ))}
                </select>
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 dark:border-sky-800 dark:bg-sky-950/50">
                <div className="text-xs text-sky-700 dark:text-sky-300">Hasil Konversi</div>
                <div className="font-math text-lg font-bold text-sky-900 dark:text-sky-100">
                  {Number(conversionResult.val.toFixed(4)).toLocaleString('id-ID')} {conversionResult.toUnit}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FLOWCHART INTERAKTIF */}
      {activeLab === 'flowchart' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Flowchart Interaktif Langkah Memecahkan Soal</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Klik tiap simpul langkah pada alur di bawah ini untuk melihat penjelasan dan contoh penerapannya.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {FLOWCHART_MODULES.map((flow) => (
                <button
                  key={flow.id}
                  type="button"
                  onClick={() => {
                    setSelectedFlowId(flow.id);
                    setActiveFlowStep(0);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    selectedFlowId === flow.id
                      ? 'bg-sky-600 text-white'
                      : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {flow.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-4">
            {currentFlow.steps.map((step, idx) => {
              const active = activeFlowStep === idx;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => setActiveFlowStep(idx)}
                  className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-sky-600 bg-sky-50 dark:border-sky-400 dark:bg-sky-950/60'
                      : 'border-slate-200 bg-slate-50 hover:border-sky-300 dark:border-slate-800 dark:bg-slate-950/50'
                  }`}
                >
                  <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                    Langkah {idx + 1}
                  </div>
                  <div className="mt-1 font-semibold text-sm text-slate-900 dark:text-white">
                    {step.label}
                  </div>
                  {idx < currentFlow.steps.length - 1 && (
                    <ArrowRight className="mt-3 h-4 w-4 text-slate-400 hidden md:block" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-800 dark:bg-sky-950/40">
            <div className="text-sm font-bold text-sky-900 dark:text-sky-100">
              {currentFlow.steps[activeFlowStep]?.label}
            </div>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
              {currentFlow.steps[activeFlowStep]?.detail}
            </p>
          </div>
        </div>
      )}

      {/* GAME EDUKASI */}
      {activeLab === 'game' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Game Edukasi: Tangkap Jawaban Matematika (10 Ronde)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Uji ketangkasan berhitung penjumlahan, kalimat matematika misteri, perkalian, dan konversi satuan!
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm font-semibold">
              <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <Trophy className="h-4 w-4" /> Rekor Terbaik: <span className="font-math">{highScores.quickMath}</span>
              </span>
              <button
                type="button"
                onClick={startGame}
                className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                <RotateCcw className="h-4 w-4" />
                {gameActive ? 'Ulangi Game' : 'Mulai Main'}
              </button>
            </div>
          </div>

          {!gameActive && !gameOver && (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Setiap jawaban benar bernilai 10 poin (total maksimal 100 poin). Rekor terbaikmu tersimpan otomatis di perangkat ini.
              </p>
              <button
                type="button"
                onClick={startGame}
                className="rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                Main Sekarang (10 Ronde)
              </button>
            </div>
          )}

          {gameActive && (
            <div className="mt-6 space-y-5">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Ronde {gameRound} dari 10</span>
                <span className="font-math text-sky-600 dark:text-sky-400">Skor: {gameScore}</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-950/60">
                <div className="font-math text-3xl font-bold text-slate-900 dark:text-white">
                  {challenge.prompt}
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Petunjuk: {challenge.hint}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {challenge.choices.map((c) => (
                  <button
                    key={c}
                    type="button"
                    disabled={gameFeedback !== null}
                    onClick={() => answerGame(c)}
                    className="rounded-xl border border-slate-200 bg-white py-4 font-math text-xl font-bold text-slate-900 hover:border-sky-500 hover:bg-sky-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-sky-400 dark:hover:bg-sky-950/40"
                  >
                    {c}
                  </button>
                ))}
              </div>
              {gameFeedback && (
                <div className="rounded-lg bg-slate-100 px-4 py-3 text-center text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                  {gameFeedback}
                </div>
              )}
            </div>
          )}

          {gameOver && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/40">
              <div className="text-lg font-bold text-emerald-900 dark:text-emerald-100">
                Permainan Selesai! Skor Akhir Kamu: <span className="font-math">{gameScore} / 100</span>
              </div>
              <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-200">
                {gameScore >= 80 ? 'Hebat sekali! Kemampuan berhitungmu sangat cepat dan teliti.' : 'Bagus! Terus berlatih agar semakin cepat dan akurat.'}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
