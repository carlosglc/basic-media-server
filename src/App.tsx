import { useState, useEffect } from 'react'
import './App.css'

// Types
interface MediaFile {
  id: string;
  name: string;
  path: string;
  type: string;
  size: number;
  createdAt: string;
  thumbnail?: string;
}

interface ServerStatus {
  status: string;
  mediaDirectories: string[];
  totalFiles: number;
  uptime: number;
}

function App() {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = 'http://localhost:3001/api';

  // Fetch server status
  const fetchServerStatus = async () => {
    try {
      const response = await fetch(`${API_BASE}/status`);
      const result = await response.json();
      if (result.success) {
        setServerStatus(result.data);
      }
    } catch (err) {
      console.error('Error fetching server status:', err);
    }
  };

  // Fetch media files
  const fetchMediaFiles = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/media`);
      const result = await response.json();
      
      if (result.success) {
        setMediaFiles(result.data);
        setError(null);
      } else {
        setError(result.error || 'Failed to fetch media files');
      }
    } catch (err) {
      setError('Cannot connect to media server. Make sure the server is running on port 3001.');
      console.error('Error fetching media files:', err);
    } finally {
      setLoading(false);
    }
  };

  // Rescan media library
  const rescanLibrary = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/rescan`, {
        method: 'POST'
      });
      const result = await response.json();
      
      if (result.success) {
        await fetchMediaFiles();
        await fetchServerStatus();
      } else {
        setError(result.error || 'Failed to rescan library');
      }
    } catch (err) {
      setError('Error rescanning library');
      console.error('Error rescanning library:', err);
    } finally {
      setLoading(false);
    }
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Format uptime
  const formatUptime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hours}h ${minutes}m ${secs}s`;
  };

  useEffect(() => {
    fetchServerStatus();
    fetchMediaFiles();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Basic Media Server</h1>
        {serverStatus && (
          <div className="server-status">
            <span className="status-dot"></span>
            Server Running | {serverStatus.totalFiles} files | Uptime: {formatUptime(serverStatus.uptime)}
          </div>
        )}
      </header>

      <main className="app-main">
        {error && (
          <div className="error-message">
            <h3>⚠️ Error</h3>
            <p>{error}</p>
            <button onClick={fetchMediaFiles} className="retry-button">
              Retry Connection
            </button>
          </div>
        )}

        <div className="controls">
          <button onClick={rescanLibrary} disabled={loading} className="rescan-button">
            {loading ? '🔄 Scanning...' : '🔄 Rescan Library'}
          </button>
          {serverStatus && (
            <div className="media-directory">
              📁 Scanning: {serverStatus.mediaDirectories.join(', ')}
            </div>
          )}
        </div>

        {loading && !error && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading media files...</p>
          </div>
        )}

        {!loading && !error && mediaFiles.length === 0 && (
          <div className="no-media">
            <h3>📭 No Media Files Found</h3>
            <p>No video files were found in the configured directories.</p>
            <p>Make sure you have video files in: <code>{serverStatus?.mediaDirectories.join(', ')}</code></p>
            <button onClick={rescanLibrary} className="rescan-button">
              🔄 Rescan Now
            </button>
          </div>
        )}

        {!loading && !error && mediaFiles.length > 0 && (
          <div className="media-grid">
            {mediaFiles.map((file) => (
              <div key={file.id} className="media-card">
                <div className="media-thumbnail">
                  🎥
                </div>
                <div className="media-info">
                  <h3 className="media-title">{file.name}</h3>
                  <p className="media-details">
                    Type: {file.type.toUpperCase()} | Size: {formatFileSize(file.size)}
                  </p>
                  <p className="media-date">
                    Added: {new Date(file.createdAt).toLocaleDateString()}
                  </p>
                  <button 
                    onClick={() => setSelectedFile(file)}
                    className="play-button"
                  >
                    ▶️ Play
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedFile && (
          <div className="video-player-modal" onClick={() => setSelectedFile(null)}>
            <div className="video-player-container" onClick={(e) => e.stopPropagation()}>
              <div className="video-player-header">
                <h3>{selectedFile.name}</h3>
                <button onClick={() => setSelectedFile(null)} className="close-button">
                  ❌😩
                </button>
              </div>
              <video 
                controls 
                autoPlay
                className="video-player"
                src={`${API_BASE}/stream/${selectedFile.id}`}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
