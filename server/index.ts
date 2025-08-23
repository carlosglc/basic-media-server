import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs-extra';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));

// Media interface
interface MediaFile {
  id: string;
  name: string;
  path: string;
  type: string;
  size: number;
  createdAt: Date;
  thumbnail?: string;
}

// Simple in-memory storage for scanned files
let mediaLibrary: MediaFile[] = [];

// Configuration - directory to scan for media files
const MEDIA_DIRECTORIES = [
  'G:\\Series',
  'G:\\Movies'
];

// Supported video file extensions
const VIDEO_EXTENSIONS = ['.mp4', '.avi', '.mkv', '.mov', '.wmv', '.flv', '.webm', '.m4v'];

/**
 * Scan directory for media files
 */
async function scanMediaDirectory(directory: string): Promise<MediaFile[]> {
  const mediaFiles: MediaFile[] = [];
  
  try {
    if (!await fs.pathExists(directory)) {
      console.log(`Media directory does not exist: ${directory}`);
      return mediaFiles;
    }

    const files = await fs.readdir(directory, { withFileTypes: true });
    
    for (const file of files) {
      const fullPath = path.join(directory, file.name);
      
      if (file.isFile()) {
        const ext = path.extname(file.name).toLowerCase();
        
        if (VIDEO_EXTENSIONS.includes(ext)) {
          const stats = await fs.stat(fullPath);
          
          const mediaFile: MediaFile = {
            id: Buffer.from(fullPath).toString('base64'), // Simple ID generation
            name: file.name,
            path: fullPath,
            type: ext.substring(1), // Remove the dot
            size: stats.size,
            createdAt: stats.birthtime
          };

          
          
          mediaFiles.push(mediaFile);
        }
      } else if (file.isDirectory()) {
        // Recursively scan subdirectories
        const subDirectoryFiles = await scanMediaDirectory(fullPath);
        mediaFiles.push(...subDirectoryFiles);
      }
    }
  } catch (error) {
    console.error('Error scanning directory:', error);
  }
  
  return mediaFiles;
}

/**
 * Initialize media library by scanning the configured directories
 */
async function initializeMediaLibrary() {
  console.log(`Scanning media directories: ${MEDIA_DIRECTORIES.join(', ')}`);
  mediaLibrary = []; // Clear existing library
  
  for (const directory of MEDIA_DIRECTORIES) {
    console.log(`Scanning: ${directory}`);
    const files = await scanMediaDirectory(directory);
    mediaLibrary.push(...files);
  }
  
  console.log(`Found ${mediaLibrary.length} media files total`);
}

// API Routes

/**
 * Get all media files
 */
app.get('/api/media', (req, res) => {
  res.json({
    success: true,
    data: mediaLibrary,
    total: mediaLibrary.length
  });
});

/**
 * Get specific media file by ID
 */
app.get('/api/media/:id', (req, res) => {
  const { id } = req.params;
  const mediaFile = mediaLibrary.find(file => file.id === id);
  
  if (!mediaFile) {
    return res.status(404).json({
      success: false,
      error: 'Media file not found'
    });
  }
  
  res.json({
    success: true,
    data: mediaFile
  });
});

/**
 * Stream media file
 */
app.get('/api/stream/:id', async (req, res) => {
  const { id } = req.params;
  const mediaFile = mediaLibrary.find(file => file.id === id);
  
  if (!mediaFile) {
    return res.status(404).json({
      success: false,
      error: 'Media file not found'
    });
  }
  
  try {
    if (!await fs.pathExists(mediaFile.path)) {
      return res.status(404).json({
        success: false,
        error: 'Media file no longer exists on disk'
      });
    }

    const stat = await fs.stat(mediaFile.path);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      // Handle range requests for video streaming
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = (end - start) + 1;
      
      const file = fs.createReadStream(mediaFile.path, { start, end });
      const head = {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': `video/${mediaFile.type}`,
      };
      
      res.writeHead(206, head);
      file.pipe(res);
    } else {
      // Full file request
      const head = {
        'Content-Length': fileSize,
        'Content-Type': `video/${mediaFile.type}`,
      };
      
      res.writeHead(200, head);
      fs.createReadStream(mediaFile.path).pipe(res);
    }
  } catch (error) {
    console.error('Error streaming file:', error);
    res.status(500).json({
      success: false,
      error: 'Error streaming media file'
    });
  }
});

/**
 * Rescan media library
 */
app.post('/api/rescan', async (req, res) => {
  try {
    console.log('Rescanning media library...');
    await initializeMediaLibrary();
    res.json({
      success: true,
      message: 'Media library rescanned successfully',
      total: mediaLibrary.length
    });
  } catch (error) {
    console.error('Error rescanning library:', error);
    res.status(500).json({
      success: false,
      error: 'Error rescanning media library'
    });
  }
});

/**
 * Get server status
 */
app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'running',
      mediaDirectories: MEDIA_DIRECTORIES,
      totalFiles: mediaLibrary.length,
      uptime: process.uptime()
    }
  });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'dist', 'index.html'));
});

// Start server
app.listen(PORT, async () => {
  console.log(`Media server running on http://localhost:${PORT}`);
  console.log(`Media directories: ${MEDIA_DIRECTORIES.join(', ')}`);
  
  // Initialize media library on startup
  await initializeMediaLibrary();
  
  console.log('Server ready!');
});

export default app;
