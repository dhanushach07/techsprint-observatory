'use client';

import { useState } from 'react';
import {
  X,
  RotateCw,
  Square,
  Play,
  Pause,
  Layers,
  Activity,
  Cpu,
  HardDrive,
  Radio,
  FileCode,
  ShieldAlert,
} from 'lucide-react';
import { useObservatory } from '../../context/ObservatoryContext';
import { formatBytes } from '../../lib/utils';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import TelemetryChart from './TelemetryChart';
import LogStream from './LogStream';

/**
 * Inspector Panel Component
 * Sliding drawer providing deep-dive telemetry diagnostics, terminal logs, and live process controls.
 */
export default function InspectorPanel() {
  const {
    selectedNode,
    isInspectorOpen,
    setIsInspectorOpen,
    terminateApp,
    restartApp,
    updateAppRisk,
  } = useObservatory();

  const [isPaused, setIsPaused] = useState(false);

  if (!isInspectorOpen || !selectedNode) return null;

  const isTerminated = selectedNode.status === 'terminated';
  const isCritical = selectedNode.riskLevel === 'high' || selectedNode.riskLevel === 'critical';

  const handleTogglePause = () => {
    setIsPaused((prev) => !prev);
  };

  const handleTerminate = () => {
    if (selectedNode.id) {
      terminateApp(selectedNode.id);
    }
  };

  const handleRestart = () => {
    if (selectedNode.id) {
      restartApp(selectedNode.id);
      setIsPaused(false);
    }
  };

  const handleToggleRisk = () => {
    const nextRisk = selectedNode.riskLevel === 'high' ? 'low' : 'high';
    updateAppRisk(selectedNode.id, nextRisk);
  };

  return (
    <aside className="w-full md:w-[420px] lg:w-[460px] xl:w-[500px] bg-white border-l-2 border-[#111111] flex flex-col justify-between shrink-0 z-30 shadow-[-3px_0px_0px_#111111] animate-in slide-in-from-right duration-200 overflow-hidden">
      {/* Inspector Header */}
      <div className="h-16 bg-white border-b-2 border-[#111111] px-4 sm:px-6 flex items-center justify-between shrink-0 shadow-[0_2px_0_#111111] select-none">
        <div className="flex items-center space-x-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#ff4d00] text-white border-2 border-[#111111] shadow-[2px_2px_0_#111111] flex items-center justify-center shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-[#111111] text-xs sm:text-sm truncate uppercase tracking-wide">
              {selectedNode.name || 'Inspected Node'}
            </div>
            <div className="text-[10px] font-mono text-[#666666] truncate">
              PID: {selectedNode.pid || 'SYS'} · Status: {isTerminated ? 'TERMINATED' : isPaused ? 'PAUSED' : 'RUNNING'}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-1.5 shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleTogglePause}
            disabled={isTerminated}
            title={isPaused ? 'Resume process' : 'Pause process'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-600" /> : <Pause className="w-3.5 h-3.5" />}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleRestart}
            title="Restart process"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#ff4d00]" />
          </Button>

          <Button
            variant="danger"
            size="sm"
            onClick={handleTerminate}
            disabled={isTerminated}
            title="Terminate process"
          >
            <Square className="w-3.5 h-3.5" />
          </Button>

          <div className="h-5 w-[2px] bg-[#111111] mx-1" />

          <button
            type="button"
            onClick={() => setIsInspectorOpen(false)}
            className="p-1.5 rounded-full border-2 border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white transition cursor-pointer"
            aria-label="Close inspector panel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Inspector Body Grid */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#f4f4f6] dot-grid">
        {/* Real-time Telemetry Load Chart */}
        <div className="nothing-card p-4 space-y-2 bg-white">
          <TelemetryChart currentLoad={isTerminated ? 0 : isPaused ? 1.2 : selectedNode.cpu || 24} />
        </div>

        {/* Terminal Log Console */}
        <LogStream
          logs={selectedNode.logs || []}
          title={`Process Output Stream [PID: ${selectedNode.pid || 7000}]`}
        />

        {/* Task Parameters Card */}
        <div className="nothing-card p-4 space-y-3 bg-white">
          <div className="text-xs font-black text-[#111111] uppercase tracking-wider flex items-center justify-between">
            <span>Process Attributes</span>
            <button
              type="button"
              onClick={handleToggleRisk}
              className="text-[10px] font-mono text-[#ff4d00] underline font-bold hover:text-[#111111] cursor-pointer"
            >
              Toggle Risk Level
            </button>
          </div>

          <div className="space-y-2 text-xs font-mono font-bold">
            <div className="flex justify-between items-center">
              <span className="text-[#666666]">Threat Surface:</span>
              <Badge variant={isCritical ? 'critical' : 'optimal'} size="sm">
                {selectedNode.riskLevel?.toUpperCase() || 'OPTIMAL'}
              </Badge>
            </div>

            <div className="flex justify-between">
              <span className="text-[#666666]">Directory Tier:</span>
              <span className="text-[#111111] truncate max-w-[220px]">
                {selectedNode.directoryTier || 'System Root'}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#666666]">Binary Path:</span>
              <span className="text-[#111111] truncate max-w-[220px]">
                {selectedNode.path || 'C:\\Windows\\System32'}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#666666]">Memory Allocation:</span>
              <span className="text-[#ff4d00]">
                {formatBytes(selectedNode.ram || selectedNode.sizeMB || 320)}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#666666]">Active Sockets:</span>
              <span className="text-[#111111]">
                {selectedNode.connections?.length || 1} Outbound Sinks
              </span>
            </div>
          </div>
        </div>

        {/* Command Arguments / Payload Card */}
        {selectedNode.payload && (
          <div className="nothing-card p-4 space-y-2 bg-white">
            <div className="text-xs font-black text-[#111111] uppercase tracking-wider flex items-center gap-1.5">
              <FileCode className="w-3.5 h-3.5 text-[#ff4d00]" />
              <span>Input Arguments &amp; Flags</span>
            </div>
            <div className="bg-[#f4f4f6] p-3 rounded-xl border-2 border-[#111111] font-mono text-[11px] text-[#111111] overflow-x-auto">
              <pre>{selectedNode.payload}</pre>
            </div>
          </div>
        )}

        {/* Diagnostics Card */}
        <div className="nothing-card p-4 space-y-2 bg-white">
          <div className="text-xs font-black text-[#111111] uppercase tracking-wider">
            Diagnostics Trace
          </div>
          <div className="bg-[#f4f4f6] p-3 rounded-xl border-2 border-[#111111] font-mono text-[11px] text-[#111111] leading-relaxed">
            {isTerminated
              ? 'Process is halted. All thread locks released and memory freed.'
              : isCritical
              ? 'ALERT: Unsigned binary reflection invocation detected. Inspect outbound network sink.'
              : 'All worker threads running normally. Zero unhandled kernel traps detected.'}
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="h-9 bg-white border-t-2 border-[#111111] px-5 flex items-center justify-between text-[11px] font-mono font-bold text-[#111111] shrink-0 shadow-[0_-2px_0_#111111] select-none">
        <span>Memory Peak: {formatBytes(selectedNode.ram ? selectedNode.ram * 1.2 : 512)}</span>
        <span className="text-[#ff4d00]">Thread Lock: Unlocked</span>
      </div>
    </aside>
  );
}

