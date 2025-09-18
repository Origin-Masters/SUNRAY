import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
    test: {
        environment: 'jsdom',   // tests laufen mit Browser ähnlichen Umgebung
        coverage: {
            reporter: ['text', 'json', 'html'],
        },
    },
})
