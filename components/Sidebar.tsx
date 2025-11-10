import { Server, Boxes, Container, Network, FileCode, Settings, Activity } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  clusterConnected: boolean;
}

export default function Sidebar({ activeView, onViewChange, clusterConnected }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: Activity, label: 'Dashboard' },
    { id: 'deployments', icon: Boxes, label: 'Deployments' },
    { id: 'pods', icon: Container, label: 'Pods' },
    { id: 'services', icon: Network, label: 'Services' },
    { id: 'configmaps', icon: FileCode, label: 'ConfigMaps' },
    { id: 'config', icon: Settings, label: 'Cluster Config' },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <Server className="w-8 h-8 text-blue-400" />
          <div>
            <h1 className="text-xl font-bold">K8s Manager</h1>
            <div className="flex items-center mt-1">
              <div className={`w-2 h-2 rounded-full mr-2 ${clusterConnected ? 'bg-green-400' : 'bg-red-400'}`} />
              <span className="text-xs text-gray-400">
                {clusterConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800 text-xs text-gray-400">
        <p>v1.0.0</p>
        <p className="mt-1">On-Premise K8s Platform</p>
      </div>
    </div>
  );
}
