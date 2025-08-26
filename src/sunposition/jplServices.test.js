
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchSunPosition } from './sun-nasa-jpl.js';
import { parseCoordinate, makeTimeInstant, getCoordinates } from './jplService.js';

vi.mock('./sun-nasa-jpl.js', () => ({
    fetchSunPosition: vi.fn()
}));

describe('jplService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });


    // split a CSV line into the correct fields
    it('parseCoordinate() splits a CSV line into the correct fields', () => {
        const line = '2025-05-12 01:00,0,0,123.456789,45.123456';
        expect(parseCoordinate(line)).toEqual({
            date:     '2025-05-12',
            time:     '01:00',
            azimuth:  '123.456789',
            altitude: '45.123456'
        });
    });

    it('makeTimeInstant() formats a Date as YYYY-MM-DD HH:mm', () => {
        const dt = new Date('2025-05-12T01:02:03');
        expect(makeTimeInstant(dt)).toBe('2025-05-12 01:02');
    });

    it('getCoordinates() returns parsed coords when fetchSunPosition yields data', async () => {
        const lines = [
            'junk',
            '$$SOE',
            '2025-05-12 01:00,0,0,10,20',
            '$$EOE'
        ];
        // Mock the fetchSunPosition to return an async generator that yields lines
        fetchSunPosition.mockResolvedValue((async function*() {
            for (const l of lines) yield l;
        })());

        const from = new Date('2025-05-12T01:00');
        const to   = new Date('2025-05-12T02:00');
        const result = await getCoordinates(from, to, '1 H', 0, 0);

        expect(fetchSunPosition).toHaveBeenCalledTimes(1);
        expect(result).toEqual([{
            date:     '2025-05-12',
            time:     '01:00',
            azimuth:  '10.000000',
            altitude: '20.000000'
        }]);
    });

    // Test that getCoordinates() skips header and footer lines
    //
    it('getCoordinates() propagates fetch errors without wrapping', async () => {
        fetchSunPosition.mockRejectedValue(new Error('network down'));

        const from = new Date('2025-05-12T01:00');
        const to   = new Date('2025-05-12T02:00');
        await expect(
            getCoordinates(from, to, '1 H', 0, 0)
        ).rejects.toThrow('network down');
    });
});

import { expect, test, describe, vi, afterEach } from 'vitest'
import { parseCoordinate, makeTimeInstant, getCoordinates} from './jplService';

