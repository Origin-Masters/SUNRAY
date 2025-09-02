import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        environment: "jsdom", // use JSDOM for DOM APIs
        globals: true, // optional: allows using `describe`, `it`, `expect` without imports
        setupFiles: "/src/test/setup.js", // optional: global test setup
        coverage: {
            reporter: ['text', 'json', 'html'],
        },
    },
});