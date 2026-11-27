'use client';

import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Reusable Neo-Brutalist Select / Dropdown Component
 */
export default function Dropdown({
  label,
  options = [], // Array of { value, label } or strings
  value,
  onChange,
  error,
  helperText,
  disabled = false,
  required = false,
  className = '',
  id,
  ...props
}) {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-mono font-bold text-[#111111] uppercase tracking-wider"
        >
          {label} {required && <span className="text-[#ff4d00]">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        <select
          id={selectId}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={cn(
            'w-full bg-[#f4f4f6] text-[#111111] text-xs font-mono font-bold py-2.5 pl-3.5 pr-10 rounded-xl border-2 border-[#111111] shadow-[2px_2px_0px_#111111] appearance-none cursor-pointer transition-all',
            'focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#ff4d00]',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-red-600 shadow-[2px_2px_0px_#dc2626]',
            className
          )}
          {...props}
        >
          {options.map((opt) => {
            const val = typeof opt === 'object' ? opt.value : opt;
            const lbl = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={val} value={val} className="bg-white text-[#111111]">
                {lbl}
              </option>
            );
          })}
        </select>

        <div className="absolute right-3.5 pointer-events-none text-[#111111]">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

      {error ? (
        <p className="text-[11px] font-mono font-bold text-red-600 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      ) : helperText ? (
        <p className="text-[11px] font-mono text-[#666666]">{helperText}</p>
      ) : null}
    </div>
  );
}

