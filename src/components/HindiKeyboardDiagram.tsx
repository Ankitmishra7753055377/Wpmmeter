import { HindiLayout } from '../types/typing';
import {
  findHindiKeyForChar,
  getHindiKeyboardRows,
  HINDI_LAYOUT_INFO,
} from '../utils/hindiKeyboards';

interface HindiKeyboardDiagramProps {
  layout: HindiLayout;
  nextChar?: string;
  pressedCode: string | null;
  shiftActive: boolean;
  onVirtualKeyPress?: (char: string) => void;
}

export function HindiKeyboardDiagram({
  layout,
  nextChar,
  pressedCode,
  shiftActive,
  onVirtualKeyPress,
}: HindiKeyboardDiagramProps) {
  const rows = getHindiKeyboardRows(layout);
  const target = findHindiKeyForChar(nextChar, layout);
  const layoutMeta = HINDI_LAYOUT_INFO[layout];

  const isTargetShift = Boolean(target?.shiftRequired);

  return (
    <div className="wpm-card rounded-xl p-4 sm:p-5 mt-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Interactive Hindi Keyboard Guide — {layoutMeta.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {layoutMeta.subtitle}
          </p>
        </div>

        {nextChar && (
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span>Next key:</span>
            <span className="font-script-devanagari text-base font-bold text-[#3080FF] px-2 py-0.5 rounded bg-[#3080FF]/12 border border-[#3080FF]/30">
              {nextChar === ' ' ? 'Space' : nextChar}
            </span>
            {target?.shiftRequired && (
              <span className="font-semibold text-[#F99C00]">+ Shift</span>
            )}
            {target?.hintNote && (
              <span className="text-slate-500 dark:text-slate-400">
                ({target.hintNote})
              </span>
            )}
          </div>
        )}
      </div>

      {/* Scrollable wrapper on very narrow mobile screens */}
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[680px] space-y-1.5 select-none">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center gap-1.5">
              {/* Row start spacers / modifiers */}
              {rowIndex === 1 && (
                <div className="w-12 h-12 rounded-lg border border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#14141B] text-[10px] font-medium text-slate-500 flex items-center justify-center shrink-0">
                  Tab
                </div>
              )}
              {rowIndex === 2 && (
                <div className="w-16 h-12 rounded-lg border border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#14141B] text-[10px] font-medium text-slate-500 flex items-center justify-center shrink-0">
                  Caps
                </div>
              )}
              {rowIndex === 3 && (
                <div
                  className={`w-20 h-12 rounded-lg border text-xs font-semibold flex items-center justify-center shrink-0 transition-all duration-150 ${
                    shiftActive
                      ? 'bg-[#00D4A1] text-[#050507] border-[#00D4A1] shadow-sm'
                      : isTargetShift
                      ? 'bg-[#F99C00]/20 text-[#F99C00] border-[#F99C00] ring-2 ring-[#F99C00]/30'
                      : 'border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#14141B] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Shift
                </div>
              )}

              {row.map((keyDef) => {
                const isNextKey = target?.code === keyDef.code;
                const isPressed = pressedCode === keyDef.code;

                let stateClasses =
                  'border-slate-200 dark:border-white/[0.09] bg-white dark:bg-[#181820] text-slate-800 dark:text-slate-100 hover:border-[#3080FF]/50';

                if (isPressed) {
                  stateClasses =
                    'bg-[#00D4A1] text-[#050507] border-[#00D4A1] scale-[0.97] shadow-md';
                } else if (isNextKey) {
                  stateClasses =
                    'bg-[#3080FF] text-white border-[#3080FF] ring-2 ring-[#3080FF]/35 shadow-md';
                }

                return (
                  <button
                    key={keyDef.code}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onVirtualKeyPress?.(shiftActive ? keyDef.shift : keyDef.normal);
                    }}
                    className={`flex-1 h-12 rounded-lg border px-1.5 py-1 flex flex-col justify-between transition-all duration-150 cursor-pointer ${stateClasses}`}
                    title={`${keyDef.qwerty}: ${keyDef.normal} | Shift+${keyDef.qwerty}: ${keyDef.shift}`}
                  >
                    <div className="w-full flex items-center justify-between text-[10px] leading-none">
                      <span
                        className={`font-mono font-semibold ${
                          isPressed
                            ? 'text-[#050507]/80'
                            : isNextKey
                            ? 'text-white/85'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {keyDef.qwerty}
                      </span>
                      <span
                        className={`font-script-devanagari text-xs font-semibold ${
                          isPressed
                            ? 'text-[#050507]'
                            : isNextKey && isTargetShift
                            ? 'text-[#FDE68A] font-bold scale-110'
                            : isNextKey
                            ? 'text-white/75'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {keyDef.shift}
                      </span>
                    </div>
                    <div
                      className={`font-script-devanagari text-sm sm:text-base font-bold leading-none text-center ${
                        isNextKey && !isTargetShift ? 'text-white' : ''
                      }`}
                    >
                      {keyDef.normal}
                    </div>
                  </button>
                );
              })}

              {/* Row end spacers / modifiers */}
              {rowIndex === 0 && (
                <div className="w-16 h-12 rounded-lg border border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#14141B] text-[10px] font-medium text-slate-500 flex items-center justify-center shrink-0">
                  Bksp
                </div>
              )}
              {rowIndex === 2 && (
                <div className="w-16 h-12 rounded-lg border border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#14141B] text-[10px] font-medium text-slate-500 flex items-center justify-center shrink-0">
                  Enter
                </div>
              )}
              {rowIndex === 3 && (
                <div
                  className={`w-24 h-12 rounded-lg border text-xs font-semibold flex items-center justify-center shrink-0 transition-all duration-150 ${
                    shiftActive
                      ? 'bg-[#00D4A1] text-[#050507] border-[#00D4A1] shadow-sm'
                      : isTargetShift
                      ? 'bg-[#F99C00]/20 text-[#F99C00] border-[#F99C00] ring-2 ring-[#F99C00]/30'
                      : 'border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#14141B] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Shift
                </div>
              )}
            </div>
          ))}

          {/* Spacebar row */}
          <div className="flex justify-center pt-0.5">
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                onVirtualKeyPress?.(' ');
              }}
              className={`w-72 h-10 rounded-lg border text-xs font-semibold transition-all duration-150 cursor-pointer ${
                pressedCode === 'Space'
                  ? 'bg-[#00D4A1] text-[#050507] border-[#00D4A1]'
                  : target?.code === 'Space'
                  ? 'bg-[#3080FF] text-white border-[#3080FF] ring-2 ring-[#3080FF]/35'
                  : 'border-slate-200 dark:border-white/[0.09] bg-white dark:bg-[#181820] text-slate-500 dark:text-slate-400 hover:border-[#3080FF]/50'
              }`}
            >
              Space
            </button>
          </div>
        </div>
      </div>

      {/* Color Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#3080FF] inline-block" />
          Next Character Key
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#F99C00] inline-block" />
          Shift Required
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#00D4A1] inline-block" />
          Pressed Key
        </span>
      </div>
    </div>
  );
}
