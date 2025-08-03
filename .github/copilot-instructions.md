<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Basic Media Server - Copilot Instructions

This is a basic media server project built with:
- **Backend**: Node.js + Express.js + TypeScript for API and streaming
- **Frontend**: React + TypeScript + Vite for the web interface
- **Purpose**: Learning media server fundamentals before contributing to Jellyfin

## Project Structure
- `server/` - Express.js backend with media scanning and streaming APIs
- `src/` - React frontend for browsing and playing media files
- Media files are scanned from a configurable directory (default: C:\Users\Carlos\Videos)

## Key Features
- File system scanning for video files (.mp4, .avi, .mkv, etc.)
- REST API for media metadata and streaming
- React-based web interface with responsive design
- Video streaming with range request support
- Real-time server status and library management

## Development Guidelines
- Use TypeScript for type safety
- Follow RESTful API conventions
- Implement proper error handling
- Focus on learning core media server concepts
- Keep the codebase simple and well-documented

## API Endpoints
- `GET /api/media` - List all media files
- `GET /api/media/:id` - Get specific media file details
- `GET /api/stream/:id` - Stream media file with range support
- `POST /api/rescan` - Rescan media library
- `GET /api/status` - Get server status

When suggesting code improvements, focus on:
1. Performance optimizations for file scanning
2. Better error handling and user feedback
3. Enhanced streaming capabilities
4. Improved UI/UX for media browsing
5. Code organization and maintainability
