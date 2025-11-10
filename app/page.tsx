'use client';

import { useState } from 'react';
import Dashboard from '@/components/Dashboard';
import Sidebar from '@/components/Sidebar';
import DeploymentManager from '@/components/DeploymentManager';
import PodManager from '@/components/PodManager';
import ServiceManager from '@/components/ServiceManager';
import ConfigMapManager from '@/components/ConfigMapManager';
import ClusterConfig from '@/components/ClusterConfig';

export default function Home() {
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [clusterConnected, setClusterConnected] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard clusterConnected={clusterConnected} />;
      case 'deployments':
        return <DeploymentManager />;
      case 'pods':
        return <PodManager />;
      case 'services':
        return <ServiceManager />;
      case 'configmaps':
        return <ConfigMapManager />;
      case 'config':
        return <ClusterConfig onConnect={() => setClusterConnected(true)} />;
      default:
        return <Dashboard clusterConnected={clusterConnected} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} clusterConnected={clusterConnected} />
      <main className="flex-1 overflow-auto">
        {renderView()}
      </main>
    </div>
  );
}
