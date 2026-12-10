import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5050',
        changeOrigin: true,
      },
    },
  },
  ...(isSsrBuild
    ? {}
    : {
        build: {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
                if (id.includes('node_modules/react')) return 'vendor-react';
                if (id.includes('/src/data/')) return 'studio-catalogue';
              },
            },
          },
        },
      }),
}));
