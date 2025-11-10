# K8s Manager - Kubernetes Deployment Platform

A comprehensive web-based platform for managing on-premise Kubernetes clusters with an intuitive UI.

## Features

- **Dashboard**: Real-time cluster metrics and resource monitoring
- **Deployment Management**: Create, scale, update, and delete deployments
- **Pod Management**: View, monitor, and manage pods with log viewing
- **Service Management**: Create and manage Kubernetes services (ClusterIP, NodePort, LoadBalancer)
- **ConfigMap Management**: Create and manage configuration data
- **Cluster Configuration**: Connect to multiple Kubernetes clusters

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Kubernetes Client** - Cluster interaction

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Access to a Kubernetes cluster
- kubectl configured (optional)

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Connecting to a Cluster

1. Navigate to "Cluster Config" in the sidebar
2. Enter your Kubernetes API server URL
3. Provide a service account token with appropriate permissions
4. Click "Connect to Cluster"

For demo purposes, use the "Use Demo Configuration" button.

## Production Deployment

This application can be deployed to Vercel, AWS, or any Node.js hosting platform.

### Vercel Deployment

```bash
vercel deploy --prod
```

### Environment Variables

No environment variables required for demo mode. For production:

- `K8S_API_SERVER` - Kubernetes API server URL
- `K8S_TOKEN` - Service account token
- `K8S_NAMESPACE` - Default namespace

## Security Considerations

⚠️ **Important**: This is a demonstration platform. For production use:

- Implement proper authentication (OAuth, OIDC, etc.)
- Use RBAC with minimal required permissions
- Enable TLS verification
- Store credentials securely
- Implement rate limiting
- Add audit logging
- Use network policies

## Features Overview

### Dashboard
- Cluster resource metrics
- Pod, deployment, and service counts
- CPU, memory, and storage usage
- Recent event logs

### Deployment Manager
- Create new deployments with custom images
- Scale replicas up/down
- View deployment status
- Delete deployments

### Pod Manager
- View all pods across namespaces
- Check pod status and restarts
- View pod logs
- Execute shell commands (planned)

### Service Manager
- Create ClusterIP, NodePort, and LoadBalancer services
- Configure port mappings
- View service endpoints
- Delete services

### ConfigMap Manager
- Create configuration maps
- View key-value pairs
- Edit existing configs
- Delete config maps

## API Routes

The platform includes API routes for Kubernetes operations:

- `/api/deployments` - Deployment CRUD operations
- `/api/pods` - Pod management
- `/api/services` - Service management
- `/api/configmaps` - ConfigMap operations
- `/api/cluster` - Cluster information

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a PR.
