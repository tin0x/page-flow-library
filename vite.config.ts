import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import svgr from 'vite-plugin-svgr';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), ViteImageOptimizer(), svgr(), babel({ presets: [reactCompilerPreset()] })],
  resolve: {
    alias: {
      '@app': path.resolve(process.cwd(), './src/1_app'),
      '@pages': path.resolve(process.cwd(), './src/2_pages'),
      '@widgets': path.resolve(process.cwd(), './src/3_widgets'),
      '@features': path.resolve(process.cwd(), './src/4_features'),
      '@entities': path.resolve(process.cwd(), './src/5_entities'),
      '@shared': path.resolve(process.cwd(), './src/6_shared'),
    },
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },
});
