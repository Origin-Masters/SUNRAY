import { defineConfig } from 'vite';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import vue from '@vitejs/plugin-vue'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    plugins: [vue()],
    root : 'src',
    base : './' ,
    build: {
        outDir : '../dist',
        rollupOptions: {
             input: {
                main: resolve(__dirname, 'src/index.html'),

            }
        }
    },
    test: {
        environment: "jsdom", // use JSDOM for DOM APIs
        globals: true, // optional: allows using `describe`, `it`, `expect` without imports
        setupFiles: "/src/test/setup.js", // optional: global test setup
        coverage: {
            reporter: ['text', 'json', 'html'],
        },
    }
});
