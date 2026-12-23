import React from 'react';

interface MatrixTableProps {
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  processNames: string[];
  resourceNames: string[];
  matrix: number[][];
  editable?: boolean;
  fieldPrefix?: string;
  draftValues?: Record<string, string>;
  fieldErrors?: Record<string, string>;
  highlightedRow?: number | null;
  highlightTone?: 'blue' | 'emerald' | 'rose' | 'amber';
  diffMatrix?: number[][] | null;
  onCellChange?: (row: number, col: number, rawValue: string) => void;
  onProcessRename?: (row: number, newName: string) => void;
}

export const MatrixTable: React.FC<MatrixTableProps> = ({
  title,
  subtitle,
  badge,
  processNames,
  resourceNames,
  matrix,
  editable = false,
  fieldPrefix = 'cell',
  draftValues,
  fieldErrors,
  highlightedRow = null,
  highlightTone = 'blue',
  diffMatrix = null,
  onCellChange,
  onProcessRename,
}) => {
  const rowHighlightClass =
    highlightTone === 'emerald'
      ? 'bg-[#4ECDC4]/20'
      : highlightTone === 'rose'
        ? 'bg-[#FF6B6B]/15'
        : highlightTone === 'amber'
          ? 'bg-[#FFE66D]/30'
          : 'bg-[#87CEEB]/25';

  return (
    <div className="rounded-3xl bg-white shadow-[0_10px_30px_rgba(31,41,55,0.08),inset_0_-4px_0_rgba(31,41,55,0.06)] overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 bg-white flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold tracking-tight text-[#1F2937]">{title}</h3>
          {subtitle && (
            <p className="text-xs text-[#4B5563] mt-0.5">{subtitle}</p>
          )}
        </div>
        {badge}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-[#E8F4F8]/80">
              <th className="px-4 py-2.5 text-left text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#4B5563] sticky left-0 bg-[#E8F4F8] z-10 min-w-[88px]">
                Process
              </th>
              {resourceNames.map((resName, j) => (
                <th
                  key={`col-${j}`}
                  className="px-2.5 py-2.5 text-center text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#1F2937] min-w-[72px]"
                >
                  {resName}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {processNames.map((procName, i) => {
              const isRowHighlighted = highlightedRow === i;
              const procError = fieldErrors?.[`processNames-${i}`];
              return (
                <tr
                  key={`row-${i}`}
                  className={`transition-colors ${
                    isRowHighlighted ? rowHighlightClass : 'hover:bg-[#FFF5F5]/70'
                  }`}
                >
                  <td className="px-4 py-2.5 font-mono font-bold text-[#1F2937] sticky left-0 bg-inherit z-10">
                    {onProcessRename ? (
                      <div>
                        <input
                          type="text"
                          value={procName}
                          aria-label={`Process ${i + 1} name`}
                          onChange={(e) => onProcessRename(i, e.target.value)}
                          className={`tactile-input w-20 px-2.5 py-1.5 text-xs font-mono font-semibold ${
                            procError
                              ? '!border-[#C81E1E] !bg-[#FFF5F5] focus:!ring-[#C81E1E]'
                              : ''
                          }`}
                        />
                        {procError && (
                          <p className="text-[10px] font-medium text-[#C81E1E] mt-1 leading-tight">
                            {procError}
                          </p>
                        )}
                      </div>
                    ) : (
                      <span>{procName}</span>
                    )}
                  </td>
                  {resourceNames.map((resName, j) => {
                    const key = `${fieldPrefix}-${i}-${j}`;
                    const err = fieldErrors?.[key];
                    const numericValue = matrix[i]?.[j] ?? 0;
                    const displayValue =
                      draftValues && key in draftValues
                        ? draftValues[key]
                        : String(numericValue);
                    const diffVal = diffMatrix?.[i]?.[j];
                    const changed =
                      diffVal !== undefined && diffVal !== numericValue;

                    return (
                      <td key={key} className="px-2 py-2 text-center align-top">
                        {editable ? (
                          <div>
                            <input
                              type="number"
                              min={0}
                              step={1}
                              inputMode="numeric"
                              aria-label={`${title} ${procName} Resource ${resName}`}
                              value={displayValue}
                              onChange={(e) => onCellChange?.(i, j, e.target.value)}
                              className={`tactile-input w-16 px-2 py-1.5 text-center font-mono text-sm font-semibold ${
                                err
                                  ? '!border-[#C81E1E] !bg-[#FFF5F5]'
                                  : ''
                              }`}
                            />
                            {err && (
                              <p
                                className="text-[10px] font-medium text-[#C81E1E] mt-1 max-w-[96px] mx-auto leading-tight text-left"
                                role="alert"
                              >
                                {err}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span
                            className={`inline-flex items-center justify-center min-w-[2.5rem] px-2.5 py-1 rounded-xl font-mono text-sm tabular-nums ${
                              changed
                                ? 'bg-[#FFE66D]/75 text-[#1F2937] font-bold shadow-[inset_0_-2px_0_rgba(31,41,55,0.1)]'
                                : 'text-[#1F2937] font-medium'
                            }`}
                          >
                            {numericValue}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
