import React from 'react';
import { ArrowRight, BookOpen, Calculator, ClipboardCheck, Compass, FlaskConical, Award } from 'lucide-react';
import { BAB_LIST, SCHOOL_IDENTITY, TRACEABILITY_MATRIX } from '../data/curriculum';
import { AppTab, StudentProgress } from '../types/mpi';
import { HeroMathIllustration, SchoolLogo } from './MathIllustrations';

interface HomeViewProps {
  progress: StudentProgress;
  onNavigate: (tab: AppTab, babId?: string) => void;
  onStartUas: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ progress, onNavigate, onStartUas }) => {
  const completedCount = progress.completedIktp.length;
  const totalIktp = TRACEABILITY_MATRIX.length;
  const pct = Math.round((completedCount / totalIktp) * 100);
  const bestUas = progress.attempts
    .filter((a) => a.mode === 'evaluasi')
    .reduce((max, a) => Math.max(max, a.normalizedScore), 0);

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 items-stretch dark:border-slate-800 dark:bg-slate-900">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SchoolLogo customLogoUrl={progress.customLogoDataUrl} size="sm" />
              <div className="text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white">{SCHOOL_IDENTITY.school}</span>
                <span aria-hidden="true"> · </span>
                <span>{SCHOOL_IDENTITY.phase}</span>
                <span aria-hidden="true"> · </span>
                <span>{SCHOOL_IDENTITY.grade}</span>
              </div>
            </div>

            <h1
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              Persiapan Ulangan Akhir Semester Matematika Kelas 3
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Media belajar interaktif untuk menguasai <strong className="text-slate-900 dark:text-white">Bilangan Cacah sampai 1.000</strong>,{' '}
              <strong className="text-slate-900 dark:text-white">Kalimat Matematika</strong>, dan{' '}
              <strong className="text-slate-900 dark:text-white">Pengukuran Panjang &amp; Berat</strong> melalui eksplorasi gambar, laboratorium virtual, latihan adaptif, dan simulasi UAS 52 soal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <BookOpen className="h-4 w-4" />
              <span>Mulai Belajar Bab 1–3</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onStartUas}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <ClipboardCheck className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>Simulasi UAS (52 Soal · 52 Menit)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>Guru Pengampu: <strong className="text-slate-700 dark:text-slate-200">{SCHOOL_IDENTITY.teachers}</strong></span>
            <span aria-hidden="true">·</span>
            <span>Tahun Ajaran {SCHOOL_IDENTITY.academicYear}</span>
            <span aria-hidden="true">·</span>
            <span>Sumber Utama: Modul Matematika Kelas 3 Semester I</span>
          </div>
        </div>

        <div className="lg:col-span-5 flex items-center justify-center">
          <HeroMathIllustration />
        </div>
      </section>

      {/* Progress Strip (Full-width 4-column summary below hero) */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Kemajuan Materi (IKTP)</div>
          <div className="mt-1 font-math text-2xl font-bold text-slate-900 dark:text-white">
            {completedCount} / {totalIktp} <span className="text-sm font-normal text-slate-500">({pct}%)</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full bg-sky-600 dark:bg-sky-400 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Nilai Terbaik Simulasi UAS</div>
          <div className="mt-1 font-math text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {bestUas > 0 ? `${bestUas} / 100` : 'Belum dicoba'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">52 soal · PG, B/S, Jodohkan, Isian</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Bintang Belajar Kamu</div>
          <div className="mt-1 flex items-center gap-2 font-math text-2xl font-bold text-amber-600 dark:text-amber-400">
            <Award className="h-5 w-5" />
            <span>{progress.points} poin</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Tersimpan otomatis di perangkat ini</div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Rekor Game Hitung Cepat</div>
          <div className="mt-1 font-math text-2xl font-bold text-sky-600 dark:text-sky-400">
            {progress.gameHighScores.quickMath} / 100
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="mt-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
          >
            Buka Lab &amp; Game Edukasi →
          </button>
        </div>
      </section>

      {/* 3-Step Deep Learning Flow */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Alur Belajar Pembelajaran Mendalam</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Ikuti empat langkah terstruktur agar kamu benar-benar paham konsepnya, bukan sekadar menghafal.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {[
            {
              step: '01. Memahami',
              desc: 'Baca apersepsi, putar slide audio-visual, dan pahami contoh serta miskonsepsi di setiap subbab.',
              icon: BookOpen,
              actionLabel: 'Buka Materi',
              onClick: () => onNavigate('materi'),
            },
            {
              step: '02. Mengaplikasi',
              desc: 'Coba langsung kubus satuan, timbangan kalimat matematika, penggaris, dan tangga konversi di Lab Virtual.',
              icon: FlaskConical,
              actionLabel: 'Buka Lab Virtual',
              onClick: () => onNavigate('lab'),
            },
            {
              step: '03. Berlatih & Evaluasi',
              desc: 'Kerjakan Kuis Adaptif, Mode Latihan berpembahasan, atau Simulasi UAS 52 soal dalam 52 menit.',
              icon: Calculator,
              actionLabel: 'Mulai Latihan',
              onClick: () => onNavigate('evaluasi'),
            },
            {
              step: '04. Merefleksi',
              desc: 'Tulis refleksi singkatmu, cek peta penguasaan IKTP di Analitik, dan ikuti remedial atau pengayaan.',
              icon: Compass,
              actionLabel: 'Lihat Analitik',
              onClick: () => onNavigate('analitik'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <Icon className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">{item.step}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={item.onClick}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Bab Curriculum Overview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Tiga Bab Materi Ulangan Akhir Semester</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Sesuai struktur kurikulum Modul Matematika SD/MI Kelas 3 Semester I (3 Bab/CP, 13 Subbab/TP, 13 IKTP).
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {BAB_LIST.map((bab) => {
            const iktps = TRACEABILITY_MATRIX.filter((i) => i.babId === bab.id);
            const doneInBab = iktps.filter((i) => progress.completedIktp.includes(i.iktpId)).length;
            return (
              <div
                key={bab.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">
                    {bab.code} · {iktps.length} Subbab / IKTP · Selesai {doneInBab}/{iktps.length}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">{bab.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{bab.summary}</p>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {bab.modulPages}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('materi', bab.id)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
                >
                  <span>Pelajari {bab.code}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
