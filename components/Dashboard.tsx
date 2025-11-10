'use client';

import { useState, useEffect } from 'react';
import { Activity, Cpu, HardDrive, Network, AlertCircle } from 'lucide-react';

interface DashboardProps {
  clusterConnected: boolean;
}

export default function Dashboard({ clusterConnected }: DashboardProps) {
  const [stats, setStats] = useState({
    nodes: 3,
    pods: 42,
    deployments: 12,
    services: 18,
    cpuUsage: 65,
    memoryUsage: 72,
    storageUsage: 45,
  });

  const [recentEvents, setRecentEvents] = useState([
    { type: 'success', message: 'Deployment "web-app" scaled to 5 replicas', time: '2 min ago' },
    { type: 'warning', message: 'Pod "api-server-3" restarted', time: '5 min ago' },
    { type: 'info', message: 'Service "database" created', time: '10 min ago' },
    { type: 'success', message: 'ConfigMap "app-config" updated', time: '15 min ago' },
  ]);

  useEffect(() => {
    if (clusterConnected) {
      const interval = setInterval(() => {
        setStats(prev => ({
          ...prev,
          cpuUsage: Math.min(100, Math.max(20, prev.cpuUsage + (Math.random() - 0.5) * 10)),
          memoryUsage: Math.min(100, Math.max(30, prev.memoryUsage + (Math.random() - 0.5) * 8)),
        }));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [clusterConnected]);

  const StatCard = ({ icon: Icon, label, value, color }: any) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  const ResourceBar = ({ label, value, icon: Icon }: any) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <Icon className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-900">{label}</span>
        </div>
        <span className="text-2xl font-bold text-gray-900">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div
          className={`h-3 rounded-full transition-all duration-500 ${
            value > 80 ? 'bg-red-500' : value > 60 ? 'bg-yellow-500' : 'bg-green-500'
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );

  if (!clusterConnected) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Cluster Connected</h2>
          <p className="text-gray-600 mb-6">
            Please configure your cluster connection to view the dashboard
          </p>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Configure Cluster
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cluster Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={Activity} label="Nodes" value={stats.nodes} color="bg-blue-500" />
        <StatCard icon={Activity} label="Pods" value={stats.pods} color="bg-green-500" />
        <StatCard icon={Activity} label="Deployments" value={stats.deployments} color="bg-purple-500" />
        <StatCard icon={Activity} label="Services" value={stats.services} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <ResourceBar icon={Cpu} label="CPU Usage" value={Math.round(stats.cpuUsage)} />
        <ResourceBar icon={Activity} label="Memory Usage" value={Math.round(stats.memoryUsage)} />
        <ResourceBar icon={HardDrive} label="Storage Usage" value={stats.storageUsage} />
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Events</h2>
        <div className="space-y-3">
          {recentEvents.map((event, idx) => (
            <div key={idx} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                event.type === 'success' ? 'bg-green-500' :
                event.type === 'warning' ? 'bg-yellow-500' :
                'bg-blue-500'
              }`} />
              <div className="flex-1">
                <p className="text-gray-900">{event.message}</p>
                <p className="text-sm text-gray-500 mt-1">{event.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
