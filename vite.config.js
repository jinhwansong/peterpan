import { createServer, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

export default defineConfig({
  build: {
    rollupOptions: { input: { home: resolve('index.html'), guide: resolve('guide/index.html') } }
  },
  plugins: [
    react(),
    {
      name: 'render-public-home',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        async handler(html, context) {
          if (context.filename !== resolve('index.html') && context.path !== '/index.html') return html;
          const server = await createServer({
            configFile: false, appType: 'custom',
            server: { middlewareMode: true, hmr: false, watch: null },
            optimizeDeps: { noDiscovery: true }
          });
          try {
            const { default: Game } = await server.ssrLoadModule('/src/SituationGame.jsx');
            const home = renderToString(createElement(Game));
            const root = '<div id="root"></div>';
            if (!html.includes(root)) throw new Error('Home page is missing its React root');
            return html.replace(root, () => `<div id="root">${home}</div>`);
          } finally {
            await server.close();
          }
        }
      }
    }
  ]
});
