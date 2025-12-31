[![Try Free](https://img.shields.io/badge/Try%20Free-FalkorDB%20Cloud-FF8101?labelColor=FDE900&link=https://app.falkordb.cloud)](https://app.falkordb.cloud)
[![Dockerhub](https://img.shields.io/docker/pulls/falkordb/falkordb?label=Docker)](https://hub.docker.com/r/falkordb/falkordb/)
[![Discord](https://img.shields.io/discord/1146782921294884966?style=flat-square)](https://discord.com/invite/6M4QwDXn2w)

# Code-Graph Frontend

A Next.js based web interface for visualizing and exploring code graphs stored in FalkorDB.

![image](https://github.com/FalkorDB/code-graph/assets/753206/60f535ed-cf29-44b2-9005-721f11614803)

## Features

- **Code Visualization**: Interactive visualization of code structure and relationships
- **Multi-language Support**: Supports Python and Java source code analysis
- **Real-time Exploration**: Browse and query code graphs dynamically
- **Environment File Filtering**: Automatically skips `.venv` directories and `.env` files during analysis

## Getting Started

### Prerequisites

- Node.js v20.11.0 or higher
- npm v10.2.4 or higher
- Flask backend running on port 5000
- FalkorDB instance (local or cloud)

### Environment Configuration

Create a `.env.local` file in the frontend root directory:

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_SECURE_TOKEN=myCodeGraph
```

**Variables:**
- `NEXT_PUBLIC_BACKEND_URL` - Public URL of the Flask backend (client-side)
- `BACKEND_URL` - Server-side URL of the Flask backend
- `NEXT_PUBLIC_SECURE_TOKEN` - Authentication token (must match backend's `SECRET_TOKEN`)

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

The frontend will be available at `http://localhost:3000`

## Recent Modifications

### Version 1.0.1 - Environment File Filtering

- Updated backend analyzer to skip `.venv` directories during code parsing
- Updated backend analyzer to skip `.env` files during code parsing
- This improves performance and reduces unnecessary processing of virtual environments

### Environment Setup (December 2024)

- Added `NEXT_PUBLIC_SECURE_TOKEN` support for API authentication
- Configured `.env.local` file loading for development environment
- Improved error handling for missing backend configuration

## API Integration

The frontend communicates with the Flask backend at the URL specified in `BACKEND_URL`. 

Key endpoints:
- `GET /graph_entities` - Fetch graph entities
- `POST /analyze_folder` - Analyze a source code folder (requires bearer token)
- `POST /get_neighbors` - Get connected nodes in the graph

All requests require the `Authorization` header with the token value.

## Troubleshooting

### White Screen
- Ensure `.env.local` is properly configured with `BACKEND_URL` and `NEXT_PUBLIC_SECURE_TOKEN`
- Verify Flask backend is running on the configured port
- Check browser console for error messages

### Connection Refused
- Verify Flask backend is running: `ps aux | grep flask`
- Check that `NEXT_PUBLIC_BACKEND_URL` matches the backend's host and port
- Ensure firewall allows connections to the backend port

### Authentication Errors (401)
- Verify `NEXT_PUBLIC_SECURE_TOKEN` matches the backend's `SECRET_TOKEN`
- Both values should be identical for requests to succeed

## Documentation

See [SETUP.md](../SETUP.md) for complete step-by-step setup instructions from the beginning.

## License

[License information here]
