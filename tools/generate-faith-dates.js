#!/usr/bin/env node
/*
 * Generates dates for holidays that follow lunisolar calendars and can't be
 * calculated by the date-holidays library: Hindu, Sikh and Jain festivals,
 * Baha'i Holy Days and Nowruz.
 *
 * Usage:   npm install astronomy-engine
 *          node tools/generate-faith-dates.js 2026 2045 > faith-dates.json
 * Then paste the output into FAITH_DATES in index.html.
 *
 * Method
 * - Hindu calendar (amanta months, as used for these festivals), reckoned for
 *   Ujjain, India (IST). A tithi is each 12 degrees of the moon's elongation
 *   from the sun. A lunar month is named by the sidereal sign of the sun at
 *   the new moon that starts it (Lahiri ayanamsa); a month whose new moon
 *   repeats the previous sign is an extra (adhika) month and has no festivals.
 *   Each festival falls on the day its tithi prevails at a set time of day
 *   (sunrise, midday, afternoon, evening or midnight), as in Indian almanacs.
 * - Baha'i: Naw-Ruz is the day of the March equinox in Tehran (equinox before
 *   sunset); Ridvan begins 31 days later; the Twin Holy Days are the first and
 *   second days after the eighth new moon following Naw-Ruz, with days that
 *   begin at sunset in Tehran.
 * - Nowruz (Persian New Year): the day of the March equinox in Tehran, moved
 *   to the next day if the equinox falls after noon.
 *
 * Dates for diaspora communities can differ by a day from India or Tehran,
 * because of time zones and local custom.
 */
const A = require('astronomy-engine');

const DAY = 86400000;
const IST = 5.5 * 3600000;
const UJJAIN = new A.Observer(23.18, 75.78, 490);
const TEHRAN = new A.Observer(35.69, 51.39, 0);
// Sunset as the sun's center reaching the horizon (no refraction). This matches the
// Baha'i World Centre's published dates, e.g. Naw-Ruz 2026 on March 21.
const tehranSunset = isoDate => A.SearchAltitude(A.Body.Sun, TEHRAN, -1, dayStartUTC(isoDate, TEHRAN_OFFSET), 1, 0).date;
const TEHRAN_OFFSET = 3.5 * 3600000;

const MONTHS = ['Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada',
                'Ashvin', 'Kartika', 'Margashirsha', 'Pausha', 'Magha', 'Phalguna'];

const ymd = (date, offset) => new Date(date.getTime() + offset).toISOString().slice(0, 10);
const dayStartUTC = (isoDate, offset) => new Date(Date.parse(isoDate + 'T00:00:00Z') - offset);
const addDays = (isoDate, n) => new Date(Date.parse(isoDate + 'T00:00:00Z') + n * DAY).toISOString().slice(0, 10);

function ayanamsa(date) {   // Lahiri, degrees
    const years = (date.getTime() - Date.UTC(2000, 0, 1, 12)) / (365.25 * DAY);
    return 23.853 + 0.013969 * years;
}
const siderealSun = date => (((A.SunPosition(date).elon - ayanamsa(date)) % 360) + 360) % 360;
const tithi = date => Math.floor(A.MoonPhase(date) / 12) + 1;   // 1..30 (15 = full moon, 30 = new moon)

function riseSet(observer, direction, isoDate, offset) {
    const ev = A.SearchRiseSet(A.Body.Sun, observer, direction, dayStartUTC(isoDate, offset), 1);
    return ev.date;
}

// All new moons in range, each with its amanta month name and adhika flag
function newMoons(fromYear, toYear) {
    const list = [];
    let t = new Date(Date.UTC(fromYear - 1, 9, 1));
    const end = new Date(Date.UTC(toYear + 1, 3, 1));
    while (t < end) {
        const nm = A.SearchMoonPhase(0, t, 40).date;
        list.push({ date: nm, sign: Math.floor(siderealSun(nm) / 30) });
        t = new Date(nm.getTime() + 5 * DAY);
    }
    list.forEach((nm, i) => {
        nm.name = MONTHS[(nm.sign + 1) % 12];
        nm.adhika = i + 1 < list.length && list[i + 1].sign === nm.sign;
    });
    return list;
}

function monthAt(moons, date) {
    let m = null;
    for (const nm of moons) { if (nm.date <= date) m = nm; else break; }
    return m;
}

// Time of day used to decide which day a festival falls on
function kalaTime(kala, isoDate) {
    const rise = riseSet(UJJAIN, +1, isoDate, IST);
    const set = riseSet(UJJAIN, -1, isoDate, IST);
    const nextRise = riseSet(UJJAIN, +1, addDays(isoDate, 1), IST);
    const len = set - rise;
    switch (kala) {
        case 'sunrise':    return new Date(rise.getTime() + 10 * 60000);
        case 'madhyahna':  return new Date(rise.getTime() + len * 0.5);
        case 'aparahna':   return new Date(rise.getTime() + len * 0.7);
        case 'pradosh':    return new Date(set.getTime() + 40 * 60000);
        case 'nishita':    return new Date(set.getTime() + (nextRise - set) / 2);
    }
}

