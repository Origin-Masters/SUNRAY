import { vi } from "vitest";

// Example: mock fetch globally if needed
global.fetch = vi.fn();

// Example: provide a default geolocation mock
global.navigator.geolocation = {
    getCurrentPosition: vi.fn(),
};