'use client';

import { useState, useMemo } from 'react';
import { useObservatory } from '../../context/ObservatoryContext';
import { describeArcSector, polarToCartesian, formatBytes } from '../../lib/utils';

export default function SolarCanvas() {
  const {
    apps,
    permissions,
    visibleLayers,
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
  const r0 = 58;

  const r1Inner = 76;
  const r1Outer = expandedRing === 1 ? 162 : 146;

  const r2Inner = r1Outer + 26;
  const r2Outer = expandedRing === 2 ? r2Inner + 92 : r2Inner + 74;

  const r3Inner = r2Outer + 26;
  const r3Outer = expandedRing === 3 ? r3Inner + 96 : r3Inner + 76;

  // Ring 1 (Layer 2): System Drive / Program Files
  const ring1Raw = useMemo(
    () => [
      {
        id: 'sec-pf-google',
        name: 'C:\\Program Files\\Google',
        shortName: 'GOOGLE CHROME',
        sizeMB: 1240,
        app: apps.find((a) => a.id === 'app-chrome'),
        risk: 'medium',
        tier: 'System Drive / Program Files',
        desc: 'System-wide Google Chrome browser runtime and rendering engine',
      },
      {
        id: 'sec-pf-teams',
        name: 'C:\\Program Files\\WindowsApps',
        shortName: 'WINDOWS APPS',
        sizeMB: 820,
        app: apps.find((a) => a.id === 'app-teams'),
        risk: 'low',
        tier: 'System Drive / Program Files',
        desc: 'Containerized Microsoft enterprise collaboration suite',
      },
      {
        id: 'sec-sys32-pwsh',
        name: 'C:\\Windows\\System32\\WindowsPowerShell',
        shortName: 'PWSH DAEMON',
        sizeMB: 480,
        app: apps.find((a) => a.id === 'app-pwsh'),
        risk: 'high',
        tier: 'System Drive / Program Files',
        desc: 'Background PowerShell daemon initiating remote sockets',
      },
      {
        id: 'sec-pf-common',
        name: 'C:\\Program Files\\Common Files',
        shortName: 'COMMON FILES',
        sizeMB: 360,
        risk: 'low',
        tier: 'System Drive / Program Files',
        desc: 'Shared runtime dynamic link libraries and system components',
      },
    ],
    [apps]
  );

  // Ring 2 (Layer 3): User Space / AppData
  const ring2Raw = useMemo(
    () => [
      {
        id: 'sec-usr-youtube',
        name: 'C:\\Users\\User\\AppData\\Local\\YouTube',
        shortName: 'YOUTUBE',
        pathTag: 'YOUTUBE',
        sizeMB: 640,
        app: apps.find((a) => a.id === 'app-youtube'),
        risk: 'low',
        tier: 'User Space / AppData',
        desc: 'Progressive Web App desktop runtime and streaming client',
      },
      {
        id: 'sec-usr-vscode',
        name: 'C:\\Users\\User\\AppData\\Programs\\Code',
        shortName: 'VS CODE',
        pathTag: 'VS CODE',
        sizeMB: 750,
        app: apps.find((a) => a.id === 'app-vscode'),
        risk: 'low',
        tier: 'User Space / AppData',
        desc: 'User-space code editor workspace and language servers',
      },
      {
        id: 'sec-usr-discord',
        name: 'C:\\Users\\User\\AppData\\Local\\Discord',
        shortName: 'DISCORD',
        pathTag: 'DISCORD',
        sizeMB: 480,
        app: apps.find((a) => a.id === 'app-discord'),
        risk: 'low',
        tier: 'User Space / AppData',
        desc: 'Voice and messaging desktop client',
      },
      {
        id: 'sec-usr-spotify',
        name: 'C:\\Users\\User\\AppData\\Roaming\\Spotify',
        shortName: 'SPOTIFY',
        pathTag: 'SPOTIFY',
        sizeMB: 390,
        app: apps.find((a) => a.id === 'app-spotify'),
        risk: 'low',
        tier: 'User Space / AppData',
        desc: 'Desktop audio streaming client and local track cache',
      },
    ],
    [apps]
  );

  // Ring 3 (Layer 4): Outer User Storage & Main Directories
  const ring3Raw = useMemo(
    () => [
      {
        id: 'sec-out-downloads',
        name: 'C:\\Users\\User\\Downloads',
        shortName: 'DOWNLOADS',
        pathTag: 'DOWNLOADS',
        sizeMB: 980,
        risk: 'high',
        tier: 'User Storage / Directories',
        desc: 'Inbound downloads directory, installers, and packages',
      },
      {
        id: 'sec-out-media',
        name: 'C:\\Users\\User\\Downloads\\Media',
        shortName: 'MEDIA',
        pathTag: 'MEDIA',
        sizeMB: 640,
        risk: 'low',
        tier: 'User Storage / Directories',
        desc: 'Saved video streams and media libraries',
      },
      {
        id: 'sec-out-workspace',
        name: 'C:\\Users\\User\\Desktop\\Workspace',
        shortName: 'DESKTOP',
        pathTag: 'DESKTOP',
        sizeMB: 520,
        risk: 'low',
        tier: 'User Storage / Directories',
        desc: 'Active desktop development projects and scripts',
      },
      {
        id: 'sec-out-docs',
        name: 'C:\\Users\\User\\Documents',
        shortName: 'DOCUMENTS',
        pathTag: 'DOCUMENTS',
        sizeMB: 410,
        perm: permissions?.find((p) => p.id === 'perm-filesystem'),
        risk: 'medium',
        tier: 'User Storage / Directories',
        desc: 'Personal documents and monitored user folders',
      },
      {
        id: 'sec-out-temp',
        name: 'C:\\Users\\User\\AppData\\Local\\Temp',
        shortName: 'TEMP',
        pathTag: 'LOCAL TEMP',
        sizeMB: 350,
        risk: 'low',
        tier: 'User Storage / Directories',
        desc: 'Transient scratch files and extraction directories',
      },
    ],
    [permissions]
  );

  const computeProportionalSectors = (items, innerRadius, outerRadius, ringLevel, layerId) => {
    const totalSize = items.reduce((acc, item) => acc + item.sizeMB, 0);
    let currentAngle = -Math.PI / 2;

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
        layerId,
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
    () => computeProportionalSectors(ring1Raw, r1Inner, r1Outer, 1, 2),
    [ring1Raw, r1Inner, r1Outer]
  );
  const ring2Sectors = useMemo(
    () => computeProportionalSectors(ring2Raw, r2Inner, r2Outer, 2, 3),
    [ring2Raw, r2Inner, r2Outer]
  );
  const ring3Sectors = useMemo(
    () => computeProportionalSectors(ring3Raw, r3Inner, r3Outer, 3, 4),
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
      name: 'Windows Core (C:\\Windows)',
      description: 'Core Windows executive binaries, system drivers, and background services.',
      layer: 1,
      nodeType: 'core',
      status: nextGlowing ? 'ACTIVE' : 'MONITORED',
      riskLevel: 'low',
      path: 'C:\\Windows\\System32',
      sizeMB: 24800,
      cpu: 4.2,
      ram: 1420,
      pid: 4,
    });
  };

  const activeFocus = hoveredItem || selectedNode;
  const showCoreLayer = visibleLayers.includes(1);

  return (
    <div className="w-full h-full relative bg-[var(--canvas-bg)] flex items-center justify-center overflow-hidden select-none">
      {/* Background Precision Dot Grid */}
      <div className="absolute inset-0 dot-grid opacity-70 pointer-events-none" />

      {/* Top Topology Header & View Switcher */}
      <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap justify-between items-center gap-2 z-20 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="font-mono text-[10px] font-black bg-[#111822] text-white border border-[var(--border-color)] px-2.5 py-1 rounded-md shadow-[2px_2px_0px_var(--shadow-color)] tracking-wider">
            DIRECTORY TOPOLOGY
          </span>
          <span className="hidden sm:inline font-mono text-[11px] font-bold text-[var(--muted-text)] tracking-wide">
            {visibleLayers.length}/4 RINGS ACTIVE
          </span>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1 bg-[var(--card-bg)] p-1 border-2 border-[var(--border-color)] rounded-full shadow-[2px_2px_0px_var(--shadow-color)] pointer-events-auto">
          <button
            type="button"
            onClick={() => setViewMode('focused')}
            className={`font-mono text-[10px] font-bold px-3 py-1 rounded-full transition-all cursor-pointer ${
              viewMode === 'focused'
                ? 'bg-[var(--accent-orange)] text-white'
                : 'text-[var(--muted-text)] hover:text-[var(--foreground)]'
            }`}
          >
            FOCUSED
          </button>
          <button
            type="button"
            onClick={() => setViewMode('expanded')}
            className={`font-mono text-[10px] font-bold px-3 py-1 rounded-full transition-all cursor-pointer ${
              viewMode === 'expanded'
                ? 'bg-[#111822] text-white'
                : 'text-[var(--muted-text)] hover:text-[var(--foreground)]'
            }`}
          >
            FULL DISK
          </button>
        </div>
      </div>

      {/* Main SVG Sunburst Canvas */}
      <svg
        viewBox="0 0 820 760"
        className="w-full h-full max-w-[820px] max-h-[720px] px-2 pt-10 pb-14 relative z-10"
        aria-label="Concentric Directory Telemetry Sunburst"
      >
        <defs>
          <filter id="kernel-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Axis Crosshairs */}
        <line
          x1={cx}
          y1={25}
          x2={cx}
          y2={725}
          stroke="var(--canvas-grid)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <line
          x1={55}
          y1={cy}
          x2={765}
          y2={cy}
          stroke="var(--canvas-grid)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />

        {/* Concentric Guide Tracks */}
        <circle
          cx={cx}
          cy={cy}
          r={r0 + 6}
          fill="none"
          stroke="var(--canvas-grid)"
          strokeWidth="0.8"
          strokeDasharray="2 3"
        />
        <circle cx={cx} cy={cy} r={r1Outer} fill="none" stroke="var(--canvas-ring-stroke)" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r2Inner} fill="none" stroke="var(--canvas-ring-stroke)" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r2Outer} fill="none" stroke="var(--canvas-ring-stroke)" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r3Inner} fill="none" stroke="var(--canvas-ring-stroke)" strokeWidth="0.8" />
        <circle cx={cx} cy={cy} r={r3Outer} fill="none" stroke="var(--canvas-ring-stroke)" strokeWidth="0.8" />

        {/* Gap 1-2 Label */}
        {visibleLayers.includes(3) && (
          <g transform={`translate(${cx}, ${cy - (r1Outer + r2Inner) / 2})`}>
            <rect
              x="-105"
              y="-8"
              width="210"
              height="16"
              fill="var(--card-bg)"
              stroke="var(--canvas-ring-stroke)"
              strokeWidth="0.9"
              rx="3"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="var(--foreground)"
              fontSize="7.5"
              fontFamily="var(--font-mono)"
              fontWeight="800"
              letterSpacing="0.08em"
            >
              RING 02 · USER APPLICATIONS
            </text>
          </g>
        )}

        {/* Gap 2-3 Label */}
        {visibleLayers.includes(4) && (
          <g transform={`translate(${cx}, ${cy - (r2Outer + r3Inner) / 2})`}>
            <rect
              x="-105"
              y="-8"
              width="210"
              height="16"
              fill="var(--card-bg)"
              stroke="var(--canvas-ring-stroke)"
              strokeWidth="0.9"
              rx="3"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="var(--accent-orange)"
              fontSize="7.5"
              fontFamily="var(--font-mono)"
              fontWeight="800"
              letterSpacing="0.08em"
            >
              RING 03 · USER STORAGE
            </text>
          </g>
        )}

        {/* Sunburst Sectors */}
        {allSectors.map((sec) => {
          const isLayerVisible = visibleLayers.includes(sec.layerId);
          if (!isLayerVisible) return null;

          const isSelected =
            (selectedNode && sec.app && selectedNode.id === sec.app.id) ||
            (selectedNode && selectedNode.id === sec.id);

          const isHovered = hoveredItem && hoveredItem.id === sec.id;
          const isFocusHighlight =
            (sec.id === 'sec-usr-youtube' || sec.id === 'sec-out-downloads') &&
            viewMode === 'focused';

          const effectiveOuter = isHovered ? sec.outerRadius + 10 : sec.outerRadius;
          const effectiveInner = isHovered
            ? Math.max(10, sec.innerRadius - 2)
            : sec.innerRadius;

          const sectorPath = describeArcSector(
            cx,
            cy,
            effectiveInner,
            effectiveOuter,
            sec.startAngle,
            sec.endAngle
          );

          let fillColor = 'var(--canvas-sector-bg)';
          let strokeColor = 'var(--canvas-ring-stroke)';
          let strokeWidth = '1.1';

          if (isSelected) {
            fillColor = 'var(--surface-tinted)';
            strokeColor = 'var(--accent-orange)';
            strokeWidth = '2.2';
          } else if (isHovered) {
            fillColor = 'var(--canvas-sector-hover)';
            strokeColor = 'var(--foreground)';
            strokeWidth = '1.8';
          } else if (isFocusHighlight) {
            fillColor = 'var(--surface-tinted)';
            strokeColor = 'var(--accent-orange)';
            strokeWidth = '1.4';
          } else if (viewMode === 'focused') {
            fillColor = 'var(--canvas-sector-dim)';
            strokeColor = 'var(--canvas-grid)';
          } else if (sec.risk === 'high') {
            fillColor = 'rgba(239, 68, 68, 0.14)';
            strokeColor = '#ef4444';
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
                    fill={
                      isSelected || isFocusHighlight
                        ? 'var(--accent-orange)'
                        : 'var(--foreground)'
                    }
                    fontSize={sec.ring === 3 ? '7.5' : '8'}
                    fontFamily="var(--font-mono)"
                    fontWeight={isSelected || isFocusHighlight ? '800' : '700'}
                    letterSpacing="0.04em"
                    pointerEvents="none"
                  >
                    {sec.pathTag || (sec.app ? sec.app.name.toUpperCase() : sec.shortName)}
                  </text>
                  <text
                    x={sec.labelPos.x}
                    y={sec.labelPos.y + 9}
                    textAnchor="middle"
                    fill={
                      isSelected || isFocusHighlight
                        ? 'var(--accent-orange)'
                        : 'var(--muted-text)'
                    }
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

        {/* Center System Core */}
        <g
          onClick={handleCoreClick}
          className="cursor-pointer"
          style={{ opacity: showCoreLayer ? 1 : 0.25 }}
        >
          {isCoreGlowing && (
            <circle
              cx={cx}
              cy={cy}
              r={r0 + 7}
              fill="none"
              stroke="var(--accent-orange)"
              strokeWidth="2.5"
              opacity="0.85"
              filter="url(#kernel-glow)"
              className="transition-all"
            />
          )}

          <circle
            cx={cx}
            cy={cy}
            r={r0}
            fill={isCoreGlowing ? 'var(--surface-tinted)' : 'var(--canvas-core-bg)'}
            stroke={isCoreGlowing ? 'var(--accent-orange)' : 'var(--canvas-core-stroke)'}
            strokeWidth={isCoreGlowing ? '2' : '1.4'}
            className="transition-all"
          />

          <circle
            cx={cx}
            cy={cy}
            r={r0 - 5}
            fill={isCoreGlowing ? 'var(--card-bg)' : 'var(--canvas-core-inner)'}
            stroke={isCoreGlowing ? 'var(--accent-orange)' : 'var(--canvas-ring-stroke)'}
            strokeWidth="0.9"
          />

          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            fill="var(--foreground)"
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
            fill={isCoreGlowing ? 'var(--accent-orange)' : 'var(--muted-text)'}
            fontSize="7"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            SYSTEM CORE
          </text>
          <text
            x={cx}
            y={cy + 15}
            textAnchor="middle"
            fill={isCoreGlowing ? 'var(--accent-orange)' : 'var(--subtle-text)'}
            fontSize="7"
            fontFamily="var(--font-mono)"
            fontWeight="800"
          >
            {isCoreGlowing ? '● ACTIVE' : '● INSPECT'}
          </text>
        </g>
      </svg>

      {/* Bottom Spec Strip */}
      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-3 px-3.5 py-2 bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-xl shadow-[3px_3px_0px_var(--shadow-color)] text-[11px] font-mono z-20">
        <div className="flex items-center gap-2 truncate min-w-0">
          <span className="font-extrabold text-[var(--accent-orange)] shrink-0">FOCUS:</span>
          <span className="text-[var(--muted-text)] truncate">
            {activeFocus?.name ? `${activeFocus.name} — ` : ''}
            <strong className="text-[var(--foreground)]">
              {activeFocus?.path ||
                (isCoreGlowing
                  ? 'C:\\Windows\\System32'
                  : 'Hover sector or click to inspect')}
            </strong>
          </span>
          {activeFocus?.sizeMB && (
            <span className="text-[var(--accent-orange)] font-bold shrink-0">
              [{formatBytes(activeFocus.sizeMB)}]
            </span>
          )}
        </div>

        <div className="hidden lg:flex items-center gap-3 text-[var(--subtle-text)] shrink-0 font-bold text-[10px]">
          <span>R1 Core</span>
          <span>R2 ProgFiles</span>
          <span>R3 AppData</span>
          <span className="text-[var(--accent-orange)]">R4 Storage</span>
        </div>
      </div>
    </div>
  );
}
