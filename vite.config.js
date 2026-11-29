import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  server: {
    middlewares: [
      {
        apply: 'serve',
        async handle(req, res, next) {
          if (req.url.startsWith('/photo/')) {
            const photoPath = decodeURIComponent(req.url.replace('/photo/', ''));
            const fullPath = path.join(process.cwd(), 'src/assets/photos', photoPath);
            
            try {
              const stat = fs.statSync(fullPath);
              if (stat.isFile()) {
                const content = fs.readFileSync(fullPath);
                res.setHeader('Content-Type', 'image/jpeg');
                res.end(content);
                return;
              }
            } catch (e) {
              // File not found
            }
          }
          next();
        }
      }
    ]
  }
})
