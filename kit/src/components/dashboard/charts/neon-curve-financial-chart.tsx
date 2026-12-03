// Ported from MyUILibrary (NeonCurveFinancialChart) onto kit tokens.
import * as React from "react";
import { useState } from "react";

export interface FinancialQuarterData {
  quarter: string;
  revenue: number;
  cost: number;
}

export interface NeonCurveFinancialChartProps {
  title?: string;
  data?: FinancialQuarterData[];
  maxY?: number;
  yTicks?: number[];
  showLegend?: boolean;
  revenueColor?: string;
  costColor?: string;
  onPointHover?: (quarter: FinancialQuarterData | null) => void;
  className?: string;
}

export const DEFAULT_FINANCIAL_DATA: FinancialQuarterData[] = [
  { quarter: 'Q1', revenue: 500, cost: 320 },
  { quarter: 'Q2', revenue: 630, cost: 410 },
  { quarter: 'Q3', revenue: 590, cost: 380 },
  { quarter: 'Q4', revenue: 780, cost: 520 },
];

export const NeonCurveFinancialChart: React.FC<NeonCurveFinancialChartProps> = ({
  data = DEFAULT_FINANCIAL_DATA,
  maxY = 800,
  yTicks = [800, 600, 400, 200, 0],
  showLegend = true,
  revenueColor = '#2dd4bf', // Emerald/Teal neon
  costColor = '#06b6d4', // Cyan neon
  onPointHover,
  className = '',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // SVG Dimensions & Margins
  const width = 560;
  const height = 320;
  const paddingLeft = 50;
  const paddingRight = 30;
  const paddingTop = 40;
  const paddingBottom = 45;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Coordinate mapping
  const getX = (index: number) => {
    return paddingLeft + (index / (data.length - 1)) * chartWidth;
  };

  const getY = (val: number) => {
    return paddingTop + chartHeight - (val / maxY) * chartHeight;
  };

  // Generate smooth cubic bezier SVG path string
  const createSmoothPath = (values: number[]) => {
    const points = values.map((val, idx) => ({ x: getX(idx), y: getY(val) }));
    if (points.length === 0) return '';
    let d = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
      const p0 = i > 0 ? points[i - 1] : points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = i != points.length - 2 ? points[i + 2] : p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;

      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return d;
  };

  // Generate smooth area path (from top curve down to bottom)
  const createAreaPath = (values: number[]) => {
    const linePath = createSmoothPath(values);
    if (!linePath) return '';
    const bottomY = getY(0);
    const startX = getX(0);
    const endX = getX(values.length - 1);
    return `${linePath} L ${endX} ${bottomY} L ${startX} ${bottomY} Z`;
  };

  const revenuePath = createSmoothPath(data.map((d) => d.revenue));
  const costPath = createSmoothPath(data.map((d) => d.cost));
  const revenueAreaPath = createAreaPath(data.map((d) => d.revenue));

  return (
    <div
      className={`w-full max-w-xl mx-auto bg-[#07090E] p-6 sm:p-8 rounded-3xl border border-slate-800/90 shadow-2xl select-none font-sans relative ${className}`}
    >
      {/* 1. Header Legend (Görseldeki Revenue / Cost göstergeleri) */}
      {showLegend && (
        <div className="flex items-center justify-end gap-5 mb-3 text-xs font-sans">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shadow-xs shadow-teal-400/50"
              style={{ backgroundColor: revenueColor }}
            />
            <span className="text-fg-subtle font-medium">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shadow-xs shadow-cyan-400/50"
              style={{ backgroundColor: costColor }}
            />
            <span className="text-fg-subtle font-medium">Cost</span>
          </div>
        </div>
      )}

      {/* 2. SVG Line & Area Chart */}
      <div className="relative w-full aspect-[16/10]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
        >
          <defs>
            {/* Neon Glow Area Gradient (Görseldeki aşağı doğru süzülen zümrüt ışıltısı) */}
            <linearGradient id="neonEmeraldGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={revenueColor} stopOpacity="0.32" />
              <stop offset="60%" stopColor={revenueColor} stopOpacity="0.10" />
              <stop offset="100%" stopColor={revenueColor} stopOpacity="0.0" />
            </linearGradient>

            {/* Filter for subtle line glow */}
            <filter id="neonLineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Horizontal Gridlines & Y-Axis Labels */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                {/* Y-label */}
                <text
                  x={paddingLeft - 14}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-fg-muted font-sans text-[11px] font-mono select-none"
                >
                  {tick}
                </text>
                {/* Gridline (Görseldeki yatay ince gri çizgiler) */}
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#1E2433"
                  strokeWidth="1.2"
                />
              </g>
            );
          })}

          {/* Area Fill Gradient under Revenue */}
          <path d={revenueAreaPath} fill="url(#neonEmeraldGlow)" />

          {/* Revenue Smooth Curve (Görseldeki üstteki zümrüt eğrisi) */}
          <path
            d={revenuePath}
            fill="none"
            stroke={revenueColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            filter="url(#neonLineGlow)"
          />

          {/* Cost Smooth Curve (Görseldeki alttaki camgöbeği eğrisi) */}
          <path
            d={costPath}
            fill="none"
            stroke={costColor}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Hover Crosshairs & Data Points */}
          {data.map((point, idx) => {
            const x = getX(idx);
            const yRev = getY(point.revenue);
            const yCost = getY(point.cost);
            const isHovered = hoveredIdx === idx;

            return (
              <g
                key={point.quarter}
                className="cursor-pointer"
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  onPointHover?.(point);
                }}
                onMouseLeave={() => {
                  setHoveredIdx(null);
                  onPointHover?.(null);
                }}
              >
                {/* Interactive Click/Hover Hitbox Area */}
                <rect
                  x={x - chartWidth / (data.length * 2)}
                  y={paddingTop}
                  width={chartWidth / data.length}
                  height={chartHeight}
                  fill="transparent"
                />

                {/* Vertical Dotted Guide Line on hover */}
                {isHovered && (
                  <line
                    x1={x}
                    y1={paddingTop}
                    x2={x}
                    y2={paddingTop + chartHeight}
                    stroke="#38BDF8"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    opacity="0.5"
                  />
                )}

                {/* Revenue Point Glow Circle */}
                <circle
                  cx={x}
                  cy={yRev}
                  r={isHovered ? 5.5 : 3.5}
                  fill={revenueColor}
                  stroke="#07090E"
                  strokeWidth="2"
                  className="transition-all duration-150"
                />

                {/* Cost Point Glow Circle */}
                <circle
                  cx={x}
                  cy={yCost}
                  r={isHovered ? 5 : 3}
                  fill={costColor}
                  stroke="#07090E"
                  strokeWidth="2"
                  className="transition-all duration-150"
                />

                {/* X-Axis Quarter Label (Q1, Q2, Q3, Q4) */}
                <text
                  x={x}
                  y={height - 12}
                  textAnchor="middle"
                  className={`font-sans text-xs select-none transition-colors ${
                    isHovered
                      ? 'fill-teal-300 font-bold'
                      : 'fill-line-strong font-medium'
                  }`}
                >
                  {point.quarter}
                </text>
              </g>
            );
          })}
        </svg>

        {/* 3. Floating Tooltip when hovering over a quarter */}
        {hoveredIdx !== null && (
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#121826]/95 border border-slate-700/80 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-xl flex items-center gap-4 text-xs pointer-events-none"
            style={{
              left: `${(getX(hoveredIdx) / width) * 100}%`,
            }}
          >
            <div>
              <span className="text-[10px] text-fg-subtle block font-mono">
                {data[hoveredIdx].quarter}
              </span>
              <span className="text-teal-300 font-bold font-mono">
                ${data[hoveredIdx].revenue}
              </span>
              <span className="text-[10px] text-fg-muted ml-1">Rev</span>
            </div>
            <div className="w-[1px] h-6 bg-inverse-hover" />
            <div>
              <span className="text-[10px] text-fg-subtle block font-mono">Cost</span>
              <span className="text-cyan-300 font-bold font-mono">
                ${data[hoveredIdx].cost}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

