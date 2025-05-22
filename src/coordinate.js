export function parseCoordinate(line) {
    const parts = line.split(",");
    return {
        azimuth: Number(parts[3]).toFixed(6).replace('.',','),
        altitude: Number(parts[4]).toFixed(6).replace('.',',')
    };
}


export function  makeTimeInstant(date){
    const yyyy = `${date.getFullYear()}`,
        mm = `${date.getMonth() + 1}`.padStart(2, '0') ,
        dd = `${date.getDate()}`.padStart(2, '0') ;
    return `${yyyy}-${mm}-${dd} 00:00`;
}

