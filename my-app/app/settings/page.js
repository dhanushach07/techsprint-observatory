'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Settings,
  Sliders,
  Layers,
  Cpu,
  Activity,
  HardDrive,
  RefreshCw,
  Check,
  Shield,
  Eye,
  EyeOff,
} from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Dropdown from '../../components/ui/Dropdown';
import { useObservatory } from '../../context/ObservatoryContext';
import { layerConfig } from '../../data/mockData';

export default function SettingsPage() {
  const {
    system,
    visibleLayers,
    toggleLayer,
    isSimulating,
    toggleSimulation,
    viewMode,
    setViewMode,
  } = useObservatory();

  const [samplingRate, setSamplingRate] = useState('100ms');
  const [saveMessage, setSaveMessage] = useState('');

  const samplingOptions = ['50ms (Ultra High)', '100ms (Default)', '250ms (Balanced)', '1000ms (Power Saver)'];

  const handleSave = () => {
    setSaveMessage('Preferences synchronized with local daemon.');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f6] text-[#111111]">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6">
        {/* Settings Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#111111] pb-4">
          <div>
            <div className="text-xs font-mono font-bold text-[#ff4d00] uppercase tracking-widest">
              Observatory Configuration
            </div>
            <h1 className="text-2xl font-black uppercase tracking-wide text-[#111111] mt-0.5">
              Visualizer &amp; Telemetry Settings
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/dashboard">
              <Button variant="secondary" size="sm">
                Open Dashboard
              </Button>
            </Link>

            <Button variant="primary" size="sm" onClick={handleSave}>
              Save Config
            </Button>
          </div>
        </div>

        {saveMessage && (
          <div className="p-3 rounded-xl border-2 border-[#111111] bg-emerald-100 text-emerald-900 font-mono text-xs font-bold flex items-center gap-2 shadow-[2px_2px_0px_#111111]">
            <Check className="w-4 h-4 text-emerald-700" /> {saveMessage}
          </div>
        )}

        {/* Layer Visibility Toggles */}
        <Card title="Concentric Tier Visibility" icon={Layers}>
          <p className="text-xs text-[#525866] font-mono mb-4">
            Toggle visibility of architectural layers to isolate specific computing rings in the visualizer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {layerConfig.map((layer) => {
              const isVisible = visibleLayers.includes(layer.id);
              return (
                <div
                  key={layer.id}
                  onClick={() => toggleLayer(layer.id)}
                  className={`p-3.5 rounded-xl border-2 border-[#111111] flex items-center justify-between cursor-pointer transition-all select-none ${
                    isVisible
                      ? 'bg-white shadow-[3px_3px_0px_#111111]'
                      : 'bg-[#e4e7eb] opacity-60 shadow-none'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-xs text-[#111111] uppercase truncate">
                        {layer.name}
                      </span>
                    </div>
                    <div className="text-[10px] font-mono text-[#666666] truncate">
                      {layer.path}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isVisible ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold bg-[#111111] text-white px-2 py-0.5 rounded-full">
                        <Eye className="w-3 h-3 text-[#ff4d00]" /> ACTIVE
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
                        <EyeOff className="w-3 h-3" /> HIDDEN
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Simulation Cadence & Visual Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Simulation Engine & Sampling" icon={Activity}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-[#111111]">Heartbeat Orbit Simulation</div>
                  <div className="text-[11px] font-mono text-[#666666]">
                    Continuously pulses CPU loads and throughput
                  </div>
                </div>
                <Button
                  variant={isSimulating ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={toggleSimulation}
                >
                  {isSimulating ? 'ONLINE' : 'PAUSED'}
                </Button>
              </div>

              <Dropdown
                label="Sampling Refresh Cadence"
                options={samplingOptions}
                value={samplingRate}
                onChange={(e) => setSamplingRate(e.target.value)}
              />

              <div className="flex items-center justify-between pt-2 border-t border-[#e5e7eb]">
                <div>
                  <div className="font-bold text-xs text-[#111111]">Visualizer Initial View Mode</div>
                  <div className="text-[11px] font-mono text-[#666666]">
                    Active view: {viewMode === 'focused' ? 'Focused (..../youtube)' : 'Expanded Disk'}
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setViewMode(viewMode === 'focused' ? 'expanded' : 'focused')}
                >
                  Toggle Mode
                </Button>
              </div>
            </div>
          </Card>

          {/* Host Specifications Readout */}
          <Card title="Host Telemetry Hardware Target" icon={Cpu}>
            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Target Hostname:</span>
                <span className="font-bold text-[#111111]">{system?.hostname}</span>
              </div>
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Operating System:</span>
                <span className="font-bold text-[#111111]">{system?.os}</span>
              </div>
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Kernel Build:</span>
                <span className="font-bold text-[#ff4d00]">{system?.kernel}</span>
              </div>
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Processor:</span>
                <span className="font-bold text-[#111111] truncate max-w-[200px]">
                  {system?.cpuModel}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Memory Capacity:</span>
                <span className="font-bold text-[#111111]">{system?.totalRam} GB Physical RAM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Security Score:</span>
                <span className="font-bold text-emerald-700">
                  {system?.securityScore} / 100 [{system?.status}]
                </span>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}

