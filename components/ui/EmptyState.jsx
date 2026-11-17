'use client';

import { SearchX } from 'lucide-react';
import { cn } from '../../lib/utils';
import Button from './Button';

/**
 * Reusable Neo-Brutalist Empty State Component
 */
export default function EmptyState({
  title = 'No Nodes Discovered',
  description = 'No active processes or telemetry sockets matched your current filter query.',
  icon: Icon = SearchX,
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={cn(
        'w-full py-12 px-6 flex flex-col items-center justify-center text-center bg-white dot-grid border-2 border-[#111111] rounded-2xl shadow-[4px_4px_0px_#111111]',
        className
      )}
    >
      <div className="w-14 h-14 rounded-2xl border-2 border-[#111111] bg-[#f4f4f6] text-[#111111] flex items-center justify-center mb-4 shadow-[3px_3px_0px_#111111]">
        <Icon className="w-7 h-7 text-[#ff4d00]" />
      </div>

      <div className="space-y-1.5 max-w-sm mb-5">
        <h4 className="font-extrabold text-sm text-[#111111] uppercase tracking-wider">
          {title}
        </h4>
        <p className="text-xs font-mono text-[#666666] leading-relaxed">
          {description}
        </p>
      </div>

      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

