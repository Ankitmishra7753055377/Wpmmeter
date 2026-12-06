import { useState } from 'react';
import { BarChart3, Trash2 } from 'lucide-react';
import { TestResult } from '../types/typing';

interface ProgressSectionProps {
  history: TestResult[];
  onClearHistory: () => void;
}

export function ProgressSection({ history, onClearHistory }: ProgressSectionProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const testsTaken = history.length;
  const bestWpm = testsTaken > 0 ? Math.max(...history.map((h) => h.wpm)) : 0;
  const avgWpm =
    testsTaken > 0
      ? Math.round(history.reduce((sum, h) => sum + h.wpm, 0) / testsTaken)
      : 0;
  const avgAccuracy =
    testsTaken > 0
      ? Math.round(history.reduce((sum, h) => sum + h.accuracy, 0) / testsTaken)
      : 0;

  // Plot last 20 tests for crisp readability
  const chartData = history.slice(-20);
  const chartW = 760;
  const chartH = 240;
  const padL = 44;
  const padR = 44;
  const padT = 22;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const maxWpm = Math.max(60, ...chartData.map((d) => d.wpm + 10));

  const getX = (index: number) => {
    if (chartData.length <= 1) return padL + plotW / 2;
    return padL + (index / (chartData.length - 1)) * plotW;
  };

  const getWpmY = (wpm: number) => padT + plotH - (wpm / maxWpm) * plotH;
  const getAccY = (acc: number) => padT + plotH - (Math.min(100, Math.max(0, acc)) / 100) * plotH;

  const wpmLinePoints = chartData
    .map((d, i) => `${getX(i).toFixed(1)},${getWpmY(d.wpm).toFixed(1)}`)
    .join(' ');
  const accLinePoints = chartData
    .map((d, i) => `${getX(i).toFixed(1)},${getAccY(d.accuracy).toFixed(1)}`)
    .join(' ');

  const wpmAreaPath =
    chartData.length > 1
      ? `M ${getX(0).toFixed(1)} ${(padT + plotH).toFixed(1)} ` +
        chartData
          .map((d, i) => `L ${getX(i).toFixed(1)} ${getWpmY(d.wpm).toFixed(1)}`)
          .join(' ') +
        ` L ${getX(chartData.length - 1).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

  const hoveredItem = hoveredIdx !== null ? chartData[hoveredIdx] : null;

  return (
    <section aria-labelledby="your-progress-heading" className="mt-12">
      <div className="wpm-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2
              id="your-progress-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5"
            >
              <BarChart3 className="w-5 h-5 text-[#3080FF]" />
              Your Progress
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Stored privately in your browser&apos;s localStorage across every completed typing test.
            </p>
          </div>

          {testsTaken > 0 && (
            <div className="flex items-center gap-2">
              {confirmClear ? (
                <>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Clear all saved results?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearHistory();
                      setConfirmClear(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#EF4444] text-white text-xs font-semibold hover:bg-red-600 transition-colors cursor-pointer"
                  >
                    Yes, Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/[0.12] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/[0.1] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-[#EF4444]/60 hover:text-[#EF4444] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear History
                </button>
              )}
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="wpm-surface-elevated rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Best WPM
            </div>
            <div className="mt-1 font-mono tabular-nums text-3xl font-extrabold text-[#3080FF]">
              {bestWpm}
            </div>
          </div>
          <div className="wpm-surface-elevated rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Average WPM
            </div>
            <div className="mt-1 font-mono tabular-nums text-3xl font-extrabold text-[#00D4A1]">
              {avgWpm}
            </div>
            {testsTaken > 0 && (
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Avg Accuracy: {avgAccuracy}%
              </div>
            )}
          </div>
          <div className="wpm-surface-elevated rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tests Taken
            </div>
            <div className="mt-1 font-mono tabular-nums text-3xl font-extrabold text-slate-900 dark:text-white">
              {testsTaken}
            </div>
          </div>
        </div>

        {/* Responsive SVG Progress Chart */}
        {chartData.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-white/[0.12] py-12 px-6 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Complete your first typing test above to plot your WPM and Accuracy trend here.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Every session is automatically saved in localStorage — no account needed.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-medium">
                  <span className="w-3 h-0.5 bg-[#3080FF] inline-block rounded" />
                  Net WPM (left axis)
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-medium">
                  <span className="w-3 h-0.5 bg-[#00D4A1] inline-block rounded" />
                  Accuracy % (right axis)
                </span>
              </div>
              {hoveredItem && (
                <div className="font-mono text-xs text-slate-700 dark:text-slate-200">
                  <span className="text-[#3080FF] font-bold">{hoveredItem.wpm} WPM</span> ·{' '}
                  <span className="text-[#00D4A1] font-bold">{hoveredItem.accuracy}% Acc</span> ·{' '}
                  <span>{hoveredItem.languageName}</span> ·{' '}
                  <span>{new Date(hoveredItem.date).toLocaleDateString()}</span>
                </div>
              )}
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-auto min-w-[460px]"
                role="img"
                aria-label="WPM and Accuracy progress chart"
              >
                <defs>
                  <linearGradient id="wpmFillGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3080FF" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#3080FF" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines */}
                {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => {
                  const y = padT + plotH - frac * plotH;
                  const wpmTick = Math.round(frac * maxWpm);
                  const accTick = Math.round(frac * 100);
                  return (
                    <g key={idx}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="currentColor"
                        className="text-slate-200 dark:text-white/[0.08]"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 text-[10px] font-mono"
                      >
                        {wpmTick}
                      </text>
                      <text
                        x={chartW - padR + 8}
                        y={y + 4}
                        textAnchor="start"
                        className="fill-[#00D4A1]/80 text-[10px] font-mono"
                      >
                        {accTick}%
                      </text>
                    </g>
                  );
                })}

                {/* WPM Area Fill */}
                {wpmAreaPath && <path d={wpmAreaPath} fill="url(#wpmFillGrad)" />}

                {/* Accuracy Line */}
                {chartData.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#00D4A1"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    points={accLinePoints}
                  />
                )}

                {/* WPM Line */}
                {chartData.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#3080FF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={wpmLinePoints}
                  />
                )}

                {/* Data Points */}
                {chartData.map((d, i) => {
                  const cx = getX(i);
                  const cyWpm = getWpmY(d.wpm);
                  const cyAcc = getAccY(d.accuracy);
                  const isHovered = hoveredIdx === i;
                  return (
                    <g
                      key={d.id}
                      onMouseEnter={() => setHoveredIdx(i)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={cx}
                        cy={cyAcc}
                        r={isHovered ? 5 : 3.5}
                        fill="#00D4A1"
                      />
                      <circle
                        cx={cx}
                        cy={cyWpm}
                        r={isHovered ? 6 : 4}
                        fill="#3080FF"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text
                        x={cx}
                        y={chartH - 10}
                        textAnchor="middle"
                        className="fill-slate-400 text-[10px] font-mono"
                      >
                        #{history.length - chartData.length + i + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
