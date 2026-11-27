'use client';

import Link from 'next/link';
import {
  Activity,
  Shield,
  Layers,
  Terminal,
  Radio,
  ArrowRight,
  Database,
  Cpu,
  FolderTree,
  Lock,
  ExternalLink,
  Zap,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function LandingPage() {
  const tiers = [
    {
      ring: 'CORE',
      name: 'Tier 01: Windows Kernel Core',
      path: 'C:\\Windows\\System32',
      desc: 'Executive binaries, kernel drivers, system interrupt routines, and real-time Defender scanner.',
      color: 'border-[#111111]',
      badge: 'KERNEL LEVEL 0',
    },
    {
      ring: 'RING 01',
      name: 'Tier 02: System Program Files',
      path: 'C:\\Program Files',
      desc: 'System-wide application binaries, Google Chrome runtime engine, containerized Microsoft suites.',
      color: 'border-[#525866]',
      badge: 'SYSTEM DRIVE',
    },
    {
      ring: 'RING 02',
      name: 'Tier 03: User Space Runtime',
      path: 'C:\\Users\\User\\AppData',
      desc: 'Desktop apps, VS Code extensions, Discord sockets, and YouTube PWA streaming runtimes.',
      color: 'border-[#ff4d00]',
      badge: '..../YOUTUBE',
    },
    {
      ring: 'RING 03',
      name: 'Tier 04: Outer User Storage',
      path: 'C:\\Users\\User\\Downloads',
      desc: 'Inbound installer downloads, untrusted scripts, telemetry vaults, and network socket sinks.',
      color: 'border-blue-500',
      badge: '...../DOWNLOADS',
    },
  ];

  const inspirations = [
    {
      name: 'Middleware',
      source: 'Product Hunt',
      role: 'Full-stack cloud & infrastructure observability consolidating distributed traces into a single visual timeline.',
    },
    {
      name: 'OpenObserve',
      source: 'Product Hunt',
      role: 'Lightweight, low-footprint telemetry engine streaming logs and metrics with zero system overhead.',
    },
    {
      name: 'Dash0 & OTelBin',
      source: 'Product Hunt',
      role: 'Resource-centric monitoring that visually maps collector configurations and live interacting nodes.',
    },
    {
      name: 'Proxyman',
      source: 'Product Hunt',
      role: 'Native network proxy debugging and application-to-network socket visualization.',
    },
    {
      name: 'BugBase',
      source: 'Antler India / Cyber',
      role: 'Continuous vulnerability assessment mapping external threat surfaces and asset exploit paths.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4f6] text-[#111111] antialiased">
      <Navbar />

      {/* Hero Section with Dot Grid Canvas */}
      <section className="relative dot-grid border-b-2 border-[#111111] py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 border-[#111111] bg-white shadow-[2px_2px_0px_#111111]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff4d00] animate-ping" />
            <span className="text-xs font-mono font-bold tracking-wider text-[#111111] uppercase">
              Tech Week Sprint // Graded Milestone
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#111111] uppercase leading-none">
            Spatial Telemetry <span className="text-[#ff4d00]">Twin</span>
            <br />
            For Endpoint Security
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#525866] leading-relaxed font-medium">
            Traditional task managers display tabular, disconnected views of system activity.
            <strong className="text-[#111111]"> Observatory</strong> decomposes your computing environment
            into a tactile, radial concentric disk — correlating filesystem hierarchy, process runtimes,
            and network socket sinks in real time.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link href="/dashboard">
              <Button variant="primary" size="lg" className="text-xs md:text-sm">
                Launch Observatory OS <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>

            <Link href="/login">
              <Button variant="secondary" size="lg" className="text-xs md:text-sm">
                Analyst Sign In
              </Button>
            </Link>
          </div>

          {/* Quick Telemetry Strip */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-mono font-bold text-[#525866]">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-[#ff4d00]" /> 8 ACTIVE PROCESSES
            </span>
            <span className="text-[#111111]">/</span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#ff4d00]" /> 4 CONCENTRIC TIERS
            </span>
            <span className="text-[#111111]">/</span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#ff4d00]" /> 88/100 SECURITY SCORE
            </span>
          </div>
        </div>
      </section>

      {/* Architectural Concentric Tiers Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-[#111111] pb-4">
          <div>
            <div className="text-xs font-mono font-bold text-[#ff4d00] uppercase tracking-widest">
              Radial Disk Hierarchy
            </div>
            <h2 className="text-2xl font-extrabold uppercase text-[#111111] tracking-wide mt-1">
              4-Tier Computing Decomposition
            </h2>
          </div>
          <Badge variant="dark" size="md">
            FIG 01.3 · RADIAL DISK
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {tiers.map((tier) => (
            <Card
              key={tier.ring}
              className="flex flex-col justify-between hover:translate-x-1 hover:translate-y-1 transition-transform"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-black bg-[#111111] text-white px-2 py-0.5 rounded">
                    {tier.ring}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-[#ff4d00]">
                    {tier.badge}
                  </span>
                </div>

                <h3 className="font-extrabold text-sm text-[#111111] uppercase tracking-wide">
                  {tier.name}
                </h3>

                <p className="text-xs text-[#525866] leading-relaxed">
                  {tier.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t-2 border-[#111111] text-[10px] font-mono font-bold text-[#666666] truncate">
                {tier.path}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Feature Capabilities Grid */}
      <section className="bg-white border-y-2 border-[#111111] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold text-[#ff4d00] uppercase tracking-widest">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#111111] tracking-tight">
              Built for Fast Incident Triage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Proportional Memory Disk" icon={Layers}>
              <p className="text-xs text-[#525866] leading-relaxed">
                Arc sectors on the radial visualizer scale dynamically with disk and memory utilization.
                Inspect high-footprint processes like Chrome rendering clusters at a glance.
              </p>
            </Card>

            <Card title="Live Process Mutation" icon={Zap}>
              <p className="text-xs text-[#525866] leading-relaxed">
                Interactive analyst controls simulate live telemetry adjustments. Trigger
                <code className="text-[#ff4d00] font-mono font-bold"> SIGTERM</code> kills, process restarts,
                and threat classification changes directly from the inspector.
              </p>
            </Card>

            <Card title="Socket Sink Inspection" icon={Radio}>
              <p className="text-xs text-[#525866] leading-relaxed">
                Surface unseen outbound TCP/UDP connections. Uncover unverified PowerShell daemons
                beaconing to unknown external IP sinks before data leaves the perimeter.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Real Product Inspiration Credits (Assignment Mandate) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8">
        <div className="border-b-2 border-[#111111] pb-4">
          <div className="text-xs font-mono font-bold text-[#ff4d00] uppercase tracking-widest">
            Startup & Ecosystem Inspiration
          </div>
          <h2 className="text-2xl font-extrabold uppercase text-[#111111] tracking-wide mt-1">
            Inspired by Real Observability Platforms
          </h2>
          <p className="text-xs text-[#525866] font-mono mt-1">
            Referenced from Product Hunt and Antler ecosystem platforms to ground our assumptions in production systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {inspirations.map((item) => (
            <Card key={item.name} className="flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-sm text-[#111111] uppercase tracking-wider">
                    {item.name}
                  </h4>
                  <Badge variant="neutral" size="sm">
                    {item.source}
                  </Badge>
                </div>
                <p className="text-xs text-[#525866] leading-relaxed">
                  {item.role}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t-2 border-[#111111] flex items-center justify-between text-[11px] font-mono font-bold text-[#ff4d00]">
                <span>Telemetry Paradigm</span>
                <span>Active Ref ↗</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t-2 border-[#111111] bg-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono font-bold text-[#525866]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff4d00]" />
            <span className="text-[#111111]">OBSERVATORY // OS</span>
            <span>· Tech Week Sprint Milestone</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-[#111111] hover:text-[#ff4d00] underline">
              Dashboard
            </Link>
            <Link href="/login" className="text-[#111111] hover:text-[#ff4d00] underline">
              Analyst Login
            </Link>
            <Link href="/settings" className="text-[#111111] hover:text-[#ff4d00] underline">
              System Config
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
