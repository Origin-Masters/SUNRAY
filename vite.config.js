// vite.config.js
import { defineConfig } from 'vite';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    base : "./" ,
    // root : 'src',
    build: {
        rollupOptions: {
             input: {
                main: 'index.html',
                circle : 'circle.html',
                jpldemo : resolve(__dirname, 'src/sun-nasa-jpl.demo.html')
            }
        }
    }
});
