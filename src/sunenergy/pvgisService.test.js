import { expect, test, describe, vi, afterEach } from 'vitest'
import {getDailyRadiation, getMonthlyRadiation, getYearlyRadiation} from './pvgisService'

//getMonthlyRadiation testen ohne echte API zu kontaktieren
test('get monthly radiation from NASA API', async () => {
    const mockRadiation = {
        ANN: 6.0446,
        APR: 6.451,
        AUG: 6.2374,
        DEC: 5.4746,
        FEB: 6.3888,
        JAN: 5.905,
        JUL: 5.6808,
        JUN: 5.8586,
        MAR: 6.7752,
        MAY: 6.035,
        NOV: 5.5906,
        OCT: 5.8999,
        SEP: 6.2719
    };

    //API Response Struktur
    const mockResponse = {
        somethingElse: "somethingElse",
        properties: {
            parameter: {
                ALLSKY_SFC_SW_DWN: mockRadiation
            }
        }
    };
    //fetch wird gemockt für Response ähnliches Objekt
    global.fetch = vi.fn(() =>
        Promise.resolve({
            json: () => Promise.resolve(mockResponse),
        }),
    );

    const lat = 23.658512;
    const lon =  -102.007710;
    const radiation = await getMonthlyRadiation(lat, lon); //ruft gemockte API auf
    expect(radiation).toEqual(mockRadiation); //Funktion soll Monatsobjekt zurückgeben

    // prüft, dass genau ein HTTP Aufruf gemacht wurde
    expect(fetch).toHaveBeenCalledTimes(1);
    // prüft, die genau gebildete URL
    expect(fetch).toHaveBeenCalledWith("https://sunray.jpl-proxy.workers.dev/?https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWN&community=RE&longitude=-102.00771&latitude=23.658512&format=JSON");
});

test('get yearly radiation from NASA API', async () => {
    const mockRadiation = {
        ANN: 6.0446,
        APR: 6.451,
        AUG: 6.2374,
        DEC: 5.4746,
        FEB: 6.3888,
        JAN: 5.905,
        JUL: 5.6808,
        JUN: 5.8586,
        MAR: 6.7752,
        MAY: 6.035,
        NOV: 5.5906,
        OCT: 5.8999,
        SEP: 6.2719
    };
    const mockResponse = {
        somethingElse: "somethingElse",
        properties: {
            parameter: {
                ALLSKY_SFC_SW_DWN: mockRadiation
            }
        }
    };

    global.fetch = vi.fn(() =>
        Promise.resolve({
            json: () => Promise.resolve(mockResponse),
        }),
    );

    const lat = 23.658512;
    const lon =  -102.007710;

    const radiation = await getYearlyRadiation(lat, lon);
    expect(radiation).gt(0);

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith("https://sunray.jpl-proxy.workers.dev/?https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=ALLSKY_SFC_SW_DWN&community=RE&longitude=-102.00771&latitude=23.658512&format=JSON");
});

//simuliert den streaming response (CSV Daten)
function makeStreamFromString(text) {
    return new ReadableStream({
        start(controller) {
            controller.enqueue(new TextEncoder().encode(text));
            controller.close();
        },
    });
}
//simuliert CSV Antwort der PVGIS API als Stream
test('get daily radiation from PVGIS API', async () => {
    //typische PVGIS Ausgabe
    const mockBody = `
    Latitude (decimal degrees):\t45.000
Longitude (decimal degrees):\t8.000
Radiation database:\tPVGIS-SARAH3

Results for:\tMarch
Slope of plane (deg.):\t0
Azimuth (orientation) of plane (deg.):\t0
time(UTC)\t\tG(i)\t\tGb(i)\t\tGd(i)
00:00\t\t0.0\t\t0.0\t\t0.0
01:00\t\t0.0\t\t0.0\t\t0.0
02:00\t\t0.0\t\t0.0\t\t0.0
03:00\t\t0.0\t\t0.0\t\t0.0
04:00\t\t0.0\t\t0.0\t\t0.0
05:00\t\t0.0\t\t0.0\t\t0.0
06:00\t\t34.64\t\t12.74\t\t21.9
07:00\t\t158.08\t\t77.68\t\t80.4
08:00\t\t292.63\t\t167.86\t\t124.77
09:00\t\t406.13\t\t252.61\t\t153.52
10:00\t\t491.03\t\t314.84\t\t176.19
11:00\t\t529.54\t\t341.69\t\t187.84
12:00\t\t516.94\t\t336.57\t\t180.37
13:00\t\t485.76\t\t310.8\t\t174.96
14:00\t\t404.44\t\t251.24\t\t153.2
15:00\t\t292.53\t\t171.84\t\t120.69
16:00\t\t159.28\t\t82.78\t\t76.5
17:00\t\t24.56\t\t8.86\t\t15.71
18:00\t\t0.0\t\t0.0\t\t0.0
19:00\t\t0.0\t\t0.0\t\t0.0
20:00\t\t0.0\t\t0.0\t\t0.0
21:00\t\t0.0\t\t0.0\t\t0.0
22:00\t\t0.0\t\t0.0\t\t0.0
23:00\t\t0.0\t\t0.0\t\t0.0

G(i):  Global irradiance on a fixed plane (W/m2)
Gb(i): Direct irradiance on a fixed plane (W/m2)
Gd(i): Diffuse irradiance on a fixed plane (W/m2)

PVGIS (c) European Union, 2001-2025
    `;

    //mock von fetch, um Streamverarbeitung zu testen
    global.fetch = vi.fn(() =>
        Promise.resolve({
            body: makeStreamFromString(mockBody),
            ok:true
        }),
    );


    const lat = 23.658512;
    const lon =  -102.007710;

    const radiation = await getDailyRadiation(lon,lat,2,8,17); //verarbeitet CSV Zeilen und extrahiert Strahlungswerte
    expect(radiation.length,"length > 0").gt(0); //sicherstellen dass Stundenwerte extrahiert wurden
    expect(fetch).toHaveBeenCalledTimes(1); //sicherstellen, dass genau ein Request gemacht wurde
    console.log(radiation);
});

afterEach(() => {
    vi.clearAllMocks();
});