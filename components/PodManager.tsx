'use client';

import { useState } from 'react';
import { Terminal, Trash2, RefreshCw, Eye } from 'lucide-react';

export default function PodManager() {
  const [pods, setPods] = useState([
    { name: 'web-app-7d8f9c-abc12', namespace: 'default', status: 'Running', restarts: 0, age: '2d', node: 'node-1' },
    { name: 'web-app-7d8f9c-def34', namespace: 'default', status: 'Running', restarts: 0, age: '2d', node: 'node-2' },
    { name: 'api-server-5f6g7h-ghi56', namespace: 'default', status: 'Running', restarts: 1, age: '5d', node: 'node-1' },
    { name: 'worker-3a4b5c-jkl78', namespace: 'default', status: 'Pending', restarts: 0, age: '1h', node: 'node-3' },
    { name: 'database-1x2y3z-mno90', namespace: 'production', status: 'Running', restarts: 0, age: '10d', node: 'node-2' },
  ]);

  const [selectedPod, setSelectedPod] = useState<string | null>(null);
  const [showLogs, setShowLogs] = useState(false);

  const mockLogs = [
    '[2025-11-10 10:23:45] INFO: Server started on port 3000',
    '[2025-11-10 10:23:46] INFO: Database connection established',
    '[2025-11-10 10:24:12] INFO: GET /api/health - 200 OK',
    '[2025-11-10 10:24:15] INFO: GET /api/users - 200 OK',
    '[2025-11-10 10:24:18] WARN: High memory usage detected: 85%',
    '[2025-11-10 10:24:20] INFO: POST /api/data - 201 Created',
  ];

  const handleDelete = (name: string) => {
    setPods(pods.filter(p => p.name !== name));
  };

  const handleViewLogs = (name: string) => {
    setSelectedPod(name);
    setShowLogs(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Pods</h1>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <RefreshCw className="w-5 h-5" />
          <span>Refresh</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Namespace</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Restarts</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Node</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {pods.map((pod) => (
              <tr key={pod.name} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{pod.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{pod.namespace}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    pod.status === 'Running' ? 'bg-green-100 text-green-800' :
                    pod.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {pod.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{pod.restarts}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{pod.age}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{pod.node}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleViewLogs(pod.name)}
                      className="p-2 hover:bg-gray-200 rounded"
                      title="View Logs"
                    >
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded" title="Exec Shell">
                      <Terminal className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDelete(pod.name)}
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

      {showLogs && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Pod Logs: {selectedPod}</h2>
              <button
                onClick={() => setShowLogs(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-auto flex-1">
              {mockLogs.map((log, idx) => (
                <div key={idx} className="mb-1">{log}</div>
              ))}
            </div>
            <button
              onClick={() => setShowLogs(false)}
              className="mt-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
