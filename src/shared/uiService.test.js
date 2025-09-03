import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { showUserError, clearUserError } from "./uiService.js";

describe("uiService", () => {
    let errorDisplay;

    beforeEach(() => {
        // künstlicher error display in DOM eingefügt
        errorDisplay = document.createElement("div");
        errorDisplay.id = "error-display";
        document.body.appendChild(errorDisplay);

        vi.spyOn(console, "warn").mockImplementation(() => {}); // console.warn wird überwacht(stummgeschaltet)
    });

    afterEach(() => {
        //aufräumen
        document.body.innerHTML = "";
        vi.restoreAllMocks();
    });

    describe("showUserError", () => {
        it("should update error display with message and show it", () => {
            showUserError("Something went wrong");

            expect(errorDisplay.textContent).toBe("Something went wrong");
            expect(errorDisplay.style.display).toBe("block");
            expect(console.warn).toHaveBeenCalledWith(
                "User-facing error: Something went wrong"
            );
        });

        it("should still warn if error-display not found", () => {
            document.body.removeChild(errorDisplay);

            showUserError("No element here");

            expect(console.warn).toHaveBeenCalledWith(
                "User-facing error: No element here"
            );
        });
    });

    describe("clearUserError", () => {
        it("should clear text and hide element", () => {
            errorDisplay.textContent = "Error here";
            errorDisplay.style.display = "block";

            clearUserError();

            expect(errorDisplay.textContent).toBe("");
            expect(errorDisplay.style.display).toBe("none");
        });

        it("should not throw if error-display not found", () => {
            document.body.removeChild(errorDisplay);

            expect(() => clearUserError()).not.toThrow();
        });
    });
});