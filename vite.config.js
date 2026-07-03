import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        services: resolve(__dirname, 'services.html'),
        businessCards: resolve(__dirname, 'business-cards.html'),
        flyers: resolve(__dirname, 'flyers.html'),
        posters: resolve(__dirname, 'posters.html'),
        contact: resolve(__dirname, 'contact.html'),
        cart: resolve(__dirname, 'cart.html'),
        admin: resolve(__dirname, 'admin.html'),
      },
    },
  },
  server: {
    port: 8080,
    host: 'localhost',
    open: false,
    watch: {
      usePolling: true,
    },
  },
});
