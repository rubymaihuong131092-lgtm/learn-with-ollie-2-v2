import React, { useState } from 'react';
import { ModuleKey, SessionStats, StudentProfile, UnitConfig } from '../types';
import { OllieLogo, VocabIllustration } from './OllieMascot';

interface ReportCardSectionProps {
  unit: UnitConfig;
  student: StudentProfile;
  stats: SessionStats;
  onResetSession: () => void;
  onUpdateStudent: (name: string, className: string) => void;
}

function drawOllieLogoOnCanvas(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#FFF7ED';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EA580C';
  ctx.stroke();

  // Body
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.12, r * 0.56, r * 0.58, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#0891B2';
  ctx.fill();

  // Belly
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.28, r * 0.36, r * 0.32, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#ECFEFF';
  ctx.fill();

  // Eye patches & iris
  [-1, 1].forEach((dir) => {
    const ex = cx + dir * r * 0.23;
    const ey = cy - r * 0.14;
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
  });

  // Beak
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.1, cy);
  ctx.lineTo(cx + r * 0.1, cy);
  ctx.lineTo(cx, cy + r * 0.18);
  ctx.closePath();
  ctx.fillStyle = '#EA580C';
  ctx.fill();
  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
}


export const ReportCardSection: React.FC<ReportCardSectionProps> = ({
  unit,
  student,
  stats,
  onResetSession,
  onUpdateStudent,
}) => {
  const [subTab, setSubTab] = useState<'summary' | 'export'>('summary');
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  const moduleList = Object.values(stats.modules) as SessionStats['modules'][ModuleKey][];
  const completedCount = moduleList.filter((m) => m.done).length;
  const totalModules = moduleList.length;
  const completionPct = Math.round((completedCount / totalModules) * 100);
  const reportDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1520;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // White Page Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top Orange Banner
    ctx.fillStyle = '#EA580C';
    ctx.fillRect(0, 0, canvas.width, 210);

    drawOllieLogoOnCanvas(ctx, 118, 105, 62);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('LEARN WITH OLLIE 2', 208, 86);
    ctx.font = '600 24px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillStyle = '#FFEDD5';
    ctx.fillText(`${unit.title} · Student Achievement Report`, 208, 130);
    ctx.font = '600 20px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`Generated on ${reportDate}`, 208, 168);

    // Student Info Card
    roundRect(ctx, 60, 245, 1080, 125, 20);
    ctx.fillStyle = '#FFF7ED';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#FDBA74';
    ctx.stroke();

    ctx.fillStyle = '#9A3412';
    ctx.font = '700 20px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('STUDENT NAME', 96, 290);
    ctx.fillText('CLASS', 540, 290);
    ctx.fillText('COMPLETION', 850, 290);

    ctx.fillStyle = '#0F172A';
    ctx.font = '800 32px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(student.name, 96, 338);
    ctx.fillText(student.className, 540, 338);
    ctx.fillStyle = '#EA580C';
    ctx.fillText(`${completedCount}/${totalModules} (${completionPct}%)`, 850, 338);

    // 4 KPI Metric Boxes
    const kpis = [
      { label: 'Total Score', value: `${stats.totalScore} pts`, color: '#EA580C' },
      { label: 'Correct Answers', value: `${stats.totalCorrect}`, color: '#059669' },
      { label: 'Mistakes', value: `${stats.totalMistakes}`, color: '#DC2626' },
      { label: 'Best Fast Streak', value: `${stats.bestStreak}x`, color: '#0284C7' },
    ];

    kpis.forEach((kpi, idx) => {
      const bx = 60 + idx * 276;
      const by = 400;
      roundRect(ctx, bx, by, 252, 120, 18);
      ctx.fillStyle = '#F8FAFC';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#E2E8F0';
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '600 18px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(kpi.label, bx + 24, by + 42);

      ctx.fillStyle = kpi.color;
      ctx.font = '800 34px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(kpi.value, bx + 24, by + 92);
    });

    // Module Progress Table Header
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 26px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('Activity & Game Record', 60, 580);

    roundRect(ctx, 60, 605, 1080, 56, 12);
    ctx.fillStyle = '#0F172A';
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 19px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText('Activity / Module', 86, 640);
    ctx.fillText('Status', 620, 640);
    ctx.fillText('Score', 820, 640);
    ctx.fillText('Mistakes', 990, 640);

    moduleList.forEach((mod, idx) => {
      const ry = 668 + idx * 66;
      roundRect(ctx, 60, ry, 1080, 58, 10);
      ctx.fillStyle = idx % 2 === 0 ? '#FFFFFF' : '#F8FAFC';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#E2E8F0';
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 20px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(mod.label, 86, ry + 36);

      ctx.fillStyle = mod.done ? '#059669' : '#64748B';
      ctx.font = '800 19px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(mod.done ? 'DONE' : 'IN PROGRESS', 620, ry + 36);

      ctx.fillStyle = '#EA580C';
      ctx.font = '700 20px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.fillText(`${mod.score} pts`, 820, ry + 36);

      ctx.fillStyle = mod.mistakes > 0 ? '#DC2626' : '#334155';
      ctx.fillText(`${mod.mistakes}`, 1020, ry + 36);
    });

    // Footer Signature
    ctx.fillStyle = '#475569';
    ctx.font = '600 18px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(
      `Fast Bonus Answers (<5s): ${stats.fastBonusCount} · Polaroids Captured: ${stats.polaroids.length}`,
      60,
      1445
    );
    ctx.fillText('Teacher / Parent Signature: ________________________', 660, 1445);

    const safeName = student.name.replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeClass = student.className.replace(/[^a-zA-Z0-9_-]/g, '_');
    const link = document.createElement('a');
    link.download = `LearnWithOllie2_${unit.id}_Report_${safeName}_${safeClass}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    setDownloadNote('Report card PNG image saved!');
    setTimeout(() => setDownloadNote(null), 4000);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* 2 Sub-mode Switcher for Report Card */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 p-1.5 bg-orange-50 rounded-xl border border-orange-100">
          <button
            type="button"
            onClick={() => setSubTab('summary')}
            className={`px-5 py-2.5 rounded-lg font-bold text-base cursor-pointer whitespace-nowrap ${
              subTab === 'summary'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-orange-700'
            }`}
          >
            1. Progress Summary
          </button>
          <button
            type="button"
            onClick={() => setSubTab('export')}
            className={`px-5 py-2.5 rounded-lg font-bold text-base cursor-pointer whitespace-nowrap ${
              subTab === 'export'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-700 hover:text-orange-700'
            }`}
          >
            2. Export Image &amp; PDF
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadPng}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            Download Report Image (PNG)
          </button>
          <button
            type="button"
            onClick={handlePrintPdf}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm cursor-pointer whitespace-nowrap"
          >
            Save / Print PDF
          </button>
        </div>
      </div>

      {downloadNote && (
        <div className="no-print p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-sm">
          {downloadNote}
        </div>
      )}

      {/* Editable Student Info Bar (replaces initial blocking login) */}
      <div className="no-print bg-white border border-orange-200 rounded-2xl p-4 md:p-5 shadow-sm flex flex-wrap items-end gap-4">
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="report-student-name" className="block text-xs font-extrabold uppercase text-orange-800 mb-1">
            Student Name (for Certificate)
          </label>
          <input
            id="report-student-name"
            type="text"
            value={student.name}
            onChange={(e) => onUpdateStudent(e.target.value, student.className)}
            placeholder="Enter student name..."
            className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-orange-600 focus:outline-none text-sm font-bold text-slate-900"
          />
        </div>
        <div className="w-full sm:w-44">
          <label htmlFor="report-student-class" className="block text-xs font-extrabold uppercase text-orange-800 mb-1">
            Class
          </label>
          <input
            id="report-student-class"
            type="text"
            value={student.className}
            onChange={(e) => onUpdateStudent(student.name, e.target.value)}
            placeholder="e.g. 2A"
            className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-orange-600 focus:outline-none text-sm font-bold text-slate-900"
          />
        </div>
      </div>

      {/* Printable Report Card Surface */}
      <div
        id="printable-report-card"
        className="bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-sm"
      >
        {/* Official Brand Header with Ollie Mascot */}
        <div className="bg-orange-600 text-white p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <OllieLogo className="w-16 h-16 shrink-0" />
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Learn with Ollie 2
              </h2>
              <p className="text-orange-100 font-semibold text-sm md:text-base">
                {unit.title} · Student Achievement Report
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold uppercase tracking-wider text-orange-100">
              Report Date
            </div>
            <div className="text-base font-extrabold">{reportDate}</div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Student Details Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-orange-50/70 border border-orange-200 rounded-2xl p-5">
            <div>
              <div className="text-xs font-bold uppercase text-orange-800">Student Name</div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">{student.name}</div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-orange-800">Class</div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">
                {student.className}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-orange-800">Unit Progress</div>
              <div className="text-xl font-extrabold text-orange-700 mt-0.5 tabular-nums">
                {completedCount} / {totalModules} Done ({completionPct}%)
              </div>
            </div>
          </div>

          {/* Summary KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50">
              <div className="text-xs font-semibold text-slate-500">Total Score</div>
              <div className="text-3xl font-extrabold text-orange-600 mt-1 tabular-nums">
                {stats.totalScore} pts
              </div>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50">
              <div className="text-xs font-semibold text-slate-500">Correct Answers</div>
              <div className="text-3xl font-extrabold text-emerald-700 mt-1 tabular-nums">
                {stats.totalCorrect}
              </div>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50">
              <div className="text-xs font-semibold text-slate-500">Mistakes</div>
              <div className="text-3xl font-extrabold text-red-600 mt-1 tabular-nums">
                {stats.totalMistakes}
              </div>
            </div>
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50">
              <div className="text-xs font-semibold text-slate-500">Best Fast Streak (&lt;5s)</div>
              <div className="text-3xl font-extrabold text-sky-700 mt-1 tabular-nums">
                {stats.bestStreak}x
              </div>
            </div>
          </div>

          {/* Export Instructions Banner when Export tab is active */}
          {subTab === 'export' && (
            <div className="no-print p-5 rounded-2xl bg-sky-50 border border-sky-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Save &amp; Share {student.name}&apos;s Report Card
                </h3>
                <p className="text-sm text-slate-600 mt-0.5">
                  Download a high-resolution PNG certificate with the Ollie logo or save an A4 PDF copy.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm cursor-pointer"
                >
                  Download PNG Certificate
                </button>
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm cursor-pointer"
                >
                  Print / Save as PDF
                </button>
              </div>
            </div>
          )}

          {/* Module Breakdown Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-bold">Activity / Task</th>
                  <th className="py-3.5 px-4 font-bold">Category</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-4 font-bold text-right">Score</th>
                  <th className="py-3.5 px-4 font-bold text-right">Mistakes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {moduleList.map((mod) => (
                  <tr key={mod.key} className="hover:bg-orange-50/40">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{mod.label}</td>
                    <td className="py-3.5 px-4 text-slate-600">{mod.category}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`font-extrabold text-xs ${
                          mod.done ? 'text-emerald-700' : 'text-slate-400'
                        }`}
                      >
                        {mod.done ? 'DONE' : 'NOT YET'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-orange-600 tabular-nums">
                      {mod.score} pts
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-slate-700 tabular-nums">
                      {mod.mistakes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Polaroid Gallery Preview inside Report */}
          {stats.polaroids.length > 0 && (
            <div className="pt-2">
              <h4 className="text-base font-extrabold text-slate-900 mb-3">
                Magic Camera Polaroids ({stats.polaroids.length})
              </h4>
              <div className="flex flex-wrap gap-3">
                {stats.polaroids.slice(-8).map((p) => (
                  <div
                    key={p.id}
                    className="w-24 bg-white border border-slate-200 p-2 rounded-lg text-center shadow-xs"
                  >
                    <div className="bg-orange-50 rounded p-1.5 flex justify-center">
                      <VocabIllustration word={p.word} className="w-12 h-12" />
                    </div>
                    <div className="mt-1 font-extrabold text-xs text-slate-900">{p.word}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Export / Account Footer */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              Fast Streak Answers (&lt;5s): <strong className="text-slate-800">{stats.fastBonusCount}</strong> ·
              Signed in at {student.signedInAt}
            </div>
            <div className="no-print flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResetSession}
                className="px-4 py-2 rounded-lg border border-red-200 text-red-700 font-bold hover:bg-red-50 cursor-pointer"
              >
                Reset Scores
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
