'use client';

import { cn } from '../../lib/utils';

/**
 * Reusable Neo-Brutalist Card Component
 * Supports customizable header, status badge, action triggers, and dot-grid styling.
 */
export default function Card({
  children,
  title,
  subtitle,
  badge,
  headerAction,
  icon: Icon,
  variant = 'default', // 'default' | 'elevated' | 'dotgrid' | 'tinted'
  className = '',
  onClick,
  ...props
}) {
  const variantStyles = {
    default: 'bg-white border-2 border-[#111111] rounded-2xl shadow-[4px_4px_0px_#111111]',
    elevated: 'bg-white border-2 border-[#111111] rounded-2xl shadow-[6px_6px_0px_#111111]',
    dotgrid: 'bg-white dot-grid border-2 border-[#111111] rounded-2xl shadow-[4px_4px_0px_#111111]',
    tinted: 'bg-[#fff5f0] border-2 border-[#ff4d00] rounded-2xl shadow-[4px_4px_0px_#111111]',
  };

  const isClickable = Boolean(onClick);

  return (
    <div
      onClick={onClick}
      className={cn(
        variantStyles[variant],
        'p-5 transition-all',
        isClickable && 'cursor-pointer hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#ff4d00] active:translate-x-[2px] active:translate-y-[2px]',
        className
      )}
      {...props}
    >
      {(title || subtitle || badge || headerAction || Icon) && (
        <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b-2 border-[#111111]">
          <div className="flex items-center gap-2.5">
            {Icon && (
              <div className="w-8 h-8 rounded-lg border-2 border-[#111111] bg-[#ff4d00] text-white flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#111111]">
                <Icon className="w-4 h-4" />
              </div>
            )}
            <div>
              {title && (
                <h3 className="font-extrabold text-[#111111] text-sm tracking-wide uppercase">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-xs text-[#666666] font-mono mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {badge && <div>{badge}</div>}
            {headerAction && <div>{headerAction}</div>}
          </div>
        </div>
      )}

      {children}
    </div>
  );
}

