'use client';

import { Terminal } from 'lucide-react';

/**
 * Terminal Log Stream Component
 * Monospace industrial stream terminal for live process logs and syscall events.
 */
export default function LogStream({ logs = [], title = 'Output Stream' }) {
  const defaultLogs = [
    '[14:02:10] INFO Worker thread initialized (GPU acceleration active)',
    '[14:05:22] NET TLS Handshake completed with edge proxy',
    '[14:08:44] EXEC Ring buffer synced. Zero unhandled kernel traps',
  ];

  const displayLogs = logs.length > 0 ? logs : defaultLogs;

  const getLogStyle = (line) => {
    if (line.includes('ALERT') || line.includes('ERROR') || line.includes('SIGTERM')) {
      return 'text-red-600 font-bold';
    }
    if (line.includes('WARN')) {
      return 'text-amber-600 font-semibold';
    }
    if (line.includes('EXEC') || line.includes('STREAM')) {
      return 'text-[#ff4d00] font-semibold';
    }
    return 'text-[#111111]';
  };

  return (
    <div className="w-full nothing-card flex flex-col h-60 overflow-hidden bg-white shadow-[3px_3px_0px_#111111]">
      {/* Terminal Title Bar */}
      <div className="bg-[#111111] px-4 py-2 text-white border-b-2 border-[#111111] flex justify-between items-center text-xs font-mono font-bold select-none shrink-0">
        <span className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-[#ff4d00]" /> {title}
        </span>
        <span className="text-[10px] text-[#aaaaaa]">Auto-scroll: ON</span>
      </div>

      {/* Log Feed Body */}
      <div className="flex-1 p-3.5 overflow-y-auto font-mono text-[11px] space-y-1.5 bg-white select-text">
        {displayLogs.map((log, idx) => (
          <div key={idx} className={`leading-relaxed ${getLogStyle(log)}`}>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}

