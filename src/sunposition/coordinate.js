/**
 * Parses a single line of comma-separated data from the JPL service into a coordinate object.
 * It formats the numbers as strings with 6 decimal places, using a comma as the decimal separator.
 * @param {string} line - A comma-separated string (e.g., "2024-Jan-01 00:00, ..., 181.136495, -23.013931, ...").
 * @returns {{azimuth: string, altitude: string}} An object with azimuth and altitude as formatted strings.
 */
export function parseCoordinate(line) {
    const parts = line.split(",");
    return {
        azimuth: Number(parts[3]).toFixed(6).replace('.',','),
        altitude: Number(parts[4]).toFixed(6).replace('.',',')
    };
}

/**
 * Formats a Date object into a "YYYY-MM-DD 00:00" string.
 * The time is always set to midnight.
 * @param {Date} date - The date object to format.
 * @returns {string} The formatted date string.
 */
export function  makeTimeInstant(date){
    const yyyy = `${date.getFullYear()}`,
        mm = `${date.getMonth() + 1}`.padStart(2, '0') ,
        dd = `${date.getDate()}`.padStart(2, '0') ;
    return `${yyyy}-${mm}-${dd} 00:00`;
}
