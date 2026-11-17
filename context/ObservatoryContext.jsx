'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { systemData as initialSystemData } from '../data/mockData';

const ObservatoryContext = createContext(null);

export function ObservatoryProvider({ children }) {
  const [data, setData] = useState(initialSystemData);
  const [selectedNode, setSelectedNode] = useState(null);
  const [visibleLayers, setVisibleLayers] = useState([1, 2, 3, 4]);
  const [isSimulating, setIsSimulating] = useState(true);
  const [filterQuery, setFilterQuery] = useState('');
  const [viewMode, setViewMode] = useState('focused'); // 'focused' | 'expanded'
  const [expandedRing, setExpandedRing] = useState(null); // null | 1 | 2 | 3
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);

  // Toggle live simulation heartbeat
  const toggleSimulation = useCallback(() => {
    setIsSimulating((prev) => !prev);
  }, []);

  // Select a node (app, connection, permission, or sector)
  const selectNode = useCallback((node) => {
    setSelectedNode(node);
    if (node) {
      setIsInspectorOpen(true);
    }
  }, []);

  // Clear selected node
  const clearSelectedNode = useCallback(() => {
    setSelectedNode(null);
    setIsInspectorOpen(false);
  }, []);

  // Toggle visibility of a specific architectural layer
  const toggleLayer = useCallback((layerId) => {
    setVisibleLayers((prev) =>
      prev.includes(layerId) ? prev.filter((id) => id !== layerId) : [...prev, layerId]
    );
  }, []);

  // Mutate process threat risk dynamically (for viva / interactive live demo)
  const updateAppRisk = useCallback((appId, newRisk) => {
    setData((prev) => ({
      ...prev,
      apps: prev.apps.map((app) =>
        app.id === appId ? { ...app, riskLevel: newRisk } : app
      ),
    }));
    setSelectedNode((prev) =>
      prev && prev.id === appId ? { ...prev, riskLevel: newRisk } : prev
    );
  }, []);

  // Terminate process (simulated)
  const terminateApp = useCallback((appId) => {
    setData((prev) => ({
      ...prev,
      apps: prev.apps.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: 'terminated',
              cpu: 0,
              logs: [
                ...(app.logs || []),
                `[${new Date().toLocaleTimeString()}] SIGTERM received: Process terminated by analyst.`,
              ],
            }
          : app
      ),
    }));
    setSelectedNode((prev) =>
      prev && prev.id === appId
        ? {
            ...prev,
            status: 'terminated',
            cpu: 0,
            logs: [
              ...(prev.logs || []),
              `[${new Date().toLocaleTimeString()}] SIGTERM received: Process terminated by analyst.`,
            ],
          }
        : prev
    );
  }, []);

  // Restart process (simulated)
  const restartApp = useCallback((appId) => {
    setData((prev) => ({
      ...prev,
      apps: prev.apps.map((app) =>
        app.id === appId
          ? {
              ...app,
              status: 'running',
              cpu: +(Math.random() * 8 + 2).toFixed(1),
              logs: [
                ...(app.logs || []),
                `[${new Date().toLocaleTimeString()}] RESTART: Process re-spawned with fresh PID.`,
              ],
            }
          : app
      ),
    }));
    setSelectedNode((prev) =>
      prev && prev.id === appId
        ? {
            ...prev,
            status: 'running',
            cpu: +(Math.random() * 8 + 2).toFixed(1),
            logs: [
              ...(prev.logs || []),
              `[${new Date().toLocaleTimeString()}] RESTART: Process re-spawned with fresh PID.`,
            ],
          }
        : prev
    );
  }, []);

  // Filtered applications list based on search bar query
  const filteredApps = useMemo(() => {
    const query = filterQuery.toLowerCase().trim();
    if (!query) return data.apps;
    return data.apps.filter(
      (app) =>
        app.name.toLowerCase().includes(query) ||
        app.pid.toString().includes(query) ||
        app.directoryTier.toLowerCase().includes(query) ||
        app.description.toLowerCase().includes(query)
    );
  }, [data.apps, filterQuery]);

  const value = {
    system: data.system,
    apps: data.apps,
    filteredApps,
    permissions: data.permissions,
    connections: data.connections,
    protection: data.protection,
    selectedNode,
    selectNode,
    clearSelectedNode,
    visibleLayers,
    toggleLayer,
    isSimulating,
    toggleSimulation,
    filterQuery,
    setFilterQuery,
    updateAppRisk,
    terminateApp,
    restartApp,
    viewMode,
    setViewMode,
    expandedRing,
    setExpandedRing,
    isInspectorOpen,
    setIsInspectorOpen,
  };

  return (
    <ObservatoryContext.Provider value={value}>
      {children}
    </ObservatoryContext.Provider>
  );
}

export function useObservatory() {
  const context = useContext(ObservatoryContext);
  if (!context) {
    throw new Error('useObservatory must be used within an ObservatoryProvider');
  }
  return context;
}

