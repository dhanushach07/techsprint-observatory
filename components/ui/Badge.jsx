'use client';

import { cn } from '../../lib/utils';

/**
 * Reusable Neo-Brutalist Status Badge Component
 * Monospace typography with crisp high-contrast border tags and optional pulse indicators.
 */
export default function Badge({
  children,
  variant = 'neutral', // 'critical' | 'high' | 'medium' | 'low' | 'optimal' | 'system' | 'dark' | 'neutral'
  size = 'md', // 'sm' | 'md'
  pulse = false,
  className = '',
  icon: Icon,
}) {
  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  const variantStyles = {
    critical: 'bg-red-500 text-white border-2 border-[#111111] shadow-[1px_1px_0px_#111111]',
    high: 'bg-[#ff4d00] text-white border-2 border-[#111111] shadow-[1px_1px_0px_#111111]',
    medium: 'bg-amber-400 text-[#111111] border-2 border-[#111111] shadow-[1px_1px_0px_#111111]',
    low: 'bg-emerald-400 text-[#111111] border-2 border-[#111111] shadow-[1px_1px_0px_#111111]',
    optimal: 'bg-emerald-500 text-white border-2 border-[#111111] shadow-[1px_1px_0px_#111111]',
    system: 'bg-blue-500 text-white border-2 border-[#111111] shadow-[1px_1px_0px_#111111]',
    dark: 'bg-[#111111] text-white border-2 border-[#111111]',
    neutral: 'bg-[#f4f4f6] text-[#111111] border-2 border-[#111111]',
  };

  const pulseColors = {
    critical: 'bg-white',
    high: 'bg-white',
    medium: 'bg-[#111111]',
    low: 'bg-[#111111]',
    optimal: 'bg-white',
    system: 'bg-white',
    dark: 'bg-[#ff4d00]',
    neutral: 'bg-[#ff4d00]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-mono font-bold uppercase rounded-full tracking-wider select-none shrink-0',
        sizeStyles[size],
        variantStyles[variant] || variantStyles.neutral,
        className
      )}
    >
      {pulse && (
        <span
          className={cn(
            'w-2 h-2 rounded-full animate-ping shrink-0',
            pulseColors[variant] || 'bg-[#ff4d00]'
          )}
        />
      )}
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}

