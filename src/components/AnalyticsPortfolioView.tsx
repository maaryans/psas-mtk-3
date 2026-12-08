import React, { useState } from 'react';
import {
  BarChart3,
  BookMarked,
  CheckSquare,
  FileSpreadsheet,
  Info,
  Rocket,
  RotateCcw,
  Trophy,
  Upload,
  Download,
} from 'lucide-react';
import { BAB_LIST, SCHOOL_IDENTITY, TRACEABILITY_MATRIX } from '../data/curriculum';
import {
  DEPLOYMENT_STEPS,
  PEDAGOGICAL_RATIONALE,
  QA_CHECKLIST,
  SOURCE_AUDIT_LIST,
} from '../data/pedagogyDocs';
import { LeaderboardEntry, StudentProgress } from '../types/mpi';
import { SchoolLogo } from './MathIllustrations';

interface AnalyticsPortfolioViewProps {
  progress: StudentProgress;
  leaderboard: LeaderboardEntry[];
  onUpdateStudentName: (name: string) => void;
  onUploadLogo: (dataUrl: string | undefined) => void;
  onResetProgress: () => void;
  onPracticeIktp: (iktpId: string) => void;
}

type SubTab = 'analitik' | 'portofolio' | 'keterlacakan' | 'panduan';

export const AnalyticsPortfolioView: React.FC<AnalyticsPortfolioViewProps> = ({
  progress,
  leaderboard,
  onUpdateStudentName,
  onUploadLogo,
  onResetProgress,
  onPracticeIktp,
}) => {
  const [activeSub, setActiveSub] = useState<SubTab>('analitik');
  const [nameInput, setNameInput] = useState<string>(progress.studentName);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const latestAttempt = progress.attempts[0];

  const handleLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const exportPortfolioJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portofolio-matematika-kelas3-${(progress.studentName || 'siswa').toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            Analitik, Portofolio &amp; Dokumentasi Kurikulum
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Pantau penguasaan 13 IKTP, catatan refleksi murid, papan peringkat lokal, matriks keterlacakan, serta panduan guru &amp; deployment.
          </p>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
        {[
          { id: 'analitik' as SubTab, label: 'Analitik & Leaderboard', icon: BarChart3 },
          { id: 'portofolio' as SubTab, label: 'Portofolio & Identitas', icon: BookMarked },
          { id: 'keterlacakan' as SubTab, label: 'Matriks CP–TP–IKTP & Sumber', icon: FileSpreadsheet },
          { id: 'panduan' as SubTab, label: 'Panduan Guru, QA & Deploy', icon: Rocket },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveSub(t.id)}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeSub === t.id
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. ANALITIK & LEADERBOARD LOKAL */}
      {activeSub === 'analitik' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {BAB_LIST.map((bab) => {
              const iktps = TRACEABILITY_MATRIX.filter((t) => t.babId === bab.id);
              const done = iktps.filter((t) => progress.completedIktp.includes(t.iktpId)).length;
              const pct = Math.round((done / iktps.length) * 100);
              return (
                <div
                  key={bab.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">{bab.code}</div>
                  <div className="mt-1 font-bold text-slate-900 dark:text-white">{bab.title}</div>
                  <div className="mt-2 font-math text-xl font-bold text-slate-800 dark:text-slate-100">
                    {done} / {iktps.length} IKTP ({pct}%)
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full bg-sky-600 dark:bg-sky-400" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Attempt History & IKTP Mastery */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Riwayat Latihan &amp; Simulasi UAS ({progress.attempts.length} percobaan)
              </h2>
              {progress.attempts.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Belum ada riwayat kuis atau simulasi UAS tersimpan. Kerjakan minimal satu sesi di menu Evaluasi UAS!
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <th className="py-2 pr-3">Tanggal</th>
                        <th className="py-2 pr-3">Mode</th>
                        <th className="py-2 pr-3">Skor Mentah</th>
                        <th className="py-2">Nilai (0–100)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {progress.attempts.slice(0, 8).map((att) => (
                        <tr key={att.id}>
                          <td className="py-2.5 pr-3 text-xs text-slate-600 dark:text-slate-300">
                            {new Date(att.timestamp).toLocaleString('id-ID')}
                          </td>
                          <td className="py-2.5 pr-3 font-medium capitalize">{att.mode}</td>
                          <td className="py-2.5 pr-3 font-math">
                            {att.rawScore} / {att.maxScore}
                          </td>
                          <td className="py-2.5 font-math font-bold text-sky-600 dark:text-sky-400">
                            {att.normalizedScore}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {latestAttempt && (
                <div className="border-t border-slate-200 pt-4 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Rekomendasi Remedial &amp; Pengayaan dari Percobaan Terakhir
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {Object.entries(latestAttempt.iktpBreakdown).map(([iktpId, stat]) => {
                      const pct = stat.max > 0 ? Math.round((stat.earned / stat.max) * 100) : 0;
                      return (
                        <div
                          key={iktpId}
                          className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
                        >
                          <span className="font-semibold">{iktpId.toUpperCase()}</span>
                          <div className="flex items-center gap-2">
                            <span className={pct >= 75 ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                              {pct}%
                            </span>
                            <button
                              type="button"
                              onClick={() => onPracticeIktp(iktpId)}
                              className="text-sky-600 hover:underline dark:text-sky-400"
                            >
                              Latih
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Leaderboard Lokal */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Papan Peringkat Lokal (Perangkat Ini)</h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Catatan transparan: karena aplikasi statis tanpa server/login, papan peringkat mencatat skor seluruh nama siswa yang belajar di browser perangkat ini.
              </p>
              {leaderboard.length === 0 ? (
                <p className="text-sm text-slate-500">Belum ada catatan skor di perangkat ini.</p>
              ) : (
                <ol className="space-y-2">
                  {leaderboard.map((entry, idx) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm dark:border-slate-800"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 font-math text-xs font-bold dark:bg-slate-800">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{entry.studentName}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {entry.completedLessons}/13 IKTP · UAS Terbaik: {entry.bestUasScore}
                          </div>
                        </div>
                      </div>
                      <span className="font-math font-bold text-amber-600 dark:text-amber-400">
                        {entry.points} pts
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. PORTOFOLIO & IDENTITAS SEKOLAH */}
      {activeSub === 'portofolio' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Identitas Murid &amp; Sekolah</h2>

            <div className="flex items-center gap-4">
              <SchoolLogo customLogoUrl={progress.customLogoDataUrl} size="lg" />
              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                <div className="text-sm font-bold text-slate-900 dark:text-white">{SCHOOL_IDENTITY.school}</div>
                <div>Guru: {SCHOOL_IDENTITY.teachers}</div>
                <div>Tahun Ajaran: {SCHOOL_IDENTITY.academicYear}</div>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <label htmlFor="student-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Nama Murid (Tersimpan Lokal)
              </label>
              <div className="flex gap-2">
                <input
                  id="student-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
                <button
                  type="button"
                  onClick={() => onUpdateStudentName(nameInput.trim() || 'Siswa Kelas 3')}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                >
                  Simpan
                </button>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Ganti Logo Sekolah (Placeholder Mudah Diganti)
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Unggah Logo (PNG/SVG)</span>
                  <input type="file" accept="image/*" onChange={handleLogoFile} className="hidden" />
                </label>
                {progress.customLogoDataUrl && (
                  <button
                    type="button"
                    onClick={() => onUploadLogo(undefined)}
                    className="text-xs font-semibold text-rose-600 hover:underline"
                  >
                    Kembalikan Logo Bawaan
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={exportPortfolioJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh Portofolio (JSON)</span>
              </button>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Progres Lokal</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="rounded bg-rose-600 px-2.5 py-1.5 font-bold text-white"
                  >
                    Konfirmasi Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded border px-2.5 py-1.5"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Portofolio Catatan Refleksi Murid
            </h2>
            {Object.keys(progress.reflections).length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Belum ada catatan refleksi yang disimpan. Buka tab Materi dan tuliskan refleksi belajar di bagian akhir tiap subbab!
              </p>
            ) : (
              <div className="space-y-3">
                {Object.entries(progress.reflections).map(([iktpId, text]) => {
                  const meta = TRACEABILITY_MATRIX.find((t) => t.iktpId === iktpId);
                  return (
                    <div key={iktpId} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                      <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                        {meta?.iktpCode || iktpId} · {meta?.tpTitle.replace(/^Subbab \d+\.\d+ \/ TP: /, '')}
                      </div>
                      <p className="mt-1 text-sm text-slate-800 dark:text-slate-100">{text}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. MATRIKS KETERLACAKAN CP-TP-IKTP & AUDIT SUMBER */}
      {activeSub === 'keterlacakan' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Audit Kelengkapan Sumber Modul (Transparan)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Pemeriksaan terhadap 28 foto lampiran dari {SCHOOL_IDENTITY.sourceBook}.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-3">Bagian Modul</th>
                    <th className="py-2 pr-3">Halaman</th>
                    <th className="py-2 pr-3">Status Lampiran</th>
                    <th className="py-2">Keterangan &amp; Batasan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {SOURCE_AUDIT_LIST.map((row) => (
                    <tr key={row.section}>
                      <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-white">{row.section}</td>
                      <td className="py-3 pr-3 font-math text-xs">{row.pagesInModule}</td>
                      <td className="py-3 pr-3 font-semibold text-sky-700 dark:text-sky-300">{row.availability}</td>
                      <td className="py-3 text-slate-600 dark:text-slate-300">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Matriks Keterlacakan Instruksional (13 IKTP × 4 Soal = 52 Soal)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Setiap IKTP memiliki keterkaitan penuh mulai dari prasyarat, materi inti, aktivitas 3 pengalaman belajar, nomor soal, kriteria keberhasilan, hingga remedial/pengayaan.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-3">IKTP &amp; TP Induk</th>
                    <th className="py-2 pr-3">Materi Inti &amp; Prasyarat</th>
                    <th className="py-2 pr-3">Memahami / Mengaplikasi / Merefleksi</th>
                    <th className="py-2 pr-3">Label Soal</th>
                    <th className="py-2">Kriteria, Remedial &amp; Pengayaan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 align-top">
                  {TRACEABILITY_MATRIX.map((t) => (
                    <tr key={t.iktpId}>
                      <td className="py-3 pr-3 min-w-[200px]">
                        <div className="font-bold text-sky-700 dark:text-sky-300">{t.iktpCode}</div>
                        <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{t.tpTitle}</div>
                        <div className="mt-1 text-slate-600 dark:text-slate-300">{t.iktpStatement}</div>
                      </td>
                      <td className="py-3 pr-3 min-w-[210px] text-slate-700 dark:text-slate-200">
                        <div><strong>Inti:</strong> {t.coreMaterial}</div>
                        <div className="mt-1 text-slate-500 dark:text-slate-400"><strong>Prasyarat:</strong> {t.prerequisite}</div>
                      </td>
                      <td className="py-3 pr-3 min-w-[220px] text-slate-700 dark:text-slate-200 space-y-1">
                        <div><strong>Memahami:</strong> {t.understandActivity}</div>
                        <div><strong>Mengaplikasi:</strong> {t.applyActivity}</div>
                        <div><strong>Merefleksi:</strong> {t.reflectActivity}</div>
                      </td>
                      <td className="py-3 pr-3 min-w-[110px] font-math font-semibold text-slate-900 dark:text-white">
                        {t.questionIds.join(', ')}
                        <div className="mt-1 font-sans text-[11px] font-normal text-slate-500">
                          {t.assessmentTypes}
                        </div>
                      </td>
                      <td className="py-3 min-w-[220px] text-slate-700 dark:text-slate-200 space-y-1">
                        <div><strong>Kriteria:</strong> {t.successCriteria}</div>
                        <div><strong>Remedial:</strong> {t.remedialPlan}</div>
                        <div><strong>Pengayaan:</strong> {t.enrichmentPlan}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. PANDUAN GURU, QA CHECKLIST & DEPLOYMENT */}
      {activeSub === 'panduan' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Pendekatan Pedagogis &amp; Asumsi Transparan
              </h2>
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Model Terpilih: {PEDAGOGICAL_RATIONALE.model}
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-200 space-y-1">
              {PEDAGOGICAL_RATIONALE.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-800/70 dark:bg-amber-950/35">
              <div className="text-xs font-bold text-amber-900 dark:text-amber-200">Catatan Asumsi &amp; Bagian untuk Dilengkapi Guru</div>
              <ul className="mt-1.5 list-disc pl-5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 space-y-1">
                {PEDAGOGICAL_RATIONALE.assumptions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
              <div className="flex items-center gap-2">
                <CheckSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Checklist Pengujian Kualitas</h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                {QA_CHECKLIST.map((q) => (
                  <li key={q.item} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                    <div className="font-semibold text-slate-900 dark:text-white">{q.item}</div>
                    <div className="mt-0.5 text-xs font-medium text-sky-700 dark:text-sky-300">Status: {q.status}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 space-y-3">
              <div className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Instruksi Menjalankan &amp; Publikasi GitHub Pages
                </h2>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Aplikasi 100% statis (React + Vite + Tailwind CSS + Lucide Icons) tanpa backend, database eksternal, ataupun API key.
              </p>
              <div className="space-y-2.5">
                {DEPLOYMENT_STEPS.map((s) => (
                  <div key={s.step} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{s.step}</div>
                    <code className="mt-1 block rounded bg-slate-100 px-2 py-1 font-math text-xs text-sky-800 dark:bg-slate-800 dark:text-sky-300">
                      {s.command}
                    </code>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
