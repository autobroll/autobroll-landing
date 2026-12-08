import { createServer, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

function prerenderHome() {
  const placeholder = '<!-- homepage -->';
  let devServer;
  let root;
  let mode;

  return {
    name: 'prerender-home',
    configResolved(config) {
      ({ root, mode } = config);
    },
    configureServer(server) {
      devServer = server;
    },
    transformIndexHtml: {
      order: 'post',
      async handler(html) {
        if (!html.includes(placeholder)) return html;

        const server = devServer ?? await createServer({
          configFile: false,
          root,
          mode,
          appType: 'custom',
          esbuild: { jsx: 'automatic' },
          optimizeDeps: { noDiscovery: true },
          server: { middlewareMode: true, watch: null, ws: false },
        });

        try {
          const { renderHome } = await server.ssrLoadModule('/src/render-home.jsx');
          const markup = renderHome();
          return html.replace(placeholder, () => markup);
        } finally {
          if (!devServer) await server.close();
        }
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), prerenderHome()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        aiBrollGenerator: resolve(process.cwd(), 'ai-b-roll-generator/index.html'),
        facelessVideoEditor: resolve(process.cwd(), 'faceless-video-editor/index.html'),
        automaticCaptions: resolve(process.cwd(), 'automatic-captions/index.html'),
        agencyVideoEditor: resolve(process.cwd(), 'ai-video-editor-for-agencies/index.html'),
        affiliate: resolve(process.cwd(), 'affiliate/index.html'),
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5174,
  },
});
