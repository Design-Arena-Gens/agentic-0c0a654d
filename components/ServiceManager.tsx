'use client';

import { useState } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';

export default function ServiceManager() {
  const [services, setServices] = useState([
    { name: 'web-app', namespace: 'default', type: 'ClusterIP', clusterIP: '10.0.1.42', ports: '80/TCP', age: '2d' },
    { name: 'api-server', namespace: 'default', type: 'NodePort', clusterIP: '10.0.1.43', ports: '8080:30080/TCP', age: '5d' },
    { name: 'database', namespace: 'production', type: 'ClusterIP', clusterIP: '10.0.2.10', ports: '5432/TCP', age: '10d' },
    { name: 'frontend', namespace: 'default', type: 'LoadBalancer', clusterIP: '10.0.1.44', ports: '443/TCP', age: '3d' },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newService, setNewService] = useState({
    name: '',
    namespace: 'default',
    type: 'ClusterIP',
    port: 80,
    targetPort: 80,
  });

  const handleCreate = () => {
    if (newService.name) {
      setServices([...services, {
        name: newService.name,
        namespace: newService.namespace,
        type: newService.type,
        clusterIP: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        ports: `${newService.port}:${newService.targetPort}/TCP`,
        age: '0m',
      }]);
      setShowCreateModal(false);
      setNewService({ name: '', namespace: 'default', type: 'ClusterIP', port: 80, targetPort: 80 });
    }
  };

  const handleDelete = (name: string) => {
    setServices(services.filter(s => s.name !== name));
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Services</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create Service</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Namespace</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cluster IP</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ports</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {services.map((service) => (
              <tr key={service.name} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{service.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{service.namespace}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    service.type === 'LoadBalancer' ? 'bg-purple-100 text-purple-800' :
                    service.type === 'NodePort' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {service.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 font-mono">{service.clusterIP}</td>
                <td className="px-6 py-4 text-sm text-gray-600 font-mono">{service.ports}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{service.age}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-200 rounded" title="Edit">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(service.name)}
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
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Service</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={newService.name}
                  onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="my-service"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Namespace</label>
                <input
                  type="text"
                  value={newService.namespace}
                  onChange={(e) => setNewService({ ...newService, namespace: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={newService.type}
                  onChange={(e) => setNewService({ ...newService, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="ClusterIP">ClusterIP</option>
                  <option value="NodePort">NodePort</option>
                  <option value="LoadBalancer">LoadBalancer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Port</label>
                <input
                  type="number"
                  value={newService.port}
                  onChange={(e) => setNewService({ ...newService, port: parseInt(e.target.value) || 80 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Port</label>
                <input
                  type="number"
                  value={newService.targetPort}
                  onChange={(e) => setNewService({ ...newService, targetPort: parseInt(e.target.value) || 80 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
    </div>
  );
}
