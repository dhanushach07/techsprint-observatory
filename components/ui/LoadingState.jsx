'use client';

import { Activity } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Reusable Neo-Brutalist Loading / Synchronizing State Component
 */
export default function LoadingState({
  message = 'CONNECTING TELEMETRY STREAM...',
  subtext = 'Polling system sockets & kernel telemetry diffs...',
  className = '',
  inline = false,
}) {
  if (inline) {
    return (
      <div className={cn('inline-flex items-center gap-2 font-mono text-xs text-[#111111]', className)}>
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d00] animate-ping" />
        <span className="font-bold">{message}</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'w-full py-12 px-6 flex flex-col items-center justify-center text-center bg-white border-2 border-[#111111] rounded-2xl shadow-[4px_4px_0px_#111111]',
        className
      )}
    >
      <div className="relative w-14 h-14 rounded-2xl border-2 border-[#111111] bg-[#ff4d00] text-white flex items-center justify-center mb-4 shadow-[3px_3px_0px_#111111] animate-bounce">
        <Activity className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#111111] border-2 border-white animate-ping" />
      </div>

      <div className="space-y-1">
        <h4 className="font-mono font-black text-sm tracking-widest text-[#111111] uppercase">
          {message}
        </h4>
        {subtext && (
          <p className="text-xs font-mono text-[#666666] max-w-sm">
            {subtext}
          </p>
        )}
      </div>

      <div className="mt-5 w-48 bg-[#f4f4f6] h-2.5 rounded-full border-2 border-[#111111] overflow-hidden p-0.5">
        <div className="bg-[#ff4d00] h-full rounded-full animate-pulse w-3/4" />
      </div>
    </div>
  );
}

