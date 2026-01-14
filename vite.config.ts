import { defineConfig } from 'vite';

export default defineConfig({
  ssr: {
    external: ['react', 'react-dom', 'rehackt']
  },
  optimizeDeps: {
    include: ['@apollo/client'],
    exclude: ["rehackt"]
  }
});
