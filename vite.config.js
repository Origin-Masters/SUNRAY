// vite.config.js
import { defineConfig } from 'vite';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    root : 'src',
    base : './' ,
    build: {
        outDir : '../dist',
        rollupOptions: {
             input: {
                main: resolve(__dirname, 'src/index.html'),
                 sunposition : resolve(__dirname, 'src/sunposition/sunposition.html'),
                 sunenergy : resolve(__dirname, 'src/sunenergy/sunenergy.html'),
                 circle : resolve(__dirname, 'src/sunposition/circle.html'),
                jpldemo : resolve(__dirname, 'src/demo/sun-nasa-jpl.demo.html')
            }
        }
    }
});
