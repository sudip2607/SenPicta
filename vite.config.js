import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Serves /api/contact locally using the same handler Vercel runs in production.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      Object.assign(process.env, loadEnv('development', process.cwd(), ''));
      server.middlewares.use('/api/contact', async (req, res) => {
        let raw = '';
        for await (const chunk of req) raw += chunk;
        req.body = raw;
        res.status = (code) => { res.statusCode = code; return res; };
        res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
        const { default: handler } = await server.ssrLoadModule('/api/contact.js');
        await handler(req, res);
      });
      server.middlewares.use('/api/visitor-region', async (req, res) => {
        res.status = (code) => { res.statusCode = code; return res; };
        res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
        const { default: handler } = await server.ssrLoadModule('/api/visitor-region.js');
        await handler(req, res);
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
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
