import React from 'react';
import { K3LProvider, useK3L } from './context/K3LContext';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { ReportsView } from './components/ReportsView';
import { HazardsView } from './components/HazardsView';
import { EquipmentApdView } from './components/EquipmentApdView';
import { SopView } from './components/SopView';
import { EducationView } from './components/EducationView';

function AppContent() {
  const { activeTab } = useK3L();

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'laporan':
        return <ReportsView />;
      case 'bahaya':
        return <HazardsView />;
      case 'peralatan':
        return <EquipmentApdView />;
      case 'sop':
        return <SopView />;
      case 'edukasi':
        return <EducationView />;
      default:
        return <DashboardView />;
    }
  };

  return <Layout>{renderView()}</Layout>;
}

export default function App() {
  return (
    <K3LProvider>
      <AppContent />
    </K3LProvider>
  );
}
