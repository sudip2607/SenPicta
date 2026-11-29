import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Serve photos from symlinked photos directory
app.use('/photo/', (req, res, next) => {
  const photoPath = decodeURIComponent(req.path.replace(/^\//, ''));
  const fullPath = path.join(__dirname, 'src/assets/photos', photoPath);
  
  // Security: Prevent directory traversal
  const resolvedPath = path.resolve(fullPath);
  const baseDir = path.resolve(path.join(__dirname, 'src/assets/photos'));
  
  if (!resolvedPath.startsWith(baseDir)) {
    return res.status(403).send('Forbidden');
  }
  
  // Try to serve the file
  try {
    if (fs.existsSync(fullPath)) {
      return res.sendFile(fullPath);
    }
  } catch (e) {
    console.error('Error serving file:', e);
  }
  
  res.status(404).send('Photo not found');
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`📸 Photo server running on http://localhost:${PORT}/photo/`);
});
