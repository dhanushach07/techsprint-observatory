'use client';

import { cn } from '../../lib/utils';

/**
 * Reusable Neo-Brutalist Input Component
 * Monospace typography, optional left/right icon slots, label, and validation states.
 */
export default function Input({
  label,
  helperText,
  error,
  icon: Icon,
  rightElement,
  mono = false,
  className = '',
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  required = false,
  ...props
}) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-mono font-bold text-[#111111] uppercase tracking-wider"
        >
          {label} {required && <span className="text-[#ff4d00]">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 text-[#111111] pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}

        <input
          id={inputId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={cn(
            'w-full bg-[#f4f4f6] text-[#111111] text-xs font-medium py-2.5 px-3.5 rounded-xl border-2 border-[#111111] shadow-[2px_2px_0px_#111111] transition-all',
            'focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#ff4d00]',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            Icon && 'pl-10',
            rightElement && 'pr-10',
            mono && 'font-mono text-xs',
            error && 'border-red-600 shadow-[2px_2px_0px_#dc2626] focus:shadow-[3px_3px_0px_#dc2626]',
            className
          )}
          {...props}
        />

        {rightElement && (
          <div className="absolute right-3 text-[#111111]">
            {rightElement}
          </div>
        )}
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

