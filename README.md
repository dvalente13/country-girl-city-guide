# Country Girl City Guide

A five-page website for people balancing country roots with city life. The guide combines practical city-living tips with country-inspired style ideas in a welcoming, easy-to-use design.

## Live website

https://dvalente13.github.io/country-girl-city-guide/

## Project features

- Five connected pages with consistent navigation and styling.
- English and Portuguese language switching.
- JavaScript Internationalization API (`Intl`) for localized date formatting.
- Dark and light appearance toggle.
- Responsive layout for desktop and mobile screens.
- Contact form interface with required-field checks and on-screen demo feedback.

> **Contact form note:** The form is currently a front-end demonstration. It does not send messages to an email inbox or server. To accept real messages, connect it to a form service or backend.

## Website pages

| File | Purpose |
|---|---|
| `index.html` | Home page and introduction |
| `about.html` | About the guide and its purpose |
| `tips.html` | Country-to-city tips |
| `style.html` | Style and outfit ideas |
| `contact.html` | Contact form demonstration |

## Codebase guide

| File | What it does |
|---|---|
| `styles.css` | Shared colors, typography, layout, responsive rules, and theme styling |
| `script.js` | Shared interactive behavior, including theme controls and form feedback |
| `i18n.js` | Language selection and translation loading/updates |
| `translations.json` | English and Portuguese text used by the language switcher |
| `translations-fallback.js` | Fallback translation data if the JSON resource cannot be loaded |
| `README.md` | Project guide and code documentation |

The HTML files contain the content and page structure. The shared CSS file controls the overall appearance so changes to common styles can be made in one place.

## How to run the website

### Option 1: Open locally

1. Download this repository as a ZIP file and extract it.
2. Keep all files in the same project folder; do not separate the HTML, CSS, or JavaScript files.
3. Open `index.html` in a modern web browser.
4. Use the navigation to visit the other pages.

For the most reliable local testing of translation files, run the folder with a simple local web server (for example, the VS Code Live Server extension), because some browsers restrict loading local JSON files directly.

### Option 2: View the published website

Open the live website at https://dvalente13.github.io/country-girl-city-guide/.

## How a client can manage website content

A client or site maintainer can update the website without rebuilding the whole project:

- **Edit page wording:** Open the relevant HTML file (for example, `tips.html`) in a code editor and change the text inside the appropriate content section. Keep the existing HTML tags and attributes in place.
- **Edit translations:** Update the matching English and Portuguese entries in `translations.json`. Keep the translation keys unchanged so the language switcher can find the text. If the fallback file is used by the site, update the corresponding entries in `translations-fallback.js` as well.
- **Change colors, fonts, or layout:** Edit the CSS rules in `styles.css`. Shared styles should be changed there rather than adding different styles to every page.
- **Change interactive behavior:** Review `script.js` for theme and form behavior and `i18n.js` for language behavior. Make a backup before changing JavaScript.
- **Add or replace images:** Add the image file to the project and update the relevant image `src` and descriptive `alt` text in the appropriate HTML page. Keep image paths relative to the HTML files.
- **Publish updates:** Commit and push the changed files to the repository's `main` branch. GitHub Pages publishes the updated site from that branch.

## Technologies

HTML, CSS, JavaScript, Tailwind CSS utilities, Font Awesome icons, Google Fonts, and the JavaScript Intl API.

## Testing notes

Scores recorded during the course project review:
- Google PageSpeed Insights / Lighthouse: Desktop 99; Mobile 80.
- AccessibilityChecker.org: 72.

These are historical results from the testing session and may change after code updates or when testing tools change.

## Future improvements

1. Connect the contact form to a real submission service.
2. Continue accessibility testing with keyboard-only navigation and screen readers.
3. Review mobile performance and optimize images or scripts where helpful.
4. Re-run performance and accessibility checks after significant updates.

## Source repository

https://github.com/dvalente13/country-girl-city-guide
