'use client';

import { Terminal } from 'lucide-react';
import { useObservatory } from '../../context/ObservatoryContext';

/**
 * Reusable Left Sidebar Layout Component
 * Houses System Pulse metrics, real-time search filtering, and active process tree lists.
 */
export default function Sidebar({ children, className = '' }) {
  const { isSimulating } = useObservatory();

  return (
    <aside
      className={`w-full md:w-[340px] lg:w-[360px] xl:w-[380px] bg-white border-r-2 border-[#111111] p-4 md:p-5 flex flex-col justify-between shrink-0 z-20 overflow-hidden ${className}`}
    >
      {/* Scrollable Main Sidebar Content */}
      <div className="space-y-5 overflow-y-auto pr-1 flex-1">
        {children}
      </div>

      {/* Industrial Footer Status Bar */}
      <div className="pt-3.5 mt-3 border-t-2 border-[#111111] flex items-center justify-between text-xs text-[#111111] font-mono font-bold select-none shrink-0">
        <span className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-[#ff4d00]" />
          <span>ENGINE:</span>
          <strong className={isSimulating ? 'text-[#ff4d00]' : 'text-gray-500'}>
            {isSimulating ? 'ONLINE' : 'STANDBY'}
          </strong>
        </span>
        <span className="text-[#666666]">PID: 4891</span>
      </div>
    </aside>
  );
}

