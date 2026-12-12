# Echo Clock and Weather

Based on the work of [Mechanical Whispers](https://www.patreon.com/MechanicalWhispers/posts/amazon-echo-show-170148198).

Turn your Amazon Echo Show into an ad-free clock and weather display that you design. This is a single web page that shows the time, date, current weather and forecast details, weather alerts, holidays and the moon phase, and keeps it on screen instead of Amazon's rotating home screen and ads.

![The clock on an Echo Show 5, showing rain and a wind advisory](docs/screenshot-day.png)

**Try the demo:** [scottphelps.github.io/echo-clock-and-weather](https://scottphelps.github.io/echo-clock-and-weather/). It's for trying the clock out. For your Echo, [host your own copy](#use-your-own-copy).

## How it works

The page runs on your Echo through **MyPage**, a free Alexa skill that opens any web page in the Echo's built-in Silk browser. (MyPage is a separate product and isn't affiliated with this project.) You host the page yourself: on your own web server, or for free on GitHub Pages or Netlify.

Normally an Echo Show returns to its home screen after about 10 minutes without activity. To stop that, the page plays a 1-second silent MP3 on a loop, so the Echo treats the page as active and leaves it up.

Your Echo still works as usual. You'll still get delivery notifications, and you can ask Alexa anything or use other features. Whenever you want the clock back, say **"Alexa, open MyPage"**. You can also add that to an Alexa routine, for example to bring the clock back every morning.

## What you need

- An Amazon Echo Show (or a similar device with the Silk browser)
- The free [MyPage Alexa skill](https://www.amazon.com/dp/B09CG879RG)
- A place to host two files, `index.html` and `silent.mp3` (see [Hosting the page](#hosting-the-page))
- A 5-digit US ZIP code. Weather location, alerts and holidays currently work for US locations only.

## Setup

1. **Host your own copy.** Put `index.html` and `silent.mp3` online, in the same folder. The quickest options are under [Hosting the page](#hosting-the-page), and [Use your own copy](#use-your-own-copy) explains why it's better than pointing your Echo at the demo.
2. **Enable MyPage.** Turn on the MyPage skill in the Alexa app, then say "Alexa, open MyPage". The first time, it opens its setup screen. (Later, say "Alexa, open MyPage and show page list" to get back to it.)
3. **Add your page.** In the **Page 1** URL slot, enter your page's web address. You can type it on a computer instead: go to [xdream2000.com/alexa/my_page](https://xdream2000.com/alexa/my_page/) and enter the 5-digit code shown on your Echo. The **Name** slot is optional.
4. **Save it.**
5. **Open the clock.** Say "Alexa, open MyPage" and the clock loads.
6. **Set a password, or skip it.** On first open, the clock offers to protect its settings with a password. Create one, or tap **Skip, no password** (you can add one later). Then the settings panel opens: enter your ZIP code, pick your options and tap **Save & apply**.
7. **Go full screen.** The Silk browser always shows its address bar when it opens a page. Tap **Full Screen** at the top right to hide it. The bar comes back if you use the Echo for something else and reopen MyPage, so tap it again then.

Set up the clock on the Echo itself. Settings are saved in the browser they're entered in, so settings entered on a laptop won't carry over to the Echo.

To change settings later, tap the **gear** button at the top right and enter your password.

![The settings panel](docs/screenshot-settings.png)

## Use your own copy

Please host your own copy rather than pointing your Echo at the demo link. It takes a few minutes with the options below, and it's better for you:

- **Your clock stays stable.** The demo changes whenever this project is updated, and an update could change or briefly break it. Your own copy only changes when you choose to update it.
- **It keeps working.** If the demo's address ever moves or goes away, your copy is unaffected.
- **It keeps the demo available for everyone.** GitHub limits how much traffic a free site can serve each month. If thousands of Echos all loaded the demo, it could hit that limit for everybody.

To update your copy later, download the latest `index.html` from this repository and replace yours (or sync your fork on GitHub). Your settings are kept, because they're stored on your device, not in the file. The version you're running is shown at the bottom of the settings panel. Compare it with the [latest release](https://github.com/scottphelps/echo-clock-and-weather/releases) and the [changelog](CHANGELOG.md).

## Hosting the page

The page is plain HTML and needs no server code. Any host works as long as it doesn't block the page from fetching data from other sites, because the weather, alerts and location lookup all come from outside services.

**Netlify Drop (easiest, no technical skills needed)**
1. Make a folder containing `index.html` and `silent.mp3`.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the folder onto the page.
3. Create a free Netlify account and **claim the site**. Sites that aren't claimed are deleted after a short time.
4. Use the `netlify.app` address Netlify gives you in MyPage.

To update the page later, drag the new folder onto the drop area under **Production deploys** in your Netlify project.

**GitHub Pages (free, for people comfortable with GitHub)**
1. Fork this repository.
2. In your fork, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute or two, your page is live at `https://<your-username>.github.io/echo-clock-and-weather/`.

**Your own web server**

Upload `index.html` and `silent.mp3` to the same folder over FTP or your host's file manager.

**Hosts to avoid**

Some free hosts add a security rule (a Content Security Policy) that stops pages from fetching data from other sites. Neocities free accounts and static.app are two examples. On those hosts, the clock shows a banner saying **Your web host is blocking the weather data**, and the location shows your ZIP code instead of your town. If you see that, switch to one of the hosts above.

## Features

![Snow, a holiday and a full moon](docs/screenshot-snow.png)

This version builds on the Mechanical Whispers template. Everything below is new, and each feature can be turned off in settings.

### Clock styles
Choose how the time is shown under **Clock style** in settings. Everything else on the screen (weather, alerts, holidays, night mode) works the same with every style.

- **Digital:** the large numbers shown in the screenshots above (the default).
- **Analog:** a round clock face with a ticking second hand, beside the date. Pick from six faces, and a light face, a dark face, or **Automatic** (light while the sun is up, dark at night).
- **LED:** a glowing seven-segment display like a classic bedside clock. Choose red, amber, green, blue or white, show the unlit segments faintly or hide them, and make the colon blink or stay on.
- **Word clock:** a grid of letters where the time lights up in words, such as "IT IS TWENTY MINUTES TO TWO". It moves in five-minute steps, and the dots below the grid light up one per extra minute.

![The six analog clock faces](docs/analog-faces.png)

| Analog | LED | Word clock |
| --- | --- | --- |
| ![Analog clock with the Roman face](docs/style-analog.png) | ![Red LED clock](docs/style-led.png) | ![Word clock](docs/style-words.png) |

### Settings panel with password
All configuration happens on screen. You no longer edit the code. Settings are grouped into sections down the left side (Location, Clock, Display, Weather, Holidays, Night mode, Password and About), laid out to use the full width of the screen so each section fits on an Echo Show 5 without scrolling.

- **First visit:** the page offers to create a password (at least 4 characters), or you can skip it. Then it opens the settings form.
- **Later visits:** the gear button asks for the password, if you set one, before opening the form.
- **ZIP check:** a **Check** button confirms which city a ZIP code matches before you save.
- **Screen size:** presets for the Echo Show 5, 8/10 and 15/21, a fill-the-screen option, custom sizes, and a **This screen** button that reads the current device's size.
- **Forgot password:** erases the password and all saved settings. It takes two taps, so it can't happen by accident.
- **Reset to defaults:** clears saved settings but keeps the password, also with two taps.

### World clocks
Show up to three other cities in settings, chosen from a list of 40 cities around the world. Each shows its local time, plus the day of the week when it's already tomorrow (or still yesterday) there. Daylight saving changes are handled automatically for every city.

- **With the analog clock,** each city gets its own small clock face beside the date.
- **With the digital, LED and word clocks,** the cities appear as a line of times under the date.

![World clocks with the analog clock](docs/world-clocks.png)

### Sky-colored background
If you don't set a background image, the background slowly follows the real sky at your location, using that day's sunrise and sunset times: deep blue before dawn, pink and orange at sunrise, blue during the day, golden in the late afternoon, orange at sunset, then purple dusk and night. When it's overcast, raining or snowing, the colors turn grayer to match.

![Sunset sky colors](docs/sky-sunset.png)

### Burn-in protection
Screens that show the same picture all day can slowly develop burn-in. Every three minutes the whole display shifts by a few pixels, too slowly and slightly to notice, so nothing stays in exactly the same place.

### Weather alerts
A banner under the header shows active National Weather Service alerts for your location, and hides itself when there are none. The page checks every 5 minutes using the free weather.gov service.

- **Colors by type:** red for warnings, orange for watches, yellow for advisories, gray for statements.
- **Flashing:** warnings rated Severe or Extreme flash gently.
- **Banner contents:** the most serious alert with an icon for the hazard, when it ends, and a count such as "+2 more".
- **Details:** tap the banner to read the full alert text, including what to do.
- **Reliable:** test messages and expired alerts are left out, and if a check fails, the last alert stays on screen so a dropped connection never hides an active warning.

### Holidays
A line under the date shows today's holiday, or a countdown to the next one, such as "Christmas Day in 14 days".

- **Which holidays:** major public holidays only, or observances too (Christmas Eve, Valentine's Day, Halloween and others).
- **State holidays:** taken from your ZIP code's state, or a state you pick, on top of federal holidays.
- **Indigenous Peoples' Day:** the second Monday in October is shown as Indigenous Peoples' Day.
- **Faith and cultural holidays:** turn on any of eleven groups under **Faith and cultural holidays** in settings. All are off by default, and each adds only its main holidays:

| Group | Holidays |
| --- | --- |
| Christian | Epiphany, Ash Wednesday, Palm Sunday, Good Friday, Easter Sunday, Pentecost, All Saints' Day, Christmas Eve |
| Orthodox Christian | Orthodox Christmas, Theophany, Orthodox Good Friday, Orthodox Easter |
| Jewish | Purim, Passover, Shavuot, Rosh Hashanah, Yom Kippur, Sukkot, Simchat Torah, Hanukkah |
| Muslim | Islamic New Year, Ashura, Mawlid, Ramadan begins, Laylat al-Qadr, Eid al-Fitr, Eid al-Adha |
| Hindu | Maha Shivaratri, Holi, Janmashtami, Ganesh Chaturthi, Navaratri begins, Dussehra, Diwali |
| Buddhist | Vesak, Buddha's Birthday (East Asian), Bodhi Day |
| Sikh | Vaisakhi, Bandi Chhor Divas, Guru Nanak Gurpurab |
| Jain | Mahavir Jayanti, Paryushana begins, Samvatsari, Diwali |
| Bahá'í | Naw-Rúz, Riḍván begins, Birth of the Báb, Birth of Bahá'u'lláh |
| Pagan and Wiccan | Imbolc, Ostara, Beltane, Litha, Lughnasadh, Mabon, Samhain, Yule |
| Cultural | Lunar New Year, Nowruz, Mid-Autumn Festival, Kwanzaa begins |

**About the dates.** Jewish, Muslim and Bahá'í holidays begin at sundown, so the evening before, the clock says "Passover begins at sundown". Muslim holidays are calculated in advance, but many communities confirm them by sighting the new moon, so the clock marks them "(expected)" and the actual day can shift by one.

Hindu, Sikh, Jain and Bahá'í dates and Nowruz can't be worked out by simple rules, so they're calculated astronomically by [`tools/generate-faith-dates.js`](tools/generate-faith-dates.js) and stored in the page for 2026 through 2045:
- **Hindu, Sikh and Jain dates** follow the Indian calendar, reckoned for India. Temples elsewhere sometimes observe a festival a day earlier or later. The calculation matches the published dates of Diwali for every year from 2019 to 2029.
- **Bahá'í dates** match the Bahá'í World Centre's published dates.
- **Vesak** follows Singapore's official calendar. Buddhist communities celebrate it on different dates.
- **Calculated on the device** by the open-source [date-holidays](https://github.com/commenthol/date-holidays) library, with no online service or key.

### Animated weather
Rain, snow or lightning plays over the background whenever it's actually happening at your location.

- **Rain:** drizzle is light and heavy rain is dense, and drops slant more as the wind rises.
- **Snow:** flakes drift as they fall, with more and bigger flakes in heavier snow.
- **Thunderstorms:** heavy rain plus a quick double flash every 7 to 21 seconds.
- **Light on the Echo:** runs at about 30 frames per second and pauses when the screen is hidden.

### Night mode
At night the screen dims, the clock turns warm orange and animations calm down, so the clock works beside a bed.

![Night mode](docs/screenshot-night.png)

- **When it runs:** 10 PM to 7 AM by default, any hours you choose, or sunset to sunrise at your location.
- **Brightness:** Medium, Low or Very low.
- **Tap to brighten:** tap the screen for 30 seconds of full brightness.
- **Alerts stay bright,** and lightning flashes are off at night.

### Moon phase
The header shows the current moon phase as a small moon drawn to match, plus its name. Full moons get their traditional names, such as "Full Moon · Cold Moon" in December. It's calculated on the device.

### Faster, sturdier page
- **No Tailwind CDN:** the page's styles are prebuilt and included in the file, which removes Tailwind's production warning and saves the Echo work on every load.
- **Silent MP3 included:** `silent.mp3` ships with the page and is the default, so the keep-alive works with no setup.
- **Stale weather warning:** if the internet drops, the clock keeps the last forecast on screen and, once it's more than an hour old, shows "Updated 2 hrs ago" under the conditions, so you know not to trust it.
- **Blocked host warning:** if your web host blocks the weather services, the clock says so on screen instead of failing quietly.
- **Version number:** the bottom of the settings panel shows which version you're running. See the [changelog](CHANGELOG.md) for what changed in each version.
- **Fixes:** removed the template's placeholder links, made form fields typeable on the Echo, and made sure panels can never get stuck on screen.
- **Tested layout:** on the Echo Show 5 screen (960 × 480), everything fits even with an alert, holiday, moon phase and rain all showing.

## Settings reference

| Setting | Choices | Default |
| --- | --- | --- |
| ZIP code | 5-digit US ZIP code | 10101 |
| Header text | Any text, or empty for "CITY, ST (ZIP)" | Empty |
| Temperature | °F with mph, or °C with km/h | °F |
| Clock | 12-hour or 24-hour | 12-hour |
| Clock style | Digital, analog (clock face), LED or word clock | Digital |
| Clock face (analog) | Classic, Roman numerals, Minimal, Dots, Bold or Vintage | Classic |
| Face color (analog) | Automatic (light by day, dark at night), always light or always dark | Automatic |
| LED color (LED) | Red, amber, green, blue or white | Red |
| Unlit segments (LED) | Show faintly or hide | Show faintly |
| Colon (LED) | Blink every second or always on | Blink |
| World clocks 1–3 | Off, or one of 40 cities | Off |
| Sky-colored background | On (follows sunrise and sunset) or off (plain dark) | On |
| Burn-in protection | On or off | On |
| Screen size | Echo Show 5, Echo Show 8/10, Echo Show 15/21, fill the screen, custom | Echo Show 5 (960 × 480) |
| Day background image | Image link, or empty for the sky-colored background | Empty |
| Night background image | Image link, or empty to reuse the day image | Empty |
| Keep-alive MP3 | Audio link, or empty for off | silent.mp3 |
| Weather refresh | 5 to 120 minutes | 15 minutes |
| Weather alerts banner | On or off | On |
| Holidays | Major only, include observances, or off | Major only |
| Holiday state | Automatic (from ZIP code) or any state | Automatic |
| When today isn't a holiday | Countdown to the next one, or nothing | Countdown |
| Faith and cultural holidays | Any of 11 groups (see Holidays) | None |
| Animated weather | On or off | On |
| Moon phase | On or off | On |
| Night mode | On a schedule, sunset to sunrise, or off | On a schedule |
| Night brightness | Medium, low or very low | Low |
| Night starts | Any time | 10:00 PM |
| Night ends | Any time | 7:00 AM |
| New password | At least 4 characters, or empty to keep the current one (or to stay without one, if you skipped it) | Empty |

## Privacy

Your settings and password never leave your device.

- **Stored only in your browser.** Your ZIP code, preferences and password are saved in the browser on the device where you set them up. They're never sent to GitHub, to the author of this page, or to anyone else.
- **Password optional and scrambled.** You can skip the password entirely. If you set one, it's stored as a salted hash, not as readable text.
- **Everyone gets their own copy.** If many people use the same link, each person's settings and password stay on their own device. No one can see or change anyone else's clock.
- **No accounts, tracking or analytics.** The page has no sign-up, no cookies for tracking and no analytics.
- **What the outside services see:** to show weather, the page sends your ZIP code to [Open-Meteo](https://open-meteo.com) to find your location, then sends that location to Open-Meteo for the forecast and to the [National Weather Service](https://www.weather.gov) for alerts. Like any website, these services and the font, icon and holiday-library hosts can see your device's IP address when it connects.

## Things to know

- **Settings are saved per device,** in the browser where you enter them.
- **The password is a light lock.** It prevents accidental changes, but anyone who knows browser developer tools could get around it.
- **Some parts load from the internet:** Font Awesome icons, the Inter font, the holidays library, weather and location data from [Open-Meteo](https://open-meteo.com), and alerts from the [National Weather Service](https://www.weather.gov).
- **US only** for location lookup, alerts and holidays.
- **Free services, fair use.** Weather data comes from Open-Meteo's free plan, which is for non-commercial use and allows up to 10,000 requests per day per connection. One clock uses about 100, and each Echo counts against its own home connection, so this is far more than enough. Please don't use this page in a paid product without an [Open-Meteo commercial plan](https://open-meteo.com/en/pricing).
- **Data credits.** Open-Meteo data is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The clock credits Open-Meteo, the National Weather Service and date-holidays at the bottom of its settings panel. Please keep that credit if you modify the page.

## For developers

The page's Tailwind styles are prebuilt into a `<style id="tailwind-build">` block. If you add new Tailwind classes, rebuild it with Tailwind CSS v3:

```sh
npm install tailwindcss@3
echo "module.exports = { content: ['./index.html'] };" > tailwind.config.js
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > input.css
npx tailwindcss -i input.css -o tw.min.css --minify
```

Then paste the contents of `tw.min.css` into the `tailwind-build` block in `index.html`.

### Extending the faith holiday dates

Hindu, Sikh, Jain, Bahá'í and Nowruz dates are stored in `FAITH_DATES` in `index.html` and currently run through 2045. To add more years:

```sh
npm install astronomy-engine
node tools/generate-faith-dates.js 2026 2065
```

Replace the matching lists in `FAITH_DATES` with the output. Vesak dates come from Singapore's calendar in the date-holidays library.

## Credits

- Original Echo Show clock and weather template by **Mechanical Whispers**. Get his latest updates or support his work at [Patreon.com/MechanicalWhispers](https://www.patreon.com/MechanicalWhispers/posts/amazon-echo-show-170148198).
- Weather and location data: [Open-Meteo](https://open-meteo.com). Weather alerts: [National Weather Service](https://www.weather.gov). Holidays: [date-holidays](https://github.com/commenthol/date-holidays). Icons: [Font Awesome](https://fontawesome.com).
- This project isn't affiliated with Amazon or with the MyPage skill.
