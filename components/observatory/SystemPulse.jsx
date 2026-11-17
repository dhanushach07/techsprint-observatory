'use client';

import { useState, useEffect } from 'react';
import { Cpu, HardDrive, Zap, Activity } from 'lucide-react';
import { useObservatory } from '../../context/ObservatoryContext';

/**
 * System Pulse Component
 * Live hardware metrics: CPU load meter, RAM allocation bar, queue throughput velocity.
 */
export default function SystemPulse() {
  const { system, isSimulating } = useObservatory();

  // Simulated dynamic telemetry jitter for live demonstration
  const [liveCpu, setLiveCpu] = useState(system?.cpuUsage || 28);
  const [liveQueue, setLiveQueue] = useState(system?.queueVelocity || 184);

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setLiveCpu((prev) => {
        const delta = (Math.random() - 0.48) * 3;
        const next = Math.max(14, Math.min(88, prev + delta));
        return +next.toFixed(1);
      });

      setLiveQueue((prev) => {
        const delta = Math.floor((Math.random() - 0.48) * 8);
        return Math.max(120, Math.min(290, prev + delta));
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [isSimulating]);

  const usedRam = system?.usedRam || 8.4;
  const totalRam = system?.totalRam || 16.0;
  const ramPercent = Math.round((usedRam / totalRam) * 100);

  return (
    <div className="space-y-2 select-none">
      <div className="text-xs font-black text-[#111111] uppercase tracking-wider flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-[#ff4d00]" />
          <span>System Pulse</span>
        </span>
        <span className="text-[#ff4d00] font-mono text-[10px] font-bold">
          {isSimulating ? 'LIVE 100ms' : 'PAUSED'}
        </span>
      </div>

      <div className="nothing-card p-4 space-y-3.5 bg-white">
        {/* CPU Load Gauge */}
        <div>
          <div className="flex justify-between text-xs mb-1 font-mono font-bold">
            <span className="text-[#111111] flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#ff4d00]" /> CPU Load
            </span>
            <span className="text-[#ff4d00]">{liveCpu}%</span>
          </div>
          <div className="w-full bg-[#f4f4f6] h-3 rounded-full border-2 border-[#111111] overflow-hidden p-0.5">
            <div
              className="bg-[#ff4d00] h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${liveCpu}%` }}
            />
          </div>
        </div>

        {/* RAM Footprint */}
        <div>
          <div className="flex justify-between text-xs mb-1 font-mono font-bold">
            <span className="text-[#111111] flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-[#111111]" /> RAM Footprint
            </span>
            <span className="text-[#111111]">{usedRam} / {totalRam} GB</span>
          </div>
          <div className="w-full bg-[#f4f4f6] h-3 rounded-full border-2 border-[#111111] overflow-hidden p-0.5">
            <div
              className="bg-[#111111] h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${ramPercent}%` }}
            />
          </div>
        </div>

        {/* Throughput Velocity & Security Score */}
        <div className="pt-2 flex justify-between items-center text-xs border-t-2 border-[#111111] font-mono font-bold">
          <span className="flex items-center gap-1 text-[#666666]">
            <Zap className="w-3.5 h-3.5 text-[#ff4d00]" /> Ops Velocity:
          </span>
          <span className="bg-[#ff4d00] text-white px-2 py-0.5 rounded-full text-[10px] tracking-wider">
            {liveQueue} ops/sec
          </span>
        </div>
      </div>
    </div>
  );
}

