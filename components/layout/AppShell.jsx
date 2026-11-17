'use client';

import Navbar from './Navbar';

/**
 * Standard Application Shell Layout
 * Coordinates Navbar, Sidebar drawer, central interactive stage, and sliding inspector panel.
 */
export default function AppShell({
  children,
  sidebar,
  inspector,
  className = '',
}) {
  return (
    <div className="h-screen flex flex-col overflow-hidden text-sm bg-[#f4f4f6]">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Responsive Workspace */}
      <div className={`flex-1 flex flex-col md:flex-row overflow-hidden relative ${className}`}>
        {/* Left Telemetry Sidebar Slot */}
        {sidebar}

        {/* Central Stage / Visualization Canvas Slot */}
        <main className="flex-1 relative overflow-hidden flex flex-col justify-center items-center">
          {children}
        </main>

        {/* Right Sliding Detail Inspector Slot */}
        {inspector}
      </div>
    </div>
  );
}