function festival(moons, year, month, tithiNum, kala) {
    for (const nm of moons) {
        if (nm.name !== month || nm.adhika) continue;
        const start = ymd(nm.date, IST);
        if (Number(start.slice(0, 4)) < year - 1 || Number(start.slice(0, 4)) > year) continue;
        let fallback = null;
        for (let i = -1; i < 32; i++) {
            const d = addDays(start, i);
            const t = kalaTime(kala, d);
            const m = monthAt(moons, t);
            if (m !== nm) continue;
            if (tithi(t) === tithiNum && Number(d.slice(0, 4)) === year) return d;
            // Fallback when the tithi never covers the set time of day (a skipped tithi)
            if (!fallback && tithi(t) === (tithiNum % 30) + 1 && Number(d.slice(0, 4)) === year) fallback = d;
        }
        if (fallback) return fallback;
    }
    return null;
}

// Holi is the day after Holika Dahan. Holika Dahan is the evening when the full-moon
// tithi prevails at dusk and its first half (Bhadra) has ended by midnight. If no
// evening qualifies, it moves to the day the full-moon tithi prevails at sunrise.
function holi(moons, year) {
    const elong = date => A.MoonPhase(date);
    for (const nm of moons) {
        if (nm.name !== 'Phalguna' || nm.adhika) continue;
        const start = ymd(nm.date, IST);
        if (Number(start.slice(0, 4)) !== year) continue;
        let sunriseDay = null;
        for (let i = 10; i < 18; i++) {
            const d = addDays(start, i);
            const dusk = kalaTime('pradosh', d), midnight = kalaTime('nishita', d);
            if (tithi(dusk) === 15 && elong(midnight) >= 174 && elong(midnight) < 180) return addDays(d, 1);
            if (!sunriseDay && tithi(kalaTime('sunrise', d)) === 15) sunriseDay = d;
        }
        if (sunriseDay) return addDays(sunriseDay, 1);
    }
    return null;
}

function marchEquinox(year) { return A.Seasons(year).mar_equinox.date; }

function nawRuz(year) {
    const eq = marchEquinox(year);
    const d = ymd(eq, TEHRAN_OFFSET);
    return eq < tehranSunset(d) ? d : addDays(d, 1);
}

function nowruz(year) {
    const eq = marchEquinox(year);
    const local = new Date(eq.getTime() + TEHRAN_OFFSET);
    const d = local.toISOString().slice(0, 10);
    return local.getUTCHours() < 12 ? d : addDays(d, 1);
}

function twinHolyDays(year) {
    const start = dayStartUTC(nawRuz(year), TEHRAN_OFFSET);
    let t = start, nm;
    for (let i = 0; i < 8; i++) { nm = A.SearchMoonPhase(0, t, 40).date; t = new Date(nm.getTime() + DAY); }
    // Baha'i day labeled D runs from sunset on D-1 to sunset on D (Tehran)
    let d = ymd(nm, TEHRAN_OFFSET);
    if (nm >= tehranSunset(d)) d = addDays(d, 1);
    return [addDays(d, 1), addDays(d, 2)];
}

function mesha(year) {   // Sun enters sidereal Aries (Mesha Sankranti), IST date
    let t = new Date(Date.UTC(year, 3, 1));
    while (siderealSun(t) > 300 || siderealSun(t) < 0.0001) t = new Date(t.getTime() + 3600000);
    while (siderealSun(t) > 1) t = new Date(t.getTime() - 3600000);
    while (siderealSun(t) > 0.01 && siderealSun(t) < 300) t = new Date(t.getTime() - 60000);
    return ymd(t, IST);
}

const [from, to] = [Number(process.argv[2] || 2026), Number(process.argv[3] || 2045)];
const moons = newMoons(from, to);
const out = {};
const add = (name, date) => { if (date) (out[name] = out[name] || []).push(date); };

for (let y = from; y <= to; y++) {
    add('Maha Shivaratri', festival(moons, y, 'Magha', 29, 'nishita'));
    add('Holi', holi(moons, y));
    add('Mahavir Jayanti', festival(moons, y, 'Chaitra', 13, 'sunrise'));
    add('Vaisakhi', mesha(y));
    add('Janmashtami', festival(moons, y, 'Shravana', 23, 'nishita'));
    const ganesh = festival(moons, y, 'Bhadrapada', 4, 'madhyahna');
    add('Ganesh Chaturthi', ganesh);
    const samvatsari = festival(moons, y, 'Bhadrapada', 4, 'sunrise');
    add('Paryushana begins', samvatsari && addDays(samvatsari, -7));
    add('Samvatsari', samvatsari);
    add('Navaratri begins', festival(moons, y, 'Ashvin', 1, 'sunrise'));
    add('Dussehra', festival(moons, y, 'Ashvin', 10, 'aparahna'));
    add('Diwali', festival(moons, y, 'Ashvin', 30, 'pradosh'));
    add('Guru Nanak Gurpurab', festival(moons, y, 'Kartika', 15, 'sunrise'));
    const nr = nawRuz(y);
    add('Naw-Ruz', nr);
    add('Ridvan begins', addDays(nr, 31));
    const [bab, bahaullah] = twinHolyDays(y);
    add('Birth of the Bab', bab);
    add('Birth of Baha\'u\'llah', bahaullah);
    add('Nowruz', nowruz(y));
}

process.stdout.write(JSON.stringify(out, null, 0) + '\n');
