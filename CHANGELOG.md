# Changelog

The version you're running is shown at the bottom of the clock's settings panel.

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
