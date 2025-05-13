export function parseCoordinate(line) {
    const parts = line.split(",");
    return {
        azimuth: Number(parts[3]).toFixed(6).replace('.',','),
        altitude: Number(parts[4]).toFixed(6).replace('.',',')
    };
}