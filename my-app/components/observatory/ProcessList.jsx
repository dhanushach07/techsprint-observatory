'use client';

import { Search, Globe, Video, Code, MessageSquare, Music, PlaySquare, Terminal, AlertTriangle } from 'lucide-react';
import { useObservatory } from '../../context/ObservatoryContext';
import { formatBytes } from '../../lib/utils';
import Input from '../ui/Input';
import EmptyState from '../ui/EmptyState';

const iconMap = {
  Globe,
  Video,
  Code,
  MessageSquare,
  Music,
  PlaySquare,
  Terminal,
};

/**
 * Process List Component
 * Provides live search filtering and interactive process cards for the left sidebar.
 */
export default function ProcessList() {
  const { filteredApps, selectedNode, selectNode, filterQuery, setFilterQuery } = useObservatory();

  return (
    <div className="space-y-3">
      {/* Search Input */}
      <div>
        <div className="text-xs font-black text-[#111111] uppercase tracking-wider mb-1.5 flex items-center justify-between">
          <span>Active Processes</span>
          <span className="font-mono text-[10px] text-[#ff4d00]">
            {filteredApps.length} TRACKED
          </span>
        </div>
        <Input
          placeholder="Filter process name, PID..."
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          icon={Search}
          className="text-xs py-2"
        />
      </div>

      {/* App List Container */}
      <div className="space-y-2">
        {filteredApps.length === 0 ? (
          <EmptyState
            title="No Processes"
            description="No active process or daemon matches the query."
            actionLabel="Clear Filter"
            onAction={() => setFilterQuery('')}
            className="py-6"
          />
        ) : (
          filteredApps.map((app) => {
            const isSelected = selectedNode?.id === app.id;
            const Icon = iconMap[app.icon] || Terminal;
            const isCritical = app.riskLevel === 'high' || app.riskLevel === 'critical';

            return (
              <div
                key={app.id}
                onClick={() => selectNode(app)}
                className={`nothing-card-sm p-3 transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#fff5f0] border-2 border-[#ff4d00] shadow-[3px_3px_0px_#ff4d00]'
                    : 'bg-white hover:bg-[#f4f4f6] hover:translate-x-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className={`w-6 h-6 rounded-md border border-[#111111] flex items-center justify-center shrink-0 ${
                        isCritical ? 'bg-red-500 text-white' : 'bg-[#ff4d00] text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#111111] truncate">
                        {app.name}
                      </div>
                      <div className="text-[10px] font-mono text-[#666666]">
                        PID: {app.pid} · Tier: L{app.layer}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-mono">
                    <div className="text-xs font-bold text-[#ff4d00]">
                      {app.cpu}%
                    </div>
                    <div className="text-[9px] text-[#666666]">
                      {formatBytes(app.ram)}
                    </div>
                  </div>
                </div>

                {/* Path Tag */}
                <div className="mt-1.5 pt-1.5 border-t border-[#e5e7eb] flex items-center justify-between text-[9px] font-mono text-[#666666]">
                  <span className="truncate max-w-[190px]">{app.path}</span>
                  {isCritical && (
                    <span className="text-red-600 font-bold flex items-center gap-0.5">
                      <AlertTriangle className="w-2.5 h-2.5" /> RISK
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

