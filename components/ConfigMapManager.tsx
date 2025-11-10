'use client';

import { useState } from 'react';
import { Plus, Trash2, Edit, Eye } from 'lucide-react';

export default function ConfigMapManager() {
  const [configMaps, setConfigMaps] = useState([
    { name: 'app-config', namespace: 'default', keys: 3, age: '5d' },
    { name: 'database-config', namespace: 'production', keys: 2, age: '10d' },
    { name: 'api-settings', namespace: 'default', keys: 5, age: '2d' },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedConfigMap, setSelectedConfigMap] = useState<any>(null);
  const [newConfigMap, setNewConfigMap] = useState({
    name: '',
    namespace: 'default',
    data: '{}',
  });

  const mockData = {
    'app-config': {
      'API_URL': 'https://api.example.com',
      'MAX_RETRIES': '3',
      'TIMEOUT': '30000',
    },
    'database-config': {
      'DB_HOST': 'postgres.production.svc.cluster.local',
      'DB_PORT': '5432',
    },
    'api-settings': {
      'RATE_LIMIT': '100',
      'CACHE_TTL': '3600',
      'LOG_LEVEL': 'info',
      'ENABLE_CORS': 'true',
      'API_VERSION': 'v1',
    },
  };

  const handleCreate = () => {
    if (newConfigMap.name) {
      try {
        const data = JSON.parse(newConfigMap.data);
        setConfigMaps([...configMaps, {
          name: newConfigMap.name,
          namespace: newConfigMap.namespace,
          keys: Object.keys(data).length,
          age: '0m',
        }]);
        setShowCreateModal(false);
        setNewConfigMap({ name: '', namespace: 'default', data: '{}' });
      } catch (e) {
        alert('Invalid JSON format');
      }
    }
  };

  const handleDelete = (name: string) => {
    setConfigMaps(configMaps.filter(c => c.name !== name));
  };

  const handleView = (configMap: any) => {
    setSelectedConfigMap(configMap);
    setShowViewModal(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">ConfigMaps</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create ConfigMap</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Namespace</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Keys</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {configMaps.map((configMap) => (
              <tr key={configMap.name} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{configMap.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{configMap.namespace}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{configMap.keys}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{configMap.age}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleView(configMap)}
                      className="p-2 hover:bg-gray-200 rounded"
                      title="View"
                    >
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded" title="Edit">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(configMap.name)}
                      className="p-2 hover:bg-red-100 rounded"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Create ConfigMap</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={newConfigMap.name}
                  onChange={(e) => setNewConfigMap({ ...newConfigMap, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="my-config"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Namespace</label>
                <input
                  type="text"
                  value={newConfigMap.namespace}
                  onChange={(e) => setNewConfigMap({ ...newConfigMap, namespace: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Data (JSON)</label>
                <textarea
                  value={newConfigMap.data}
                  onChange={(e) => setNewConfigMap({ ...newConfigMap, data: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  rows={10}
                  placeholder='{"KEY": "value"}'
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={handleCreate}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showViewModal && selectedConfigMap && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">ConfigMap: {selectedConfigMap.name}</h2>
            <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left py-2 px-3 text-sm font-medium text-gray-700">Key</th>
                    <th className="text-left py-2 px-3 text-sm font-medium text-gray-700">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(mockData[selectedConfigMap.name as keyof typeof mockData] || {}).map(([key, value]) => (
                    <tr key={key} className="border-b border-gray-200">
                      <td className="py-2 px-3 text-sm font-mono text-gray-900">{key}</td>
                      <td className="py-2 px-3 text-sm font-mono text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              onClick={() => setShowViewModal(false)}
              className="mt-6 w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
