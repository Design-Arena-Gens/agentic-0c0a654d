'use client';

import { useState } from 'react';
import { Plus, Play, Pause, Trash2, RefreshCw, Edit } from 'lucide-react';

export default function DeploymentManager() {
  const [deployments, setDeployments] = useState([
    { name: 'web-app', namespace: 'default', replicas: 3, ready: 3, image: 'nginx:latest', status: 'Running' },
    { name: 'api-server', namespace: 'default', replicas: 5, ready: 5, image: 'node:18', status: 'Running' },
    { name: 'worker', namespace: 'default', replicas: 2, ready: 1, image: 'python:3.11', status: 'Degraded' },
    { name: 'database', namespace: 'production', replicas: 1, ready: 1, image: 'postgres:15', status: 'Running' },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newDeployment, setNewDeployment] = useState({
    name: '',
    namespace: 'default',
    image: '',
    replicas: 1,
    port: 80,
  });

  const handleCreate = () => {
    if (newDeployment.name && newDeployment.image) {
      setDeployments([...deployments, {
        ...newDeployment,
        ready: newDeployment.replicas,
        status: 'Running',
      }]);
      setShowCreateModal(false);
      setNewDeployment({ name: '', namespace: 'default', image: '', replicas: 1, port: 80 });
    }
  };

  const handleDelete = (name: string) => {
    setDeployments(deployments.filter(d => d.name !== name));
  };

  const handleScale = (name: string, delta: number) => {
    setDeployments(deployments.map(d =>
      d.name === name ? { ...d, replicas: Math.max(0, d.replicas + delta) } : d
    ));
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Deployments</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create Deployment</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Namespace</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Replicas</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {deployments.map((deployment) => (
              <tr key={deployment.name} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{deployment.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{deployment.namespace}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{deployment.image}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleScale(deployment.name, -1)}
                      className="p-1 hover:bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span>{deployment.ready}/{deployment.replicas}</span>
                    <button
                      onClick={() => handleScale(deployment.name, 1)}
                      className="p-1 hover:bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    deployment.status === 'Running' ? 'bg-green-100 text-green-800' :
                    deployment.status === 'Degraded' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {deployment.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-200 rounded" title="Restart">
                      <RefreshCw className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded" title="Edit">
                      <Edit className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(deployment.name)}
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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Deployment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={newDeployment.name}
                  onChange={(e) => setNewDeployment({ ...newDeployment, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="my-app"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Namespace</label>
                <input
                  type="text"
                  value={newDeployment.namespace}
                  onChange={(e) => setNewDeployment({ ...newDeployment, namespace: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image</label>
                <input
                  type="text"
                  value={newDeployment.image}
                  onChange={(e) => setNewDeployment({ ...newDeployment, image: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="nginx:latest"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Replicas</label>
                <input
                  type="number"
                  value={newDeployment.replicas}
                  onChange={(e) => setNewDeployment({ ...newDeployment, replicas: parseInt(e.target.value) || 1 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Port</label>
                <input
                  type="number"
                  value={newDeployment.port}
                  onChange={(e) => setNewDeployment({ ...newDeployment, port: parseInt(e.target.value) || 80 })}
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
