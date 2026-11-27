'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, Shield, Terminal, Settings, User, Radio } from 'lucide-react';
import { useObservatory } from '../../context/ObservatoryContext';
import { useUser } from '../../context/UserContext';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

/**
 * Reusable Top Navigation Bar
 * Integrates brand identity, route links, live telemetry simulation switcher, and analyst profile badge.
 */
export default function Navbar() {
  const pathname = usePathname();
  const { isSimulating, toggleSimulation } = useObservatory();
  const { user, isAuthenticated } = useUser();

  const navLinks = [
    { href: '/', label: 'Overview', icon: Terminal },
    { href: '/dashboard', label: 'Observatory', icon: Activity },
    { href: '/profile', label: 'Analyst', icon: User },
    { href: '/settings', label: 'Config', icon: Settings },
  ];

  return (
    <header className="h-14 bg-white border-b-2 border-[#111111] px-4 md:px-6 flex items-center justify-between select-none shrink-0 z-30 shadow-[0_2px_0_#111111]">
      {/* Left: Brand & Telemetry Indicator */}
      <div className="flex items-center space-x-3">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-7 h-7 rounded-lg border-2 border-[#111111] bg-[#ff4d00] flex items-center justify-center text-white font-black shadow-[2px_2px_0_#111111] group-hover:scale-105 transition-transform">
            <Radio className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-[#111111] tracking-wider text-xs md:text-sm uppercase font-mono">
            OBSERVATORY // OS
          </span>
          <span className="hidden sm:inline-block text-[10px] bg-[#111111] text-white px-2 py-0.5 rounded-full font-mono font-bold">
            v3.2
          </span>
        </Link>

        <div className="hidden md:block h-5 w-[2px] bg-[#111111]" />

        <div className="hidden lg:flex items-center gap-1.5 text-xs text-[#111111] font-semibold">
          <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-[#ff4d00] animate-ping' : 'bg-gray-400'}`} />
          <span className="font-mono text-[11px] text-[#555555]">
            {isSimulating ? 'Telemetry Live' : 'Sampling Paused'}
          </span>
        </div>
      </div>

      {/* Center: Route Navigation */}
      <nav className="flex items-center space-x-1 sm:space-x-2">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                isActive
                  ? 'bg-[#111111] text-white border-2 border-[#111111] shadow-[2px_2px_0_#ff4d00]'
                  : 'text-[#111111] hover:bg-[#f4f4f6] border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-[#ff4d00]" />
              <span className="hidden sm:inline">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Right: Simulation Switcher & User Clearance Badge */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        <Button
          variant={isSimulating ? 'secondary' : 'primary'}
          size="sm"
          onClick={toggleSimulation}
          className="text-[11px]"
        >
          <Activity className="w-3 h-3 text-[#ff4d00]" />
          <span className="hidden sm:inline">{isSimulating ? 'Pause Orbit' : 'Resume Orbit'}</span>
        </Button>

        {isAuthenticated ? (
          <Link href="/profile" className="flex items-center gap-2 pl-1 group">
            <div className="w-7 h-7 rounded-full border-2 border-[#111111] bg-[#111111] text-white flex items-center justify-center text-xs shadow-[2px_2px_0_#ff4d00] group-hover:scale-105 transition-transform">
              <Shield className="w-3.5 h-3.5 text-[#ff4d00]" />
            </div>
            <div className="hidden xl:block text-left">
              <div className="text-[11px] font-extrabold text-[#111111] leading-tight">
                {user.name}
              </div>
              <div className="text-[9px] font-mono font-bold text-[#ff4d00] leading-none">
                {user.badgeId}
              </div>
            </div>
          </Link>
        ) : (
          <Link href="/login">
            <Button variant="dark" size="sm">
              Analyst Login
            </Button>
          </Link>
        )}
      </div>
    </header>
  );
}

