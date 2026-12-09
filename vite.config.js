import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import contactHandler from './api/contact.js';

function localApiMiddleware() {
  return {
    name: 'local-api-contact-middleware',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      for (const [k, v] of Object.entries(env)) {
        if (!process.env[k]) {
          process.env[k] = v;
        }
      }

      server.middlewares.use('/api/contact', (req, res) => {
        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', async () => {
          req.body = raw;
          const wrappedRes = {
            status(code) {
              res.statusCode = code;
              return this;
            },
            json(payload) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
              return this;
            },
            end(body = '') {
              res.end(body);
              return this;
            },
          };
          await contactHandler(req, wrappedRes);
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiMiddleware()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'motion-vendor': ['framer-motion'],
          'ui-vendor': ['lucide-react', 'react-icons', 'react-scroll'],
        },
      },
    },
  },
});