//typische JPL CVS Ausgabe
const EXAMPLE_JPL_RESPONSE_BODY = `API VERSION: 1.2
API SOURCE: NASA/JPL Horizons API



*******************************************************************************
Ephemeris / API_USER Mon May 12 02:13:57 2025 Pasadena, USA      / Horizons    
*******************************************************************************
Target body name: Sun (10)                        {source: DE441}
Center body name: Earth (399)                     {source: DE441}
Center-site name: (user defined site below)
*******************************************************************************
Start time      : A.D. 2025-May-12 00:00:00.0000 UT+02:00
Stop  time      : A.D. 2025-May-13 00:00:00.0000 UT+02:00
Step-size       : 60 minutes
*******************************************************************************
Target pole/equ : IAU_SUN                         {East-longitude positive}
Target radii    : 695700.0, 695700.0, 695700.0 km {Equator_a, b, pole_c}       
Center geodetic : 6.972762, 49.235178, 0.0        {E-lon(deg),Lat(deg),Alt(km)}
Center cylindric: 6.972762,4172.66064,4807.67716  {E-lon(deg),Dxy(km),Dz(km)}
Center pole/equ : ITRF93                          {East-longitude positive}
Center radii    : 6378.137, 6378.137, 6356.752 km {Equator_a, b, pole_c}       
Target primary  : Sun
Vis. interferer : MOON (R_eq= 1737.400) km        {source: DE441}
Rel. light bend : Sun                             {source: DE441}
Rel. lght bnd GM: 1.3271E+11 km^3/s^2                                          
Atmos refraction: YES (Earth refraction model)
RA format       : HMS
Time format     : CAL 
Calendar mode   : Mixed Julian/Gregorian
Time zone       : UT+02:00
EOP file        : eop.250509.p250805                                           
EOP coverage    : DATA-BASED 1962-JAN-20 TO 2025-MAY-09. PREDICTS-> 2025-AUG-04
Units conversion: 1 au= 149597870.700 km, c= 299792.458 km/s, 1 day= 86400.0 s 
Table cut-offs 1: Elevation (-90.0deg=NO ),Airmass (>38.000=NO), Daylight (NO )
Table cut-offs 2: Solar elongation (  0.0,180.0=NO ),Local Hour Angle( 0.0=NO )
Table cut-offs 3: RA/DEC angular rate (     0.0=NO )                           
Table format    : Comma Separated Values (spreadsheet)
*********************************************************************************************************
 Date_(ZONE)_HR:MN, , ,Azi_(r-app), Elev_(r-app),             delta,     deldot,     S-O-T,/r,     S-T-O,
*********************************************************************************************************
$$SOE
 2025-May-12 00:00, ,m, 337.645535,   -19.190260,  1.01009096642570,  0.4968318,    0.0000,/?,    0.0000,
 2025-May-12 01:00, ,m, 352.690290,   -21.689971,  1.01010205428338,  0.4238514,    0.0000,/?,    0.0000,
 2025-May-12 02:00, ,m,   8.098978,   -21.611899,  1.01011134650915,  0.3484489,    0.0000,/?,    0.0000,
 2025-May-12 03:00, ,m,  23.097712,   -18.965042,  1.01011884655653,  0.2757538,    0.0000,/?,    0.0000,
 2025-May-12 04:00,A,m,  37.099570,   -14.041294,  1.01012467979191,  0.2107107,    0.0000,/?,    0.0000,
 2025-May-12 05:00,N,m,  49.905427,    -7.291707,  1.01012908493879,  0.1577424,    0.0000,/?,    0.0000,
 2025-May-12 06:00,*, ,  61.662605,     0.622613,  1.01013239780009,  0.1204483,    0.0000,/?,    0.0000,
 2025-May-12 07:00,*, ,  72.733904,     9.285469,  1.01013502836742,  0.1013595,    0.0000,/?,    0.0000,
 2025-May-12 08:00,*, ,  83.615325,    18.816700,  1.01013743287687,  0.1017663,    0.0000,/?,    0.0000,
 2025-May-12 09:00,*, ,  94.942199,    28.584074,  1.01014008271503,  0.1216304,    0.0000,/?,    0.0000,
 2025-May-12 10:00,*, , 107.582740,    38.174134,  1.01014343229399,  0.1595874,    0.0000,/?,    0.0000,
 2025-May-12 11:00,*, , 122.798149,    47.034073,  1.01014788808449,  0.2130401,    0.0000,/?,    0.0000,
 2025-May-12 12:00,*, , 142.263707,    54.271454,  1.01015378091822,  0.2783353,    0.0000,/?,    0.0000,
 2025-May-12 13:00,*, , 166.997150,    58.506341,  1.01016134344727,  0.3510132,    0.0000,/?,    0.0000,
 2025-May-12 14:00,*, , 194.396470,    58.396519,  1.01017069429752,  0.4261111,    0.0000,/?,    0.0000,
 2025-May-12 15:00,*, , 218.897154,    53.985321,  1.01018182999608,  0.4985021,    0.0000,/?,    0.0000,
 2025-May-12 16:00,*, , 238.123253,    46.648046,  1.01019462522268,  0.5632443,    0.0000,/?,    0.0000,
 2025-May-12 17:00,*, , 253.182877,    37.744801,  1.01020884136662,  0.6159179,    0.0000,/?,    0.0000,
 2025-May-12 18:00,*, , 265.740669,    28.147164,  1.01022414280473,  0.6529261,    0.0000,/?,    0.0000,
 2025-May-12 19:00,*, , 277.035204,    18.397610,  1.01024011978886,  0.6717404,    0.0000,/?,    0.0000,
 2025-May-12 20:00,*, , 287.919521,     8.907733,  1.01025631638110,  0.6710724,    0.0000,/?,    0.0000,
 2025-May-12 21:00,*, , 299.019426,     0.348406,  1.01027226153150,  0.6509616,    0.0000,/?,    0.0000,
 2025-May-12 22:00,N,m, 310.822458,    -7.527199,  1.01028750117935,  0.6127723,    0.0000,/?,    0.0000,
 2025-May-12 23:00,A,m, 323.679295,   -14.164682,  1.01030162919041,  0.5591007,    0.0000,/?,    0.0000,
 2025-May-13 00:00, ,m, 337.718243,   -18.950563,  1.01031431502272,  0.4935971,    0.0000,/?,    0.0000,
$$EOE
*********************************************************************************************************
Column meaning:
 
TIME

  Times PRIOR to 1962 are UT1, a mean-solar time closely related to the
prior but now-deprecated GMT. Times AFTER 1962 are in UTC, the current
civil or "wall-clock" time-scale. UTC is kept within 0.9 seconds of UT1
using integer leap-seconds for 1972 and later years.

  Conversion from the internal Barycentric Dynamical Time (TDB) of solar
system dynamics to the non-uniform civil UT time-scale requested for output
has not been determined for UTC times after the next July or January 1st.
Therefore, the last known leap-second is used as a constant over future
intervals.

  Time tags refer to the UT time-scale conversion from TDB on Earth
regardless of observer location within the solar system, although clock
rates may differ due to the local gravity field and no analog to "UT"
may be defined for that location.

  Any 'b' symbol in the 1st-column denotes a B.C. date. First-column blank
(" ") denotes an A.D. date.
 
CALENDAR SYSTEM

  Mixed calendar mode was active such that calendar dates after AD 1582-Oct-15
(if any) are in the modern Gregorian system. Dates prior to 1582-Oct-5 (if any)
are in the Julian calendar system, which is automatically extended for dates
prior to its adoption on 45-Jan-1 BC.  The Julian calendar is useful for
matching historical dates. The Gregorian calendar more accurately corresponds
to the Earth's orbital motion and seasons. A "Gregorian-only" calendar mode is
available if such physical events are the primary interest.

  NOTE: A time-zone correction has been requested. See header.

  NOTE: "n.a." in output means quantity "not available" at the print-time.
 
SOLAR PRESENCE (OBSERVING SITE)
  Time tag is followed by a blank, then a solar-presence symbol:

       '*'  Daylight (refracted solar upper-limb on or above apparent horizon)
       'C'  Civil twilight/dawn
       'N'  Nautical twilight/dawn
       'A'  Astronomical twilight/dawn
       ' '  Night OR geocentric ephemeris

LUNAR PRESENCE (OBSERVING SITE)
  The solar-presence symbol is immediately followed by a lunar-presence symbol:

       'm'  Refracted upper-limb of Moon on or above apparent horizon
       ' '  Refracted upper-limb of Moon below apparent horizon OR geocentric
            ephemeris
 
 'Azi_(r-app), Elev_(r-app),' =
  Refracted apparent azimuth and elevation of target center. Compensated
for light-time, the gravitational deflection of light, stellar aberration,
approximate atmospheric yellow-light refraction, precession and nutation.
Azimuth is measured clockwise from north:

  North(0) -> East(90) -> South(180) -> West(270) -> North (360)

Elevation angle is with respect to a plane perpendicular to the reference
surface local zenith direction. TOPOCENTRIC ONLY.  Units: DEGREES

 
 'delta,     deldot,' =
   Apparent range ("delta", light-time aberrated) and range-rate ("delta-dot")
of the target center relative to the observer. A positive "deldot" means the
target center is moving away from the observer, negative indicates movement
toward the observer.  Units: AU and KM/S
 
 'S-O-T,/r,' =
   Sun-Observer-Target apparent SOLAR ELONGATION ANGLE seen from the observers'
location at print-time.

   The '/r' column provides a code indicating the targets' apparent position
relative to the Sun in the observers' sky, as described below:

   Case A: For an observing location on the surface of a rotating body, that
body rotational sense is considered:

    /T indicates target TRAILS Sun   (evening sky: rises and sets AFTER Sun)
    /L indicates target LEADS Sun    (morning sky: rises and sets BEFORE Sun)

   Case B: For an observing point that does not have a rotational model (such
as a spacecraft), the "leading" and "trailing" condition is defined by the
observers' heliocentric ORBITAL motion:

    * If continuing in the observers' current direction of heliocentric
       motion would encounter the targets' apparent longitude first, followed
       by the Sun's, the target LEADS the Sun as seen by the observer.

    * If the Sun's apparent longitude would be encountered first, followed
       by the targets', the target TRAILS the Sun.

   Two other codes can be output:
    /* indicates observer is Sun-centered    (undefined)
    /? Target is aligned with Sun center     (no lead or trail)

   The S-O-T solar elongation angle is numerically the minimum separation
angle of the Sun and target in the sky in any direction. It does NOT indicate
the amount of separation in the leading or trailing directions, which would
be defined along the equator of a spherical coordinate system.

   Units: DEGREES
 
 'S-T-O,' =
   The Sun-Target-Observer angle; the interior vertex angle at target center
formed by a vector from the target to the apparent center of the Sun (at
reflection time on the target) and the apparent vector from target to the
observer at print-time. Slightly different from true PHASE ANGLE (requestable
separately) at the few arcsecond level in that it includes stellar aberration
on the down-leg from target to observer.  Units: DEGREES

Computations by ...

    Solar System Dynamics Group, Horizons On-Line Ephemeris System
    4800 Oak Grove Drive, Jet Propulsion Laboratory
    Pasadena, CA  91109   USA

    General site: https://ssd.jpl.nasa.gov/
    Mailing list: https://ssd.jpl.nasa.gov/email_list.html
    System news : https://ssd.jpl.nasa.gov/horizons/news.html
    User Guide  : https://ssd.jpl.nasa.gov/horizons/manual.html
    Connect     : browser        https://ssd.jpl.nasa.gov/horizons/app.html#/x
                  API            https://ssd-api.jpl.nasa.gov/doc/horizons.html
                  command-line   telnet ssd.jpl.nasa.gov 6775
                  e-mail/batch   https://ssd.jpl.nasa.gov/ftp/ssd/horizons_batch.txt
                  scripts        https://ssd.jpl.nasa.gov/ftp/ssd/SCRIPTS
    Author      : Jon.D.Giorgini@jpl.nasa.gov

*********************************************************************************************************
`
//Straming Antwort simulieren
function makeStreamFromString(text) {
    return new ReadableStream({
        start(controller) {
            controller.enqueue(new TextEncoder().encode(text));
            controller.close();
        },
    });
}

