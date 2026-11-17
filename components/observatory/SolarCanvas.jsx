'use client';

import { useState, useMemo } from 'react';
import { useObservatory } from '../../context/ObservatoryContext';
import { describeArcSector, polarToCartesian, formatBytes } from '../../lib/utils';

export default function SolarCanvas() {
  const {
    apps,
    permissions,
    selectedNode,
    selectNode,
    viewMode,
    setViewMode,
    expandedRing,
    setExpandedRing,
  } = useObservatory();

  const [hoveredItem, setHoveredItem] = useState(null);
  const [isCoreGlowing, setIsCoreGlowing] = useState(false);

  const cx = 410;
  const cy = 370;

  // Concentric Radii Geometry
  const r0 = 58; // Core radius

  const r1Inner = 76;
  const r1Outer = expandedRing === 1 ? 162 : 146;

  const r2Inner = r1Outer + 26;
  const r2Outer = expandedRing === 2 ? r2Inner + 92 : r2Inner + 74;

  const r3Inner = r2Outer + 26;
  const r3Outer = expandedRing === 3 ? r3Inner + 96 : r3Inner + 76;

  // Ring 1: System Drive / Program Files
  const ring1Raw = useMemo(
    () => [
      {
        id: 'sec-pf-google',
        name: 'C:\\Program Files\\Google',
        shortName: 'PROG / GOOGLE',
        sizeMB: 1240,
        app: apps.find((a) => a.id === 'app-chrome'),
        risk: 'medium',
        tier: 'System Drive / Program Files',
        desc: 'System-wide Google Chrome browser runtime & rendering engines',
      },
      {
        id: 'sec-pf-teams',
        name: 'C:\\Program Files\\WindowsApps',
        shortName: 'PROG / MS APPS',
        sizeMB: 820,
        app: apps.find((a) => a.id === 'app-teams'),
        risk: 'low',
        tier: 'System Drive / Program Files',
        desc: 'Containerized Microsoft enterprise collaboration suite',
      },
      {
        id: 'sec-sys32-pwsh',
        name: 'C:\\Windows\\System32\\WindowsPowerShell',
        shortName: 'SYS / PWSH DAEMON',
        sizeMB: 480,
        app: apps.find((a) => a.id === 'app-pwsh'),
        risk: 'high',
        tier: 'System Drive / Program Files',
        desc: 'Background automated PowerShell daemon triggering external sockets',
      },
      {
        id: 'sec-pf-common',
        name: 'C:\\Program Files\\Common Files',
        shortName: 'PROG / COMMON',
        sizeMB: 360,
        risk: 'low',
        tier: 'System Drive / Program Files',
        desc: 'Shared runtime dynamic link libraries and font caches',
      },
    ],
    [apps]
  );

  // Ring 2: User Space / YouTube & Installed AppData
  const ring2Raw = useMemo(
    () => [
      {
        id: 'sec-usr-youtube',
        name: 'C:\\Users\\User\\AppData\\Local\\YouTube',
        shortName: 'USER / YOUTUBE',
        pathTag: '..../youtube',
        sizeMB: 640,
        app: apps.find((a) => a.id === 'app-youtube'),
        risk: 'low',
        tier: 'User Space (..../youtube)',
        desc: 'Progressive Web App desktop runtime & video streaming client',
        isHeroApp: true,
      },
      {
        id: 'sec-usr-vscode',
        name: 'C:\\Users\\User\\AppData\\Programs\\Code',
        shortName: 'USER / VS CODE',
        pathTag: '..../vscode',
        sizeMB: 750,
        app: apps.find((a) => a.id === 'app-vscode'),
        risk: 'low',
        tier: 'User Space (..../youtube)',
        desc: 'User-space local code editor workspace & extensions',
      },
      {
        id: 'sec-usr-discord',
        name: 'C:\\Users\\User\\AppData\\Local\\Discord',
        shortName: 'USER / DISCORD',
        pathTag: '..../discord',
        sizeMB: 480,
        app: apps.find((a) => a.id === 'app-discord'),
        risk: 'low',
        tier: 'User Space (..../youtube)',
        desc: 'Local communication client cache and binary',
      },
      {
        id: 'sec-usr-spotify',
        name: 'C:\\Users\\User\\AppData\\Roaming\\Spotify',
        shortName: 'USER / SPOTIFY',
        pathTag: '..../spotify',
        sizeMB: 390,
        app: apps.find((a) => a.id === 'app-spotify'),
        risk: 'low',
        tier: 'User Space (..../youtube)',
        desc: 'User audio streaming cache & playback profile',
      },
    ],
    [apps]
  );

  // Ring 3: Outer User Storage & Main Directories
  const ring3Raw = useMemo(
    () => [
      {
        id: 'sec-out-downloads',
        name: 'C:\\Users\\User\\Apps\\Downloads',
        shortName: 'USER / DOWNLOADS',
        pathTag: '...../apps/downloads',
        sizeMB: 980,
        risk: 'high',
        tier: 'User Storage (...../apps/downloads)',
        desc: 'Inbound downloads directory, installer payloads & packages',
        isHeroDirectory: true,
      },
      {
        id: 'sec-out-media',
        name: 'C:\\Users\\User\\Downloads\\Media',
        shortName: 'USER / MEDIA',
        pathTag: '...../downloads/media',
        sizeMB: 640,
        risk: 'low',
        tier: 'User Storage (...../apps/downloads)',
        desc: 'Downloaded video streams, offline content & cached feeds',
      },
      {
        id: 'sec-out-workspace',
        name: 'C:\\Users\\User\\Desktop\\Workspace',
        shortName: 'USER / DESKTOP',
        pathTag: '...../desktop/workspace',
        sizeMB: 520,
        risk: 'low',
        tier: 'User Storage (...../apps/downloads)',
        desc: 'Active desktop development workspace & project trees',
      },
      {
        id: 'sec-out-docs',
        name: 'C:\\Users\\User\\Documents\\SecurityVault',
        shortName: 'USER / VAULT',
        pathTag: '...../documents/vault',
        sizeMB: 410,
        perm: permissions?.find((p) => p.id === 'perm-filesystem'),
        risk: 'medium',
        tier: 'User Storage (...../apps/downloads)',
        desc: 'Encrypted telemetry vault & user credential store',
      },
      {
        id: 'sec-out-temp',
        name: 'C:\\Users\\User\\AppData\\Local\\Temp',
        shortName: 'USER / TEMP',
        pathTag: '...../local/temp',
        sizeMB: 350,
        risk: 'low',
        tier: 'User Storage (...../apps/downloads)',
        desc: 'Transient scratch files and extraction workspaces',
      },
    ],
    [permissions]
  );

  // Calculate Proportional Angles (sizeMB weighting)
  const computeProportionalSectors = (items, innerRadius, outerRadius, ringLevel) => {
    const totalSize = items.reduce((acc, item) => acc + item.sizeMB, 0);
    let currentAngle = -Math.PI / 2; // 12 o'clock start

    return items.map((item) => {
      const angleFraction = (item.sizeMB / totalSize) * 2 * Math.PI;
      const startAngle = currentAngle;
      const endAngle = currentAngle + angleFraction;
      currentAngle = endAngle;

      const midAngle = (startAngle + endAngle) / 2;
      const midRadius = (innerRadius + outerRadius) / 2;
      const labelPos = polarToCartesian(cx, cy, midRadius, midAngle);
      const percentage = ((item.sizeMB / totalSize) * 100).toFixed(1);

      return {
        ...item,
        ring: ringLevel,
        innerRadius,
        outerRadius,
        startAngle,
        endAngle,
        labelPos,
        percentage,
      };
    });
  };

  const ring1Sectors = useMemo(
    () => computeProportionalSectors(ring1Raw, r1Inner, r1Outer, 1),
    [ring1Raw, r1Inner, r1Outer]
  );
  const ring2Sectors = useMemo(
    () => computeProportionalSectors(ring2Raw, r2Inner, r2Outer, 2),
    [ring2Raw, r2Inner, r2Outer]
  );
  const ring3Sectors = useMemo(
    () => computeProportionalSectors(ring3Raw, r3Inner, r3Outer, 3),
    [ring3Raw, r3Inner, r3Outer]
  );

  const allSectors = useMemo(
    () => [...ring1Sectors, ...ring2Sectors, ...ring3Sectors],
    [ring1Sectors, ring2Sectors, ring3Sectors]
  );

  const handleSectorClick = (sec) => {
    if (viewMode === 'focused') {
      setViewMode('expanded');
    }
    setExpandedRing((prev) => (prev === sec.ring ? null : sec.ring));

    if (sec.app) {
      selectNode(sec.app);
    } else {
      selectNode({
        id: sec.id,
        name: sec.name,
        path: sec.name,
        sizeMB: sec.sizeMB,
        riskLevel: sec.risk,
        description: sec.desc,
        directoryTier: sec.tier,
        status: 'inspected',
        cpu: 0,
        ram: sec.sizeMB,
        pid: 7700 + sec.ring,
      });
    }
  };

  const handleCoreClick = () => {
    const nextGlowing = !isCoreGlowing;
    setIsCoreGlowing(nextGlowing);
    selectNode({
      id: 'sec-core-root',
      name: 'Windows Kernel & Root (C:\\Windows)',
      description: 'Core Windows executive binaries, kernel system drivers & telemetry daemons.',
      layer: 1,
      nodeType: 'core',
      status: nextGlowing ? 'TELEMETRY ACTIVE' : 'DORMANT / SECURE',
      riskLevel: 'low',
      path: 'C:\\Windows\\System32',
      sizeMB: 24800,
      cpu: 4.2,
      ram: 1420,
      pid: 4,
    });
  };

  const activeFocus = hoveredItem || selectedNode;

  return (
    <div className="w-full h-full relative bg-white flex items-center justify-center overflow-hidden select-none">
      {/* Background Millimeter Precision Dot Grid */}
      <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />

      {/* Top Telemetry Header & View Switcher */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="font-mono text-[10px] font-black bg-[#111111] text-white px-2 py-0.5 rounded shadow-[1px_1px_0px_#111111] tracking-wider">
            FIG 01.3
          </span>
          <span className="font-mono text-[11px] font-bold text-[#111111] tracking-wide">
            RADIAL TELEMETRY DISK · RING DIRECTORY HIERARCHY
          </span>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1.5 bg-white p-1 border-2 border-[#111111] rounded-full shadow-[2px_2px_0px_#111111] pointer-events-auto">
          <button
            type="button"
            onClick={() => setViewMode('focused')}
            className={`font-mono text-[10px] font-bold px-3 py-1 rounded-full transition-all cursor-pointer ${
              viewMode === 'focused'
                ? 'bg-[#ff4d00] text-white'
                : 'text-[#525866] hover:text-[#111111]'
            }`}
          >
            INITIAL FOCUS (..../youtube)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('expanded')}
            className={`font-mono text-[10px] font-bold px-3 py-1 rounded-full transition-all cursor-pointer ${
              viewMode === 'expanded'
                ? 'bg-[#111111] text-white'
                : 'text-[#525866] hover:text-[#111111]'
            }`}
          >
            EXPANDED DISK
          </button>
        </div>
      </div>

      {/* Main SVG Sunburst Canvas */}
      <svg
        viewBox="0 0 820 760"
        className="w-full h-full max-w-[860px] max-h-[760px] relative z-10"
      >
        <defs>
          <filter id="kernel-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="core-glow-active" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="60%" stopColor="#fed7aa" />
            <stop offset="100%" stopColor="#fdba74" />
          </radialGradient>
        </defs>

        {/* Hairline Axis Crosshairs */}
        <line x1={cx} y1={25} x2={cx} y2={725} stroke="#e5e7eb" strokeWidth="0.8" strokeDasharray="3 4" />
        <line x1={55} y1={cy} x2={765} y2={cy} stroke="#e5e7eb" strokeWidth="0.8" strokeDasharray="3 4" />

        {/* Concentric Guide Tracks */}
        <circle cx={cx} cy={cy} r={r0 + 6} fill="none" stroke="#e5e7eb" strokeWidth="0.7" strokeDasharray="2 3" />
        <circle cx={cx} cy={cy} r={r1Outer} fill="none" stroke="#cbd5e1" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r2Inner} fill="none" stroke="#cbd5e1" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r2Outer} fill="none" stroke="#cbd5e1" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r3Inner} fill="none" stroke="#cbd5e1" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r3Outer} fill="none" stroke="#cbd5e1" strokeWidth="0.8" />

        {/* Gap 1-2 Monospace Label: User Applications (..../youtube) */}
        <g transform={`translate(${cx}, ${cy - (r1Outer + r2Inner) / 2})`}>
          <rect
            x="-140"
            y="-8"
            width="280"
            height="16"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="0.8"
            rx="2"
          />
          <text
            x="0"
            y="3.5"
            textAnchor="middle"
            fill="#111111"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            RING 02 · USER APPLICATIONS · [ ..../YOUTUBE ]
          </text>
        </g>

        {/* Gap 2-3 Monospace Label: User Directories (...../apps/downloads) */}
        <g transform={`translate(${cx}, ${cy - (r2Outer + r3Inner) / 2})`}>
          <rect
            x="-155"
            y="-8"
            width="310"
            height="16"
            fill="#ffffff"
            stroke="#cbd5e1"
            strokeWidth="0.8"
            rx="2"
          />
          <text
            x="0"
            y="3.5"
            textAnchor="middle"
            fill="#ff4d00"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
            fontWeight="800"
            letterSpacing="0.08em"
          >
            RING 03 · USER DIRECTORIES · [ ...../APPS/DOWNLOADS ]
          </text>
        </g>

        {/* Sunburst Sectors */}
        {allSectors.map((sec) => {
          const isSelected =
            (selectedNode && sec.app && selectedNode.id === sec.app.id) ||
            (selectedNode && selectedNode.id === sec.id);

          const isHovered = hoveredItem && hoveredItem.id === sec.id;
          const isYouTubeHero = sec.id === 'sec-usr-youtube';
          const isDownloadsHero = sec.id === 'sec-out-downloads';
          const isFocusedHero = (isYouTubeHero || isDownloadsHero) && viewMode === 'focused';

          const effectiveOuter = isHovered ? sec.outerRadius + 10 : sec.outerRadius;
          const effectiveInner = isHovered ? Math.max(10, sec.innerRadius - 2) : sec.innerRadius;

          const sectorPath = describeArcSector(cx, cy, effectiveInner, effectiveOuter, sec.startAngle, sec.endAngle);

          let fillColor = '#ffffff';
          let strokeColor = '#cbd5e1';
          let strokeWidth = '1';

          if (isSelected) {
            fillColor = 'rgba(255, 77, 0, 0.22)';
            strokeColor = '#ff4d00';
            strokeWidth = '2';
          } else if (isHovered) {
            fillColor = '#f8fafc';
            strokeColor = '#111111';
            strokeWidth = '1.8';
          } else if (isFocusedHero) {
            fillColor = 'rgba(255, 77, 0, 0.10)';
            strokeColor = '#ff4d00';
            strokeWidth = '1.4';
          } else if (viewMode === 'focused' && !isFocusedHero) {
            fillColor = '#fafafa';
            strokeColor = '#e5e7eb';
          } else if (sec.risk === 'high') {
            fillColor = 'rgba(239, 68, 68, 0.08)';
            strokeColor = '#fca5a5';
          }

          const arcDegrees = ((sec.endAngle - sec.startAngle) * 180) / Math.PI;

          return (
            <g
              key={sec.id}
              onClick={() => handleSectorClick(sec)}
              onMouseEnter={() => setHoveredItem(sec)}
              onMouseLeave={() => setHoveredItem(null)}
              className="cursor-pointer transition-all"
            >
              <path
                d={sectorPath}
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                className="transition-all duration-150"
              />

              {arcDegrees > 14 && (
                <>
                  <text
                    x={sec.labelPos.x}
                    y={sec.labelPos.y - 3}
                    textAnchor="middle"
                    fill={isSelected || isFocusedHero ? '#ff4d00' : '#111111'}
                    fontSize={sec.ring === 3 ? '7.5' : '8'}
                    fontFamily="var(--font-mono)"
                    fontWeight={isSelected || isFocusedHero ? '800' : '700'}
                    letterSpacing="0.04em"
                    pointerEvents="none"
                  >
                    {sec.pathTag || (sec.app ? sec.app.name.toUpperCase() : sec.shortName)}
                  </text>
                  <text
                    x={sec.labelPos.x}
                    y={sec.labelPos.y + 9}
                    textAnchor="middle"
                    fill={isSelected || isFocusedHero ? '#c2410c' : '#64748b'}
                    fontSize="7"
                    fontFamily="var(--font-mono)"
                    fontWeight="600"
                    pointerEvents="none"
                  >
                    {formatBytes(sec.sizeMB)} ({sec.percentage}%)
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* Center Kernel Core (Greyed out, glows on tap) */}
        <g onClick={handleCoreClick} className="cursor-pointer">
          {isCoreGlowing && (
            <circle
              cx={cx}
              cy={cy}
              r={r0 + 7}
              fill="none"
              stroke="#ff4d00"
              strokeWidth="2.5"
              opacity="0.8"
              filter="url(#kernel-glow)"
              className="transition-all"
            />
          )}

          <circle
            cx={cx}
            cy={cy}
            r={r0}
            fill={isCoreGlowing ? 'url(#core-glow-active)' : '#f1f5f9'}
            stroke={isCoreGlowing ? '#ff4d00' : '#94a3b8'}
            strokeWidth={isCoreGlowing ? '2' : '1.2'}
            className="transition-all"
          />

          <circle
            cx={cx}
            cy={cy}
            r={r0 - 4}
            fill={isCoreGlowing ? 'rgba(255, 255, 255, 0.95)' : '#e2e8f0'}
            stroke={isCoreGlowing ? '#ff4d00' : '#cbd5e1'}
            strokeWidth="0.8"
          />

          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            fill={isCoreGlowing ? '#111111' : '#64748b'}
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="800"
            letterSpacing="0.06em"
          >
            C:\WINDOWS
          </text>
          <text
            x={cx}
            y={cy + 3}
            textAnchor="middle"
            fill={isCoreGlowing ? '#ff4d00' : '#94a3b8'}
            fontSize="7"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            KERNEL LEVEL 0
          </text>
          <text
            x={cx}
            y={cy + 15}
            textAnchor="middle"
            fill={isCoreGlowing ? '#c2410c' : '#64748b'}
            fontSize="7"
            fontFamily="var(--font-mono)"
            fontWeight="800"
          >
            {isCoreGlowing ? '● KERNEL ACTIVE' : '● TAP TO GLOW'}
          </text>
        </g>
      </svg>

      {/* Floating Bottom Telemetry Spec Strip */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-2 bg-white border-2 border-[#111111] rounded-xl shadow-[3px_3px_0px_#111111] text-[10px] font-mono z-20">
        <div className="flex items-center gap-3 truncate">
          <span className="font-extrabold text-[#111111]">INSPECTED NODE:</span>
          <span className="text-[#525866] truncate">
            {activeFocus?.name ? `${activeFocus.name} — ` : ''}
            <strong className="text-[#111111]">
              {activeFocus?.path || (isCoreGlowing ? 'C:\\Windows\\System32 (Kernel Active)' : 'Hover sector to swell | Tap core to glow')}
            </strong>
          </span>
          {activeFocus?.sizeMB && (
            <span className="text-[#ff4d00] font-bold">
              [{formatBytes(activeFocus.sizeMB)}]
            </span>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-3 text-[#525866] shrink-0 font-bold">
          <span className={isCoreGlowing ? 'text-[#ff4d00]' : 'text-[#94a3b8]'}>
            {isCoreGlowing ? '● CORE GLOWING' : '○ CORE DORMANT'}
          </span>
          <span>RING 1: ProgFiles</span>
          <span>RING 2: AppData</span>
          <span className="text-[#ff4d00]">RING 3: Downloads</span>
        </div>
      </div>
    </div>
  );
}

