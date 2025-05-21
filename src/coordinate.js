export function parseCoordinate(line) {
    const parts = line.split(",");
    return {
        azimuth: Number(parts[3]).toFixed(6).replace('.',','),
        altitude: Number(parts[4]).toFixed(6).replace('.',',')
    };
}

export async function parseEphmeralData(generator, parseCoordinateLine) {
    const coordinate = [
    ];
    let isInEphemeral = false;
    for await (const line of generator) {
        if(line.trim() === "$$EOE") {
            isInEphemeral = false;
        }
        if(isInEphemeral) {
            coordinate.push(parseCoordinateLine(line))
        }
        if (line.trim() === "$$SOE") {
            isInEphemeral = true;
        }
    }
    return coordinate;
}
