//const errorDisplay = document.getElementById("error-display");

/**
 * Displays an error message to the user.
 * @param {string} message The message to display.
 */
export function showUserError(message) {
    const errorDisplay = document.getElementById("error-display");
    if (errorDisplay) {
        errorDisplay.textContent = message;
        errorDisplay.style.display = "block";
    }
    console.warn(`User-facing error: ${message}`);
}

/**
 * Clears the error message display.
 */
export function clearUserError() {
    const errorDisplay = document.getElementById("error-display");
    if (errorDisplay) {
        errorDisplay.textContent = "";
        errorDisplay.style.display = "none";
    }

}