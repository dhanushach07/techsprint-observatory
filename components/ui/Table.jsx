'use client';

import { cn } from '../../lib/utils';

/**
 * Reusable Neo-Brutalist Structured Table Component
 * Monospace column alignments, hoverable rows, and customizable cell renderers.
 */
export default function Table({
  columns = [], // Array of { key, label, render, align, className }
  data = [],
  onRowClick,
  emptyMessage = 'No telemetry records discovered.',
  className = '',
}) {
  return (
    <div className={cn('w-full overflow-x-auto border-2 border-[#111111] rounded-xl shadow-[3px_3px_0px_#111111] bg-white', className)}>
      <table className="w-full text-left border-collapse">
        {/* Table Head */}
        <thead>
          <tr className="bg-[#111111] text-white text-[11px] font-mono font-bold uppercase tracking-wider border-b-2 border-[#111111]">
            {columns.map((col) => (
              <th
                key={col.key || col.label}
                className={cn(
                  'py-2.5 px-4',
                  col.align === 'right' && 'text-right',
                  col.align === 'center' && 'text-center',
                  col.className
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y-2 divide-[#111111] text-xs">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="py-8 text-center text-[#666666] font-mono italic"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={row.id || idx}
                onClick={() => onRowClick?.(row)}
                className={cn(
                  'transition-colors',
                  onRowClick
                    ? 'cursor-pointer hover:bg-[#fff5f0] hover:text-[#ff4d00]'
                    : 'hover:bg-[#f4f4f6]',
                  idx % 2 === 1 ? 'bg-[#fafafa]' : 'bg-white'
                )}
              >
                {columns.map((col) => {
                  const cellValue = row[col.key];
                  return (
                    <td
                      key={col.key || col.label}
                      className={cn(
                        'py-2.5 px-4 text-[#111111]',
                        col.align === 'right' && 'text-right font-mono',
                        col.align === 'center' && 'text-center',
                        col.className
                      )}
                    >
                      {col.render ? col.render(cellValue, row) : cellValue}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

