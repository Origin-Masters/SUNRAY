/**
 * Converts an angle from degrees to radians.
 * @param {number} degree - The angle in degrees.
 * @returns {number} The angle in radians.
 */
export const toRad = (degree) => degree * Math.PI / 180;

/**
 * Converts an angle from radians to degrees.
 * @param {number} rad - The angle in radians.
 * @returns {number} The angle in degrees.
 */
export const toDeg = (rad) => rad * 180 / Math.PI;

/**
 * Converts spherical coordinates (azimuth, altitude) to 2D Cartesian coordinates (x, y)
 * for plotting on a 2D plane.
 * @param {{azimuth: number, altitude: number}} coords - An object containing azimuth and altitude in degrees.
 * @returns {{x: number, y: number}} The calculated 2D coordinates.
 */
export function convertCoordination({azimuth, altitude}) {
    // Convert degrees to radians for trigonometric functions
    const convertedAzi = toRad(90 - azimuth); // Adjust azimuth for standard polar coordinates
    const convertedAlt = toRad(altitude);

    const s = Math.cos(convertedAlt);
    const y = s * Math.sin(convertedAzi);
    const x = s * Math.cos(convertedAzi);

    return {x, y};
}

/**
 * Parses and validates azimuth and altitude values.
 * @param {{azi: string|number, alt: string|number}} params - An object containing azimuth and altitude.
 * @returns {{altitude: number, azimuth: number}} A validated coordinate object.
 * @throws {RangeError} If the input values are not valid numbers.
 */
export function parseSunposition({azi, alt}) {
    const azimuth = Number(azi);
    const altitude = Number(alt);

    if (Number.isNaN(azimuth) || Number.isNaN(altitude)) {
        throw new RangeError("Invalid input: azimuth or altitude is not a number.");
    }

    // Return a literal object
    return {
        altitude,
        azimuth
    };
}
