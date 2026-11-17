'use client';

import { cn } from '../../lib/utils';

/**
 * Reusable Neo-Brutalist Button Component
 * Supports multiple tactile variants and sizes with active press offset.
 */
export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'dark' | 'outline' | 'danger' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg' | 'icon'
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  icon: Icon,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-bold transition-all select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';

  const sizeStyles = {
    sm: 'px-3 py-1 text-xs gap-1.5 rounded-full',
    md: 'px-4 py-2 text-xs gap-2 rounded-full',
    lg: 'px-6 py-2.5 text-sm gap-2.5 rounded-full',
    icon: 'p-2 text-xs rounded-full',
  };

  const variantStyles = {
    primary:
      'bg-[#ff4d00] text-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#e04400] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
    secondary:
      'bg-white text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#f4f4f6] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
    dark:
      'bg-[#111111] text-white border-2 border-[#111111] shadow-[2px_2px_0px_#ff4d00] hover:bg-[#222222] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
    outline:
      'bg-transparent text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-white active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
    danger:
      'bg-red-600 text-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-red-700 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
    ghost:
      'bg-transparent text-[#111111] border border-transparent hover:border-[#111111] hover:bg-white active:bg-gray-100',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {Icon && <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />}
      {children}
    </button>
  );
}

