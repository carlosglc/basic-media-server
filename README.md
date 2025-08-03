# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# 🎬 Basic Media Server

A simple media server built with Node.js and React to understand the fundamentals of media streaming and management. This project serves as a learning foundation before contributing to more complex projects like Jellyfin.

## 🚀 Features

- **📁 Automatic Media Scanning** - Recursively scans directories for video files
- **🎥 Video Streaming** - HTTP range request support for smooth playback
- **🌐 Web Interface** - React-based responsive UI for browsing and playing media
- **📊 Real-time Status** - Server status, uptime, and library statistics
- **🔄 Library Management** - Manual rescan functionality
- **📱 Responsive Design** - Works on desktop and mobile devices

## 🛠️ Tech Stack

### Backend
- **Node.js** with **TypeScript**
- **Express.js** for REST API
- **fs-extra** for file system operations
- **cors** for cross-origin requests

### Frontend
- **React 19** with **TypeScript**
- **Vite** for fast development and building
- **CSS3** with modern features (backdrop-filter, grid, flexbox)

## 📋 Prerequisites

- Node.js 22.2.0 or higher
- npm (comes with Node.js)
- Video files in a local directory

## 🏃‍♂️ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Media Directory
The server defaults to scanning `C:\Users\Carlos\Videos`. To use a different directory, set the `MEDIA_DIR` environment variable:

```bash
# Windows
set MEDIA_DIR=C:\Path\To\Your\Videos

# Linux/Mac
export MEDIA_DIR=/path/to/your/videos
```

### 3. Run Development Mode
```bash
# Run both frontend and backend simultaneously
npm run dev:full
```

This starts:
- Frontend development server on http://localhost:5173
- Backend API server on http://localhost:3001

### 4. Run Production Mode
```bash
# Build and start production server
npm start
```

Access the application at http://localhost:3001

## 📁 Project Structure

```
media-server/
├── server/
│   └── index.ts          # Express.js backend server
├── src/
│   ├── App.tsx           # Main React component
│   ├── App.css           # Styling
│   └── main.tsx          # React entry point
├── .github/
│   └── copilot-instructions.md
├── package.json
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/media` | List all media files |
| GET | `/api/media/:id` | Get specific media file details |
| GET | `/api/stream/:id` | Stream media file (supports range requests) |
| POST | `/api/rescan` | Rescan media library |
| GET | `/api/status` | Get server status and statistics |

## 🎯 Supported File Types

- **Video**: .mp4, .avi, .mkv, .mov, .wmv, .flv, .webm, .m4v

## 🌟 Key Learning Concepts

This project demonstrates:

1. **File System Operations** - Recursive directory scanning
2. **HTTP Streaming** - Range request handling for video files
3. **REST API Design** - RESTful endpoints with proper status codes
4. **React State Management** - useState and useEffect hooks
5. **TypeScript Integration** - Type safety for both frontend and backend
6. **Modern CSS** - Grid layouts, flexbox, and backdrop filters
7. **Error Handling** - Graceful error states and user feedback

## 🛠️ Development Scripts

```bash
# Frontend development (Vite dev server)
npm run dev

# Backend development (TSX with hot reload)
npm run server

# Run both frontend and backend
npm run dev:full

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🔧 Configuration

### Environment Variables
- `MEDIA_DIR` - Path to media directory (default: C:\Users\Carlos\Videos)
- `PORT` - Server port (default: 3001)

### Customization
- Edit `server/index.ts` to modify API behavior
- Edit `src/App.tsx` to customize the frontend
- Update `VIDEO_EXTENSIONS` array to support additional file types

## 🚦 Usage

1. **Scan Media**: The server automatically scans your media directory on startup
2. **Browse Files**: Use the web interface to browse your media library
3. **Play Videos**: Click the "Play" button to stream videos in the browser
4. **Rescan Library**: Use the "Rescan" button to refresh your media library
5. **Monitor Status**: View real-time server statistics in the header

## 🎓 Next Steps

This basic media server provides a foundation for understanding:
- How media servers scan and organize files
- How HTTP streaming works with range requests
- How to build responsive web interfaces for media
- How to structure a full-stack TypeScript application

Consider exploring:
- **Metadata Extraction** - Using libraries like node-ffmpeg
- **Thumbnail Generation** - Creating video previews
- **Database Integration** - Storing metadata in SQLite/PostgreSQL
- **User Authentication** - Adding login and user management
- **Transcoding** - Converting videos to different formats
- **Subtitle Support** - Parsing and displaying subtitle files

## 📝 License

This project is for educational purposes and learning media server development concepts.

## 🤝 Contributing to Jellyfin

After understanding these concepts, you'll be better prepared to contribute to [Jellyfin](https://github.com/jellyfin/jellyfin), a more comprehensive media server solution.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
