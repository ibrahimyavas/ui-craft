// Ported from MyUILibrary (DeploymentHeatmapActivityMatrix) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { GitBranch } from "@/lib/icons";

export interface DeploymentHeatmapActivityMatrixProps {
  title?: string;
  totalDeployments?: number;
  highlightSummary?: string;
  className?: string;
}

// 7 rows (days), 26 columns (weeks)
// Generate realistic GitHub-like deployment intensity matrix
const generateHeatmapMatrix = () => {
  const matrix: number[][] = [];
  for (let r = 0; r < 7; r++) {
    const row: number[] = [];
    for (let c = 0; c < 26; c++) {
      // Create pattern matching image: heavier on Mon-Wed (top 3 rows), lighter on weekend
      if (r < 3) {
        // Mon, Tue, Wed have frequent high numbers (2, 3, 4)
        const rand = (r * 7 + c * 13) % 10;
        if (rand > 7) row.push(4); // bright white
        else if (rand > 4) row.push(3); // light gray
        else if (rand > 2) row.push(2); // medium gray
        else row.push(1);
      } else {
        // Thu, Fri, Sat, Sun have darker tones (0, 1, 2)
        const rand = (r * 11 + c * 5) % 10;
        if (rand > 8) row.push(2);
        else if (rand > 5) row.push(1);
        else row.push(0);
      }
    }
    matrix.push(row);
  }
  return matrix;
};

const CELL_COLORS = [
  'bg-[#12141C]', // Level 0: darkest
  'bg-[#272B38]', // Level 1: mid-dark
  'bg-[#52586A]', // Level 2: medium
  'bg-[#9CA3AF]', // Level 3: light
  'bg-[#FFFFFF]', // Level 4: bright white
];

export const DeploymentHeatmapActivityMatrix: React.FC<DeploymentHeatmapActivityMatrixProps> = ({
  title = 'Deployments',
  totalDeployments = 608,
  highlightSummary = 'Busiest Mon, 4 Nov (10) · 9-day active streak',
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'Deployments' | 'Incidents' | 'Reviews'>('Deployments');
  const [matrix] = useState(generateHeatmapMatrix());

  const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#0B0C10] text-slate-200 border border-surface/5 p-6 sm:p-8 select-none shadow-2xl space-y-6 ${className}`}
    >
      {/* ================= TOP HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 text-left">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-fg-subtle font-semibold">
            <GitBranch className="w-3.5 h-3.5" />
            <span>{title}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
            {totalDeployments}
          </h2>
          <p className="text-xs text-fg-subtle">
            {highlightSummary}
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center bg-[#12141C] p-1 rounded-xl border border-surface/5 self-start sm:self-auto">
          {(['Deployments', 'Incidents', 'Reviews'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#1C1F2B] text-white font-bold shadow-xs'
                  : 'text-fg-subtle hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ================= HEATMAP GRID ================= */}
      <div className="overflow-x-auto pt-2">
        <div className="min-w-[640px] space-y-2">
          {/* Month Labels */}
          <div className="flex justify-between pl-8 pr-2 text-[11px] font-mono text-fg-muted">
            {months.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          {/* Grid Rows with Day Labels */}
          <div className="flex gap-2">
            {/* Day Labels (Mon, Wed, Fri) */}
            <div className="flex flex-col justify-between py-1 text-[10px] font-mono text-fg-muted w-6 text-left">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* 7 x 26 Square Grid */}
            <div className="grid grid-rows-7 grid-flow-col gap-1.5 flex-1">
              {matrix.flatMap((row, rIdx) =>
                row.map((level, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-xs transition-transform hover:scale-125 cursor-pointer ${
                      CELL_COLORS[level]
                    }`}
                    title={`Week ${cIdx + 1}, Day ${rIdx + 1}: Level ${level}`}
                  />
                ))
              )}
            </div>
          </div>

          {/* Bottom Right Intensity Legend */}
          <div className="flex items-center justify-end gap-2 pt-3 text-[10px] font-mono text-fg-muted">
            <span>Less</span>
            {CELL_COLORS.map((col, idx) => (
              <span
                key={idx}
                className={`w-2.5 h-2.5 rounded-xs ${col}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Convenient Export Aliases
export const GitActivityHeatmapCard = DeploymentHeatmapActivityMatrix;
export const CommitDeploymentMatrix = DeploymentHeatmapActivityMatrix;
export const DevOpsActivityHeatmap = DeploymentHeatmapActivityMatrix;

