'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Layers,
  Cpu,
  HardDrive,
  ShieldAlert,
  ShieldCheck,
  Radio,
  FileCode,
  Terminal,
  Activity,
  RotateCw,
  Square,
  Lock,
} from 'lucide-react';
import Navbar from '../../../components/layout/Navbar';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Table from '../../../components/ui/Table';
import TelemetryChart from '../../../components/observatory/TelemetryChart';
import LogStream from '../../../components/observatory/LogStream';
import { useObservatory } from '../../../context/ObservatoryContext';
import { formatBytes } from '../../../lib/utils';

export default function DetailsPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params?.id;
  const { apps, connections, terminateApp, restartApp } = useObservatory();

  // Find targeted entity in telemetry dataset
  const targetApp = useMemo(() => {
    return apps.find((a) => a.id === rawId) || apps[0];
  }, [apps, rawId]);

  const boundConnections = useMemo(() => {
    return connections.filter((c) => c.sourceApp === targetApp?.id);
  }, [connections, targetApp]);

  const isCritical = targetApp?.riskLevel === 'high' || targetApp?.riskLevel === 'critical';
  const isTerminated = targetApp?.status === 'terminated';

  const socketColumns = [
    { key: 'name', label: 'Remote Socket / Host' },
    { key: 'ip', label: 'Target IP', align: 'center' },
    { key: 'port', label: 'Port', align: 'center' },
    { key: 'protocol', label: 'Proto', align: 'center' },
    { key: 'dataIn', label: 'Data In', align: 'right' },
    { key: 'dataOut', label: 'Data Out', align: 'right' },
    {
      key: 'status',
      label: 'Socket State',
      align: 'center',
      render: (val) => (
        <Badge variant={val === 'active' ? 'optimal' : 'neutral'} size="sm">
          {val || 'ESTABLISHED'}
        </Badge>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f6] text-[#111111]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6">
        {/* Navigation Breadcrumb & Page Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#111111] pb-4">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="secondary" size="sm" className="gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Observatory
              </Button>
            </Link>
            <div className="h-4 w-[2px] bg-[#111111]" />
            <div className="font-mono text-xs font-bold text-[#666666]">
              DEEP-DIVE INSPECTION // <span className="text-[#111111]">{targetApp?.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => restartApp(targetApp?.id)}
            >
              <RotateCw className="w-3.5 h-3.5 text-[#ff4d00]" /> Restart Process
            </Button>

            <Button
              variant="danger"
              size="sm"
              disabled={isTerminated}
              onClick={() => terminateApp(targetApp?.id)}
            >
              <Square className="w-3.5 h-3.5" /> Terminate PID
            </Button>
          </div>
        </div>

        {/* Process Header Banner */}
        <Card className="shadow-[5px_5px_0px_#111111]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl border-2 border-[#111111] bg-[#ff4d00] text-white flex items-center justify-center shrink-0 shadow-[3px_3px_0px_#111111]">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wide text-[#111111]">
                    {targetApp?.name}
                  </h1>
                  <Badge variant={isCritical ? 'critical' : 'optimal'} size="sm">
                    {targetApp?.riskLevel?.toUpperCase() || 'OPTIMAL'}
                  </Badge>
                  <Badge variant={isTerminated ? 'critical' : 'dark'} size="sm">
                    {isTerminated ? 'TERMINATED' : 'RUNNING'}
                  </Badge>
                </div>
                <p className="text-xs font-mono text-[#666666] mt-1">
                  PID: <strong className="text-[#111111]">{targetApp?.pid}</strong> · Publisher: {targetApp?.publisher} · Tier L{targetApp?.layer}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 font-mono text-xs border-t-2 md:border-t-0 md:border-l-2 border-[#111111] pt-3 md:pt-0 md:pl-6">
              <div>
                <div className="text-[10px] text-[#666666] uppercase">CPU Load</div>
                <div className="text-base font-extrabold text-[#ff4d00]">
                  {isTerminated ? '0.0%' : `${targetApp?.cpu}%`}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#666666] uppercase">RAM Allocation</div>
                <div className="text-base font-extrabold text-[#111111]">
                  {formatBytes(targetApp?.ram)}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#666666] uppercase">Disk Footprint</div>
                <div className="text-base font-extrabold text-[#111111]">
                  {formatBytes(targetApp?.sizeMB)}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Binary & Threat Profile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Binary Integrity & System Attributes" icon={FileCode}>
            <div className="space-y-2.5 text-xs font-mono">
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Executable Path:</span>
                <span className="text-[#111111] truncate max-w-[280px] font-bold">
                  {targetApp?.path}
                </span>
              </div>
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Directory Tier:</span>
                <span className="text-[#111111] font-bold">{targetApp?.directoryTier}</span>
              </div>
              <div className="flex justify-between border-b border-[#e5e7eb] pb-1.5">
                <span className="text-[#666666]">Signature Status:</span>
                <span className={isCritical ? 'text-red-600 font-bold' : 'text-emerald-700 font-bold'}>
                  {isCritical ? '⚠ Unverified Script Host' : '✓ Valid Authenticode (Microsoft / Google)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Hardware Permissions:</span>
                <span className="text-[#ff4d00] font-bold">
                  {targetApp?.permissions?.length || 0} Interfaces Hooked
                </span>
              </div>
            </div>
          </Card>

          <Card title="Real-Time Telemetry Sampling" icon={Activity}>
            <TelemetryChart currentLoad={isTerminated ? 0 : targetApp?.cpu || 20} />
          </Card>
        </div>

        {/* Outbound Network Sockets Table */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm uppercase tracking-wide text-[#111111] flex items-center gap-2">
              <Radio className="w-4 h-4 text-[#ff4d00]" /> Bound Network Sockets &amp; Sinks
            </h3>
            <span className="font-mono text-xs text-[#666666]">
              {boundConnections.length} Active Sinks
            </span>
          </div>

          <Table
            columns={socketColumns}
            data={boundConnections}
            emptyMessage="No outbound network sockets bound to this PID."
          />
        </div>

        {/* Live Terminal Log Stream */}
        <LogStream
          logs={targetApp?.logs || []}
          title={`Raw Output Buffer [${targetApp?.path}]`}
        />
      </main>
    </div>
  );
}

