import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.abner.my.id',
  output: 'static',
  integrations: [react(), sitemap()],
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwind()],
    build: {
      sourcemap: true,
      chunkSizeWarningLimit: 1000,
    },
  },
});
