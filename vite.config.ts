import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        about: resolve(process.cwd(), 'about.html'),
        projects: resolve(process.cwd(), 'projects.html'),
        contact: resolve(process.cwd(), 'contact.html'),
      }
    }
  }
});
