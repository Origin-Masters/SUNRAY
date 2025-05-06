// vite.config.js
import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

export default defineConfig({
    base : "./" ,
    build: {
        rollupOptions: {
             input: {
                main: 'index.html',
                circle : 'circle.html'
            }
        }
    }
});
