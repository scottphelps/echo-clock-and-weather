# Changelog

The version you're running is shown at the bottom of the clock's settings panel.

## v1.4.0 (December 12, 2026)

**Changed**
- Settings redesigned for landscape screens: sections down the left side (Location, Clock, Display, Weather, Holidays, Night mode, Password, About) with fields in columns, so each section fits on an Echo Show 5 without scrolling.
- If a setting needs fixing when you save, the panel opens that setting's section.
- Shorter option labels, with explanations moved into hints under the fields.

## v1.3.0 (December 12, 2026)

**New**
- Faith and cultural holidays: eleven groups to turn on in settings (Christian, Orthodox Christian, Jewish, Muslim, Hindu, Buddhist, Sikh, Jain, Bahá'í, Pagan and Wiccan, Cultural), each with its main holidays.
- Holidays that begin at sundown say "begins at sundown" the evening before. Muslim holidays are marked "(expected)".
- `tools/generate-faith-dates.js` calculates Hindu, Sikh, Jain, Bahá'í and Nowruz dates astronomically. Dates are included for 2026–2045.

**Fixed**
- Purim falls on the correct day in Hebrew leap years (for example March 23, 2027).

## v1.2.1 (December 12, 2026)

**Changed**
- Columbus Day is shown as Indigenous Peoples' Day.

## v1.2.0 (December 11, 2026)

**New**
- World clocks: up to three cities from a list of 40, with automatic daylight saving and a weekday label when the date differs. They show as small clock faces with the analog clock, and as a line of times with the other styles.
- Sky-colored background that follows the day's sunrise and sunset, from pre-dawn through sunrise, day, golden hour, sunset and dusk. It turns grayer when it's overcast, raining or snowing. Used when no background image is set.
- Burn-in protection: the display shifts a few pixels every three minutes.

## v1.1.0 (December 11, 2026)

**New**
- Clock styles: choose Digital, Analog, LED or Word clock under **Clock style** in settings.
- Analog clock with six faces (Classic, Roman, Minimal, Dots, Bold, Vintage), a ticking second hand, and a light, dark or automatic face.
- LED clock with a seven-segment display in five colors, optional faint unlit segments and a blinking colon.
- Word clock that spells out the time in a letter grid, in five-minute steps, with minute dots.
- Settings show the extra options only for the style you pick.

## v1.0.0 (December 11, 2026)

First release of Echo Clock and Weather, built on the Mechanical Whispers Echo Show clock template (v0.6.1).

**New**
- Settings panel on the page itself, so no code edits are needed. It's protected by an optional password set on first visit.
- National Weather Service alert banner, color-coded by severity, with full alert details on tap.
- Holiday line showing today's holiday or a countdown to the next one, including state holidays.
- Animated rain, snow and lightning when that weather is actually happening.
- Night mode: dims the screen and turns the clock warm orange on a schedule or from sunset to sunrise, with tap to brighten.
- Moon phase in the header, with traditional full moon names.
- "Updated X hrs ago" note when the forecast is more than an hour old.
- On-screen warning when the web host blocks the weather services.
- Version number and data credits at the bottom of the settings panel.

**Changed**
- Tailwind styles are prebuilt into the page instead of loaded from the Tailwind CDN, which removes the production warning and speeds up loading.
- A silent MP3 (`silent.mp3`) ships with the page and is the default keep-alive.
- If a weather update fails, the last good forecast stays on screen instead of being replaced by "Weather Unavailable".

**Fixed**
- Removed the template's placeholder image and audio links.
- Form fields can be typed into on the Echo's browser.
- Settings and alert panels can't get stuck on screen if styles fail to load.
