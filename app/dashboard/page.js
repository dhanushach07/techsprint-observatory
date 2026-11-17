'use client';

import AppShell from '../../components/layout/AppShell';
import Sidebar from '../../components/layout/Sidebar';
import SystemPulse from '../../components/observatory/SystemPulse';
import ProcessList from '../../components/observatory/ProcessList';
import SolarCanvas from '../../components/observatory/SolarCanvas';
import NodeFloatCard from '../../components/observatory/NodeFloatCard';
import InspectorPanel from '../../components/observatory/InspectorPanel';

/**
 * Main Observatory Dashboard Page Route (/dashboard)
 * Coordinates the left telemetry sidebar, the central radial sunburst visualizer, and the sliding inspector.
 */
export default function DashboardPage() {
  return (
    <AppShell
      sidebar={
        <Sidebar>
          <SystemPulse />
          <ProcessList />
        </Sidebar>
      }
      inspector={<InspectorPanel />}
    >
      {/* Central Interactive Radial Sunburst Canvas */}
      <SolarCanvas />

      {/* Floating HUD Node Overlay */}
      <NodeFloatCard />
    </AppShell>
  );
}