// testen, ob korrekt geparst und formatiert wird
test('test parseCoordinate', () => {
    const line = ' 2025-May-12 00:00, ,m, 337.645535,   -19.190260,  1.01009096642570,  0.4968318,    0.0000,/?,    0.0000, ';
    const result= parseCoordinate(line);
    expect(result.azimuth).toBe("337.645535");
    expect(result.altitude).toBe("-19.190260");
    expect(result.date).toBe("2025-May-12");
    expect(result.time).toBe("00:00");
});
//richtiges Datum Format testen
test('test makeTimeInstant', () => {
    const datum = new Date("2024-05-24T15:30");
    expect(makeTimeInstant(datum)).toBe("2024-05-24 15:30");
});
// testet, ob wir alle 25 Stundenwerte korrekt erhalten
test('test getCoordinates', async () => {
    const longitude = 6.972762;
    const latitude=49.235178;
    const time_from =new Date("2025-May-12T00:00");
    const time_to = new Date("2025-May-13T00:00");
    const step = "1 H";

    //fetch wird gemockt für künstlichen Response Stream
    global.fetch = vi.fn(() =>
        Promise.resolve({
            body: makeStreamFromString(EXAMPLE_JPL_RESPONSE_BODY),
            ok:true
        }),
    );
    const coordinates =  await getCoordinates(time_from, time_to, step, longitude,latitude);
    expect(coordinates.length).toBe(25);

});

