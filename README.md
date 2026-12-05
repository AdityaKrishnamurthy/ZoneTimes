<div align="center">

<img src="media/icon-192.png" alt="ZoneTimes logo" width="96" height="96" />

# ZoneTimes

**A fast, zero-dependency world clock and timezone converter.**

Live clocks for any city on Earth, a converter that understands `IST`, `Tokyo` or `UTC-5`, and a UI that works the same on a phone, a laptop or a keyboard.

[![Live demo](https://img.shields.io/badge/demo-zonetimes.netlify.app-6366f1?style=for-the-badge&logo=netlify&logoColor=white)](https://zonetimes.netlify.app/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-22c55e?style=flat-square)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENCE)

<br />

<img src="media/screenshots/desktop-dark.png" alt="ZoneTimes dark theme: local time hero, converter and world clocks" width="900" />

</div>

---

## ✨ Features

### 🕒 Live world clocks
- **Your local time, front and centre**: a large hero clock with seconds, full date, abbreviation and UTC offset.
- **Clock cards that answer the real question**: each card shows `5h 30m ahead` / `behind`, a day/night icon and a **Tomorrow / Yesterday** label.
- **DST-aware abbreviations**: badges switch automatically (`GMT ↔ BST`, `CET ↔ CEST`, `EST ↔ EDT`, `AEST ↔ AEDT`).
- **Your grid, your rules**: add any of the ~400 IANA timezones, remove any clock (with **Undo**), sort by your order or by time, and **Reset** to defaults. Everything is saved in your browser.

### 🔁 Timezone converter
- **Type anything**: city (`Tokyo`), country (`Japan`), abbreviation (`JST`, `CST China`), IANA ID (`Asia/Tokyo`) or a **raw offset** (`UTC-5`, `GMT+5:30`, `-3`).
- **Converts as you type**, swapping re-converts, and it tells you the gap: *"Tokyo is 3h 30m ahead of Kolkata (next day)"*.
- **Explains ambiguous abbreviations**: `CST`, `BST`, `AST`, `IST` and `GMT` each mean more than one zone, so ZoneTimes shows how it read them.
- **Validates input**: impossible dates (`31-02`) and times (`25:99`) get a clear message instead of a wrong answer.
- **Flexible time entry**: `8`, `8:30`, `0830`, `8:30pm` or 24-hour `20:30`, plus a keyboard-friendly calendar.

### 📖 Timezone guide
A searchable reference of **85+ time zones and 470+ major cities** across every continent, each with its offsets. Every abbreviation in it (like `IST Ireland`, `MST Arizona` or `AMT Amazon`) also works in the converter. Tap a city to add its clock.

### 🎨 Themes
**Slate** and **Forest Eclipse** (dark), **Cloud** and **Mint Glass** (light). Your first visit follows your device's light/dark setting, and the theme loads before the page paints, so there's no flash.

### ♿ Accessible & fast
- Full keyboard support: <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Enter</kbd> <kbd>Esc</kbd> in every dropdown, arrow keys in the calendar, a focus-trapped dialog, a skip link and visible focus rings.
- Proper ARIA combobox/listbox semantics and labelled controls. Respects `prefers-reduced-motion`.
- Search runs in **under 1 ms** per keystroke. Clocks update once per minute (the hero once per second) and **pause in background tabs**.
- Installable as a web app (manifest + icons).

---

## 📸 Screenshots

<table>
  <tr>
    <td width="68%"><img src="media/screenshots/desktop-light.png" alt="Light theme" /></td>
    <td width="32%" rowspan="2"><img src="media/screenshots/mobile.png" alt="Mobile layout" /></td>
  </tr>
  <tr>
    <td><img src="media/screenshots/converter.png" alt="Converting 9:00 AM IST to UTC-5" /></td>
  </tr>
</table>

---

## 🚀 Getting started

No build step and no install. It's just three files.

```bash
git clone https://github.com/AdityaKrishnamurthy/ZoneTimes.git
cd ZoneTimes

# open index.html directly, or serve it:
npx serve .
# or
python -m http.server 8000
```

### Deploy
Drop the folder on any static host. The live site deploys from `main` on **Netlify** with:

| Setting | Value |
|---|---|
| Build command | *(none)* |
| Publish directory | `/` (repo root) |

---

## 🧭 How to use

| I want to… | Do this |
|---|---|
| **Add a clock** | Type a city, country, abbreviation or `UTC±N` in the top search, then pick a result (<kbd>↑</kbd><kbd>↓</kbd> + <kbd>Enter</kbd> works too). |
| **Remove a clock** | Hover a card and click **×**. Changed your mind? Hit **Undo**. |
| **Sort clocks** | Toggle **Your order / By time** above the grid. |
| **Convert a time** | Open **Time Converter**, fill *From* and *To*, set the date and time. The result updates live. |
| **Use right now** | Click **Now** to fill the current time in the *From* zone. |
| **Look up an abbreviation** | Click the **ⓘ** button to open the guide and filter it. |
| **Change theme** | Use the palette button for themes, or the moon/sun button for light/dark. |

**Default clocks:** your local time → UTC → GMT → New York → London → Tokyo → Beijing → Berlin.

---

## 🛠 Tech stack

| | |
|---|---|
| **Markup** | Semantic HTML5, inline SVG icon sprite |
| **Styles** | CSS custom properties (themes), Grid & Flexbox, `color-mix()` |
| **Logic** | Vanilla JavaScript: `Intl.DateTimeFormat`, `Intl.supportedValuesOf`, `localStorage` |
| **Tooling** | None: no framework, no bundler, no dependencies |

<details>
<summary><b>Project structure</b></summary>

```
ZoneTimes/
├── index.html            # markup, icon sprite, pre-paint theme script
├── style.css             # themes, layout, components
├── script.js             # timezone engine, search, converter, UI
├── manifest.webmanifest  # installable web app
└── media/
    ├── icon-*.png, favicon-32.png, apple-touch-icon.png
    ├── og-image.png      # 1200×630 social preview
    └── screenshots/
```
</details>

<details>
<summary><b>How the timezone engine stays fast and correct</b></summary>

- **Cached `Intl` formatters**: each zone/format pair is created once and reused, because creating a formatter is far more expensive than using one.
- **Search index built once**: zone names, labels, aliases, guide cities and abbreviations are pre-lowercased on first search.
- **Offsets from wall-clock parts**: offsets are computed from `formatToParts`, so DST, half-hour (`+5:30`) and 45-minute (`+5:45`) zones are always right.
- **Fixed offsets**: `UTC-5` maps to `Etc/GMT+5` (POSIX names invert the sign). Non-whole-hour offsets use `+05:30` identifiers where supported, or a matching no-DST zone otherwise.
</details>

---

## 📄 License

Released under the [MIT License](LICENCE).

<div align="center">

Made by **[AdityaKrishnamurthy](https://github.com/AdityaKrishnamurthy)** · ⭐ Star the repo if ZoneTimes saves you some mental math!

</div>
