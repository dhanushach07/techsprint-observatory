'use client';

import { X, Maximize2, Cpu, HardDrive, ShieldAlert, Layers } from 'lucide-react';
import { useObservatory } from '../../context/ObservatoryContext';
import { formatBytes } from '../../lib/utils';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

/**
 * Node Float Card Component
 * Floating tactile HUD card anchored in the visualizer stage when a node is selected.
 */
export default function NodeFloatCard() {
  const { selectedNode, clearSelectedNode, setIsInspectorOpen } = useObservatory();

  if (!selectedNode) return null;

  const isCritical = selectedNode.riskLevel === 'high' || selectedNode.riskLevel === 'critical';

  return (
    <div className="absolute top-16 right-4 z-30 nothing-card p-4 max-w-xs w-72 space-y-3 bg-white shadow-[5px_5px_0px_#111111] animate-in fade-in slide-in-from-top-2 duration-150">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-2 rounded-xl border-2 border-[#111111] bg-[#ff4d00] text-white shrink-0 shadow-[2px_2px_0px_#111111]">
            <Layers className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="font-extrabold text-[#111111] text-xs truncate">
              {selectedNode.name || 'Target Node'}
            </h4>
            <div className="text-[10px] text-[#666666] font-mono">
              PID: {selectedNode.pid || 'KERN'} · Layer {selectedNode.layer || 2}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={clearSelectedNode}
          className="text-[#111111] hover:text-[#ff4d00] p-1 transition cursor-pointer"
          aria-label="Close float card"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Telemetry Stats Grid */}
      <div className="space-y-1.5 text-xs font-mono text-[#111111] bg-[#f4f4f6] p-2.5 rounded-xl border-2 border-[#111111]">
        <div className="flex justify-between items-center">
          <span className="text-[#666666]">Status:</span>
          <Badge
            variant={selectedNode.status === 'terminated' ? 'critical' : 'optimal'}
            size="sm"
          >
            {selectedNode.status?.toUpperCase() || 'RUNNING'}
          </Badge>
        </div>

        <div className="flex justify-between">
          <span className="text-[#666666] flex items-center gap-1">
            <Cpu className="w-3 h-3 text-[#ff4d00]" /> CPU Cost:
          </span>
          <span className="font-bold text-[#ff4d00]">{selectedNode.cpu || 0}%</span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#666666] flex items-center gap-1">
            <HardDrive className="w-3 h-3 text-[#111111]" /> Footprint:
          </span>
          <span className="font-bold text-[#111111]">
            {formatBytes(selectedNode.ram || selectedNode.sizeMB || 0)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#666666]">Risk Level:</span>
          <span className={`font-bold uppercase ${isCritical ? 'text-red-600' : 'text-emerald-700'}`}>
            {selectedNode.riskLevel || 'LOW'}
          </span>
        </div>
      </div>

      {/* Action Button to Expand Full Inspector */}
      <Button
        variant="dark"
        size="sm"
        onClick={() => setIsInspectorOpen(true)}
        className="w-full text-xs font-bold"
      >
        <Maximize2 className="w-3.5 h-3.5 mr-1" /> Expand Full Inspector
      </Button>
    </div>
  );
}

