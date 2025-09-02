import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        environment: 'jsdom',   // tests laufen mit Browser ähnlichen Umgebung
        coverage: {
            reporter: ['text', 'json', 'html'],
        },
    },
})
