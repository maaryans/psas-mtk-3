import React from 'react';
import { QuestionVisual } from '../types/mpi';

export const SchoolLogo: React.FC<{
  customLogoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ customLogoUrl, size = 'md' }) => {
  const dim = size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-20 w-20' : 'h-14 w-14';
  if (customLogoUrl) {
    return (
      <img
        src={customLogoUrl}
        alt="Logo SD Negeri Pagebarang 01"
        referrerPolicy="no-referrer"
        className={`${dim} rounded-xl border border-slate-200 bg-white object-contain p-1 dark:border-slate-700 dark:bg-slate-900`}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${dim} shrink-0`}
      role="img"
      aria-label="Logo placeholder SD Negeri Pagebarang 01"
    >
      <path
        d="M32 4 L56 12 V30 C56 45 45 55 32 60 C19 55 8 45 8 30 V12 Z"
        className="fill-sky-600 dark:fill-sky-500"
      />
      <path
        d="M32 8 L51 14.5 V29.5 C51 42 42 50.5 32 55 C22 50.5 13 42 13 29.5 V14.5 Z"
        className="fill-white dark:fill-slate-900"
      />
      {/* Open Book */}
      <path
        d="M19 25 C24 23 29 24 32 27 C35 24 40 23 45 25 V40 C40 38 35 39 32 42 C29 39 24 38 19 40 Z"
        className="fill-amber-400/90 stroke-sky-700 dark:stroke-sky-300"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1="32" y1="27" x2="32" y2="42" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="1.8" />
      <text
        x="32"
        y="20"
        textAnchor="middle"
        className="fill-sky-700 font-bold dark:fill-sky-300"
        fontSize="8"
      >
        SDN 01
      </text>
      <text
        x="32"
        y="50"
        textAnchor="middle"
        className="fill-slate-700 font-semibold dark:fill-slate-200"
        fontSize="5.5"
      >
        PAGEBARANG
      </text>
    </svg>
  );
};

export const HeroMathIllustration: React.FC = () => (
  <svg
    viewBox="0 0 420 280"
    className="h-full w-full max-h-[280px]"
    role="img"
    aria-label="Ilustrasi Belajar Matematika Kelas 3: Kubus Satuan, Penggaris, Timbangan, dan Operasi Hitung"
  >
    {/* Background gentle geometric grid */}
    <rect x="8" y="8" width="404" height="264" rx="20" className="fill-sky-50 dark:fill-slate-900" />
    <circle cx="350" cy="60" r="42" className="fill-amber-200/60 dark:fill-amber-500/15" />
    <circle cx="70" cy="220" r="36" className="fill-emerald-200/60 dark:fill-emerald-500/15" />

    {/* Dienes Hundreds Block */}
    <g transform="translate(34, 42)">
      <rect x="0" y="0" width="90" height="90" rx="8" className="fill-sky-500 dark:fill-sky-600" />
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`v-${i}`} x1={(i + 1) * 18} y1="0" x2={(i + 1) * 18} y2="90" stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={(i + 1) * 18} x2="90" y2={(i + 1) * 18} stroke="white" strokeOpacity="0.4" strokeWidth="1.5" />
      ))}
      <text x="45" y="108" textAnchor="middle" className="fill-slate-700 font-semibold dark:fill-slate-200" fontSize="12">
        100 Ratusan
      </text>
    </g>

    {/* Tens & Units */}
    <g transform="translate(142, 42)">
      <rect x="0" y="0" width="20" height="90" rx="4" className="fill-amber-400 dark:fill-amber-500" />
      <rect x="26" y="0" width="20" height="90" rx="4" className="fill-amber-400 dark:fill-amber-500" />
      <rect x="56" y="68" width="20" height="22" rx="4" className="fill-emerald-500" />
      <rect x="80" y="68" width="20" height="22" rx="4" className="fill-emerald-500" />
      <text x="50" y="108" textAnchor="middle" className="fill-slate-700 font-semibold dark:fill-slate-200" fontSize="12">
        20 + 2 = 122
      </text>
    </g>

    {/* Ruler Illustration */}
    <g transform="translate(34, 182)">
      <rect x="0" y="0" width="220" height="44" rx="6" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400" strokeWidth="2" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <g key={idx}>
          <line
            x1={14 + idx * 19}
            y1="0"
            x2={14 + idx * 19}
            y2={idx % 2 === 0 ? 16 : 11}
            className="stroke-amber-700 dark:stroke-amber-300"
            strokeWidth="2"
          />
          <text x={14 + idx * 19} y="33" textAnchor="middle" className="fill-amber-900 font-mono dark:fill-amber-200" fontSize="10">
            {idx}
          </text>
        </g>
      ))}
      <text x="110" y="60" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300" fontSize="11">
        Penggaris Satuan Baku (cm)
      </text>
    </g>

    {/* Weighing Scale */}
    <g transform="translate(278, 92)">
      <path d="M22 44 L102 44 L94 62 L30 62 Z" className="fill-emerald-500" />
      <rect x="58" y="62" width="8" height="18" className="fill-slate-500" />
      <rect x="18" y="80" width="88" height="62" rx="12" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="2.5" />
      <circle cx="62" cy="111" r="22" className="fill-sky-50 stroke-sky-500 dark:fill-slate-900 dark:stroke-sky-400" strokeWidth="2" />
      <line x1="62" y1="111" x2="74" y2="98" className="stroke-rose-500" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="62" cy="111" r="3" className="fill-slate-700 dark:fill-slate-200" />
      {/* Apple on scale */}
      <circle cx="62" cy="31" r="14" className="fill-rose-500" />
      <path d="M62 17 Q68 10 73 15 Q68 20 62 17 Z" className="fill-emerald-600" />
      <text x="62" y="158" textAnchor="middle" className="fill-slate-600 font-semibold dark:fill-slate-300" fontSize="11">
        Timbangan (kg / g)
      </text>
    </g>
  </svg>
);

export const DienesBlocksVisual: React.FC<{ value: number; caption?: string }> = ({ value, caption }) => {
  const safeVal = Math.max(0, Math.min(999, Math.round(value)));
  const hundreds = Math.floor(safeVal / 100);
  const tens = Math.floor((safeVal % 100) / 10);
  const ones = safeVal % 10;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-end gap-5">
        {/* Ratusan */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">
            Ratusan ({hundreds} × 100 = <span className="font-math">{hundreds * 100}</span>)
          </div>
          <div className="flex flex-wrap gap-1.5 min-h-[60px] items-end">
            {hundreds === 0 ? (
              <span className="text-xs italic text-slate-400">0 keping</span>
            ) : (
              Array.from({ length: hundreds }).map((_, i) => (
                <div
                  key={`h-${i}`}
                  className="grid grid-cols-5 gap-0.5 rounded bg-sky-600 p-1 shadow-xs dark:bg-sky-500"
                  title="100 satuan"
                >
                  {Array.from({ length: 25 }).map((__, cell) => (
                    <span key={cell} className="h-2 w-2 rounded-[1px] bg-sky-100/80 dark:bg-sky-950/50" />
                  ))}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Puluhan */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-amber-700 dark:text-amber-300">
            Puluhan ({tens} × 10 = <span className="font-math">{tens * 10}</span>)
          </div>
          <div className="flex flex-wrap gap-1.5 min-h-[60px] items-end">
            {tens === 0 ? (
              <span className="text-xs italic text-slate-400">0 batang</span>
            ) : (
              Array.from({ length: tens }).map((_, i) => (
                <div
                  key={`t-${i}`}
                  className="flex flex-col gap-0.5 rounded bg-amber-500 p-0.5 dark:bg-amber-400"
                  title="10 satuan"
                >
                  {Array.from({ length: 10 }).map((__, cell) => (
                    <span key={cell} className="h-1 w-3 rounded-[1px] bg-amber-50/85 dark:bg-amber-950/40" />
                  ))}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Satuan */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            Satuan ({ones} × 1 = <span className="font-math">{ones}</span>)
          </div>
          <div className="grid grid-cols-5 gap-1 min-h-[60px] content-end">
            {ones === 0 ? (
              <span className="col-span-5 text-xs italic text-slate-400">0 kubus</span>
            ) : (
              Array.from({ length: ones }).map((_, i) => (
                <span
                  key={`o-${i}`}
                  className="h-4 w-4 rounded-xs border border-emerald-700/30 bg-emerald-500 dark:bg-emerald-400"
                  title="1 satuan"
                />
              ))
            )}
          </div>
        </div>
      </div>
      {caption && (
        <p className="mt-3 border-t border-slate-200 pt-2 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
          {caption}
        </p>
      )}
    </div>
  );
};

export const RulerVisual: React.FC<{
  lengthCm: number;
  itemLabel: string;
  itemType: 'pencil' | 'eraser' | 'clip' | 'marker' | 'bottle';
}> = ({ lengthCm, itemLabel, itemType }) => {
  const maxCm = 15;
  const startX = 24;
  const pxPerCm = 24;
  const itemWidth = Math.min(lengthCm, maxCm) * pxPerCm;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
      <svg viewBox="0 0 410 118" className="w-full max-w-lg" role="img" aria-label={itemLabel}>
        {/* Item drawn above ruler starting exactly at startX (0 cm) */}
        {itemType === 'pencil' && (
          <g transform={`translate(${startX}, 14)`}>
            <rect x="0" y="6" width={Math.max(itemWidth - 18, 12)} height="18" rx="2" className="fill-amber-400 stroke-amber-700" strokeWidth="1.5" />
            <rect x="0" y="6" width="12" height="18" rx="2" className="fill-rose-400 stroke-rose-700" strokeWidth="1.5" />
            <polygon
              points={`${Math.max(itemWidth - 18, 12)},6 ${itemWidth},15 ${Math.max(itemWidth - 18, 12)},24`}
              className="fill-amber-200 stroke-amber-700"
              strokeWidth="1.5"
            />
            <polygon
              points={`${Math.max(itemWidth - 6, 14)},12 ${itemWidth},15 ${Math.max(itemWidth - 6, 14)},18`}
              className="fill-slate-800"
            />
          </g>
        )}
        {itemType === 'eraser' && (
          <g transform={`translate(${startX}, 14)`}>
            <rect x="0" y="4" width={itemWidth} height="24" rx="4" className="fill-sky-400 stroke-sky-700" strokeWidth="1.5" />
            <rect x={itemWidth * 0.6} y="4" width={itemWidth * 0.4} height="24" rx="3" className="fill-rose-400 stroke-rose-700" strokeWidth="1.5" />
          </g>
        )}
        {itemType === 'marker' && (
          <g transform={`translate(${startX}, 12)`}>
            <rect x="0" y="4" width={Math.max(itemWidth - 20, 20)} height="22" rx="4" className="fill-indigo-500 stroke-indigo-800" strokeWidth="1.5" />
            <rect x={Math.max(itemWidth - 20, 20)} y="8" width="20" height="14" rx="3" className="fill-slate-700" />
          </g>
        )}
        {(itemType === 'clip' || itemType === 'bottle') && (
          <g transform={`translate(${startX}, 14)`}>
            <rect x="0" y="4" width={itemWidth} height="22" rx="8" className="fill-emerald-400 stroke-emerald-700" strokeWidth="1.8" />
          </g>
        )}

        {/* Guide dashed line at 0 and at lengthCm */}
        <line x1={startX} y1="12" x2={startX} y2="54" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" strokeDasharray="3 2" />
        <line
          x1={startX + itemWidth}
          y1="12"
          x2={startX + itemWidth}
          y2="54"
          className="stroke-rose-600 dark:stroke-rose-400"
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />

        {/* Ruler body */}
        <rect x="10" y="52" width="388" height="44" rx="5" className="fill-amber-100 stroke-amber-500 dark:fill-slate-800 dark:stroke-amber-400" strokeWidth="2" />
        {Array.from({ length: maxCm * 2 + 1 }).map((_, tick) => {
          const isCm = tick % 2 === 0;
          const cmVal = tick / 2;
          const x = startX + cmVal * pxPerCm;
          return (
            <g key={tick}>
              <line
                x1={x}
                y1="52"
                x2={x}
                y2={isCm ? 70 : 62}
                className="stroke-slate-700 dark:stroke-slate-200"
                strokeWidth={isCm ? 1.8 : 1}
              />
              {isCm && (
                <text
                  x={x}
                  y="86"
                  textAnchor="middle"
                  className="fill-slate-800 font-mono font-semibold dark:fill-slate-100"
                  fontSize="11"
                >
                  {cmVal}
                </text>
              )}
            </g>
          );
        })}
        <text x="386" y="86" textAnchor="end" className="fill-amber-800 font-semibold dark:fill-amber-300" fontSize="10">
          cm
        </text>
      </svg>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{itemLabel}</p>
    </div>
  );
};

export const ScaleVisual: React.FC<{
  valueKg?: number;
  valueGram?: number;
  scaleType: 'dial-kg' | 'dial-gram' | 'market' | 'digital';
  itemLabel: string;
}> = ({ valueKg = 0, valueGram = 0, scaleType, itemLabel }) => {
  if (scaleType === 'market') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
        <svg viewBox="0 0 320 135" className="w-full max-w-sm" role="img" aria-label={itemLabel}>
          {/* Market scale base */}
          <rect x="45" y="92" width="230" height="22" rx="6" className="fill-slate-700 dark:fill-slate-600" />
          <line x1="95" y1="74" x2="95" y2="92" className="stroke-slate-600" strokeWidth="6" />
          <line x1="225" y1="74" x2="225" y2="92" className="stroke-slate-600" strokeWidth="6" />
          <line x1="65" y1="74" x2="255" y2="74" className="stroke-slate-500" strokeWidth="5" strokeLinecap="round" />

          {/* Left pan: Sugar bag */}
          <path d="M55 68 L135 68 L125 76 L65 76 Z" className="fill-amber-500" />
          <rect x="68" y="30" width="54" height="38" rx="8" className="fill-sky-100 stroke-sky-600 dark:fill-sky-900 dark:stroke-sky-400" strokeWidth="2" />
          <text x="95" y="53" textAnchor="middle" className="fill-sky-900 font-bold dark:fill-sky-100" fontSize="11">
            Gula
          </text>

          {/* Right pan: 2 kg iron weight + 345 g pack */}
          <path d="M185 68 L265 68 L255 76 L195 76 Z" className="fill-amber-500" />
          <rect x="192" y="34" width="30" height="34" rx="4" className="fill-slate-800 stroke-slate-500" strokeWidth="1.5" />
          <text x="207" y="55" textAnchor="middle" className="fill-white font-mono font-bold" fontSize="10">
            {valueKg}kg
          </text>
          <rect x="226" y="42" width="32" height="26" rx="4" className="fill-amber-300 stroke-amber-700" strokeWidth="1.5" />
          <text x="242" y="59" textAnchor="middle" className="fill-amber-950 font-mono font-bold" fontSize="9">
            {valueGram}g
          </text>
        </svg>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{itemLabel}</p>
      </div>
    );
  }

  // Dial scale (kg max 6, gram max 1000)
  const isGram = scaleType === 'dial-gram';
  const maxDial = isGram ? 1000 : 6;
  const currentVal = isGram ? valueGram : valueKg;
  const angleDeg = (currentVal / maxDial) * 360 - 90;
  const rad = (angleDeg * Math.PI) / 180;
  const px = 80 + Math.cos(rad) * 26;
  const py = 86 + Math.sin(rad) * 26;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
      <svg viewBox="0 0 160 138" className="h-36 w-40" role="img" aria-label={itemLabel}>
        <path d="M36 28 L124 28 L114 38 L46 38 Z" className="fill-emerald-600" />
        <rect x="75" y="38" width="10" height="10" className="fill-slate-500" />
        <rect x="30" y="46" width="100" height="80" rx="14" className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="2.5" />
        <circle cx="80" cy="86" r="33" className="fill-sky-50 stroke-sky-600 dark:fill-slate-900 dark:stroke-sky-400" strokeWidth="2" />
        {/* Tick labels */}
        {isGram
          ? [0, 250, 500, 750].map((v, idx) => {
              const a = ((idx * 90 - 90) * Math.PI) / 180;
              return (
                <text
                  key={v}
                  x={80 + Math.cos(a) * 23}
                  y={89 + Math.sin(a) * 23}
                  textAnchor="middle"
                  className="fill-slate-700 font-mono font-bold dark:fill-slate-200"
                  fontSize="8"
                >
                  {v}
                </text>
              );
            })
          : [0, 1, 2, 3, 4, 5].map((v) => {
              const a = (((v / 6) * 360 - 90) * Math.PI) / 180;
              return (
                <text
                  key={v}
                  x={80 + Math.cos(a) * 24}
                  y={89 + Math.sin(a) * 24}
                  textAnchor="middle"
                  className="fill-slate-700 font-mono font-bold dark:fill-slate-200"
                  fontSize="9"
                >
                  {v}
                </text>
              );
            })}
        <text x="80" y="103" textAnchor="middle" className="fill-sky-700 font-semibold dark:fill-sky-300" fontSize="8">
          {isGram ? 'gram' : 'kg'}
        </text>
        <line x1="80" y1="86" x2={px} y2={py} className="stroke-rose-600" strokeWidth="3" strokeLinecap="round" />
        <circle cx="80" cy="86" r="4" className="fill-slate-800 dark:fill-white" />
      </svg>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{itemLabel}</p>
    </div>
  );
};

export const ObjectGroupVisual: React.FC<{
  groups: number;
  perGroup: number;
  itemLabel: string;
  itemShape: 'apple' | 'marble' | 'candy' | 'strawberry';
}> = ({ groups, perGroup, itemLabel, itemShape }) => {
  const colorClass =
    itemShape === 'apple'
      ? 'bg-rose-500 border-rose-700'
      : itemShape === 'strawberry'
        ? 'bg-pink-500 border-pink-700'
        : itemShape === 'candy'
          ? 'bg-amber-500 border-amber-700'
          : 'bg-sky-500 border-sky-700';

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: groups }).map((_, gIdx) => (
          <div
            key={gIdx}
            className="rounded-lg border border-slate-300 bg-white p-2.5 dark:border-slate-600 dark:bg-slate-800"
          >
            <div className="mb-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Kelompok {gIdx + 1}
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {Array.from({ length: perGroup }).map((__, iIdx) => (
                <span
                  key={iIdx}
                  className={`inline-block h-4 w-4 rounded-full border ${colorClass}`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">{itemLabel}</p>
    </div>
  );
};

export const BalanceEquationVisual: React.FC<{ leftText: string; rightText: string }> = ({
  leftText,
  rightText,
}) => (
  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
    <div className="mx-auto flex max-w-md flex-col items-center">
      <div className="flex w-full items-center justify-between gap-3">
        <div className="flex-1 rounded-lg border border-sky-300 bg-sky-50 px-3 py-2.5 text-center font-math text-base font-semibold text-sky-900 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-100">
          {leftText}
        </div>
        <span className="font-math text-xl font-bold text-amber-600 dark:text-amber-400">=</span>
        <div className="flex-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2.5 text-center font-math text-base font-semibold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-100">
          {rightText}
        </div>
      </div>
      <div className="mt-1 h-1.5 w-3/4 rounded-full bg-slate-400 dark:bg-slate-600" />
      <div className="h-0 w-0 border-x-8 border-b-[12px] border-x-transparent border-b-slate-500 dark:border-b-slate-400" />
    </div>
  </div>
);

export const RenderQuestionVisual: React.FC<{ visual?: QuestionVisual }> = ({ visual }) => {
  if (!visual) return null;
  switch (visual.kind) {
    case 'dienes':
      return <DienesBlocksVisual value={visual.value} caption={visual.caption} />;
    case 'ruler':
      return <RulerVisual lengthCm={visual.lengthCm} itemLabel={visual.itemLabel} itemType={visual.itemType} />;
    case 'scale':
      return (
        <ScaleVisual
          valueKg={visual.valueKg}
          valueGram={visual.valueGram}
          scaleType={visual.scaleType}
          itemLabel={visual.itemLabel}
        />
      );
    case 'groups':
      return (
        <ObjectGroupVisual
          groups={visual.groups}
          perGroup={visual.perGroup}
          itemLabel={visual.itemLabel}
          itemShape={visual.itemShape}
        />
      );
    case 'balance':
      return <BalanceEquationVisual leftText={visual.leftText} rightText={visual.rightText} />;
    default:
      return null;
  }
};
