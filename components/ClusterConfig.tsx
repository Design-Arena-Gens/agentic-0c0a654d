'use client';

import { useState } from 'react';
import { Server, CheckCircle, XCircle } from 'lucide-react';

interface ClusterConfigProps {
  onConnect: () => void;
}

export default function ClusterConfig({ onConnect }: ClusterConfigProps) {
  const [config, setConfig] = useState({
    apiServer: '',
    token: '',
    namespace: 'default',
    skipTLSVerify: false,
  });

  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'success' | 'error'>('idle');

  const handleConnect = () => {
    setConnectionStatus('connecting');

    // Simulate connection
    setTimeout(() => {
      if (config.apiServer && config.token) {
        setConnectionStatus('success');
        onConnect();
      } else {
        setConnectionStatus('error');
      }
    }, 2000);
  };

  const handleTestConnection = () => {
    if (config.apiServer) {
      alert('Demo mode: Connection would be tested with provided credentials');
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cluster Configuration</h1>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex items-center space-x-3 mb-6">
            <Server className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Kubernetes Cluster</h2>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                API Server URL
              </label>
              <input
                type="text"
                value={config.apiServer}
                onChange={(e) => setConfig({ ...config, apiServer: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://kubernetes.default.svc"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Service Account Token
              </label>
              <textarea
                value={config.token}
                onChange={(e) => setConfig({ ...config, token: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                rows={4}
                placeholder="eyJhbGciOiJSUzI1NiIsImtpZCI6..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Namespace
              </label>
              <input
                type="text"
                value={config.namespace}
                onChange={(e) => setConfig({ ...config, namespace: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="default"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="skipTLS"
                checked={config.skipTLSVerify}
                onChange={(e) => setConfig({ ...config, skipTLSVerify: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="skipTLS" className="ml-2 text-sm text-gray-700">
                Skip TLS verification (not recommended for production)
              </label>
            </div>
          </div>

          {connectionStatus !== 'idle' && (
            <div className={`mt-6 p-4 rounded-lg flex items-center space-x-3 ${
              connectionStatus === 'success' ? 'bg-green-50 text-green-800' :
              connectionStatus === 'error' ? 'bg-red-50 text-red-800' :
              'bg-blue-50 text-blue-800'
            }`}>
              {connectionStatus === 'success' ? (
                <CheckCircle className="w-5 h-5" />
              ) : connectionStatus === 'error' ? (
                <XCircle className="w-5 h-5" />
              ) : null}
              <span className="font-medium">
                {connectionStatus === 'connecting' && 'Connecting to cluster...'}
                {connectionStatus === 'success' && 'Successfully connected to cluster!'}
                {connectionStatus === 'error' && 'Failed to connect. Please check your credentials.'}
              </span>
            </div>
          )}

          <div className="flex space-x-3 mt-8">
            <button
              onClick={handleConnect}
              disabled={connectionStatus === 'connecting'}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {connectionStatus === 'connecting' ? 'Connecting...' : 'Connect to Cluster'}
            </button>
            <button
              onClick={handleTestConnection}
              className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Test Connection
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Quick Setup</h3>
            <p className="text-sm text-blue-800 mb-3">
              For demo purposes, you can connect with default in-cluster credentials:
            </p>
            <button
              onClick={() => {
                setConfig({
                  apiServer: 'https://kubernetes.default.svc',
                  token: 'demo-token-12345',
                  namespace: 'default',
                  skipTLSVerify: true,
                });
                setTimeout(() => {
                  setConnectionStatus('success');
                  onConnect();
                }, 1000);
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
            >
              Use Demo Configuration
            </button>
          </div>
        </div>

        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-medium text-yellow-900 mb-2">Security Note</h3>
          <p className="text-sm text-yellow-800">
            This is a demonstration platform. In production, ensure you:
          </p>
          <ul className="list-disc list-inside text-sm text-yellow-800 mt-2 space-y-1">
            <li>Use RBAC with minimal required permissions</li>
            <li>Enable TLS verification</li>
            <li>Store credentials securely (e.g., Kubernetes Secrets)</li>
            <li>Implement proper authentication and authorization</li>
            <li>Use network policies to restrict access</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
