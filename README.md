# ZoneTimes

**ZoneTimes** is a sleek, responsive world clock web app with a built-in timezone converter. Track live clocks for major global time zones, search and add any IANA timezone by city name, and convert between timezones with accuracy.

---

## Features

- **Your Local Time**: A large hero clock with seconds, date, abbreviation and UTC offset.
- **Live World Clocks**: Each card shows time, day/night, "ahead/behind you", Today/Tomorrow/Yesterday, abbreviation (DST-aware) and UTC offset.
- **Fully Editable Grid**: Add any IANA timezone, remove any clock (with Undo), sort by your order or by time, reset to defaults. Saved in `localStorage`.
- **Fast Search**: City, country, abbreviation (IST, PST, CST China) or zone ID, with full keyboard support (↑/↓, Enter, Esc).
- **Timezone Converter**: Converts live as you type, validates dates and times, explains ambiguous abbreviations, shows the hour difference and day change.
- **Calendar Picker**: Keyboard-navigable date picker for mobile and desktop.
- **Themes**: Slate, Forest Eclipse, Cloud and Mint Glass, applied before first paint (no flash). Follows your OS light/dark preference by default.
- **Accessible**: Labelled controls, focus-trapped modal, ARIA combobox/listbox, visible focus rings, reduced-motion support.
- **Zero Dependencies**: Pure HTML5, CSS3 and modern JavaScript. Installable as a web app (manifest + icons).

---

## Tech Stack

- HTML5
- CSS3 (custom properties, glassmorphism, flexbox & grid)
- JavaScript (Intl.DateTimeFormat + Intl.supportedValuesOf APIs)
- No frameworks, no build tools

---

## How to Use

Open `index.html` in a browser, or serve with any static server:

```bash
npx serve .
```

### Search
Type a city name (e.g. "Kolkata", "New York"), abbreviation ("PST", "IST"), or timezone ID ("Asia/Tokyo") in the search bar. Click or tap a result to add it to your clock grid.

### Timezone Converter
Click **Time Converter** to expand the panel. Select From/To timezones by typing and choosing from the dropdown. Pick a date with the calendar icon or enter DD-MM-YYYY manually. Click **Convert** to see the result.

### Themes
Click the palette icon in the header to choose themes. Your selection is saved automatically.

---

## Author

Created by [AdityaKrishnamurthy](https://github.com/AdityaKrishnamurthy)
