import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    outDir: path.resolve(__dirname, '../src/TeachMeMore.Web/wwwroot/react'),
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'TeachMeMoreReact',
      formats: ['es'],
      fileName: () => 'teachmemore-react.js'
    },
    rollupOptions: {
      output: {
        assetFileNames: 'teachmemore-react.[ext]'
      }
    }
  }
});
