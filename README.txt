COUNTRY GIRL CITY GUIDE — MODULE 3: CONTENT & STYLING

Files included:
- index.html: Home page
- about.html: About page
- tips.html: Country-to-City Tips page
- style.html: Style & Outfit Ideas page
- contact.html: Contact form page
- styles.css: Shared color palette, typography, spacing, responsive layout, and styling
- script.js: Contact form validation and confirmation message

How to preview:
1. Extract this ZIP folder.
2. Open index.html in a web browser.
3. Use the navigation menu to visit all five pages.

Design system:
- Cream backgrounds: #F8F4EC
- Dark brown text/navigation: #392C25
- Sage green accents: #A6B39A
- Denim blue accent: #7896A9
- Dusty pink accent: #D8A9A8
- Headings: Playfair Display
- Body text: DM Sans

Notes:
- Images and Google Fonts load from the internet, so an internet connection is needed to display them.
- Video items link to YouTube search results for relevant video inspiration.
- The contact form is a front-end demonstration. It validates entries and displays a confirmation message but does not send or store messages.


MODULE 4 - INTERNATIONALIZATION AND LOCALIZATION
Open index.html in your browser. Use the English / Português buttons in the header to switch languages.
The selection persists across the five pages (when browser storage is available).
Translations are maintained in translations.json, with translations-fallback.js for local file:// previews.
i18n.js uses Intl.DateTimeFormat with en-US and pt-BR locales to display the current date in each page footer.
The original contact form remains a demo and does not send messages.
For reliable testing, use a local server (for example: python -m http.server 8000) and visit http://localhost:8000.


MODULE 5 - ADVANCED STYLING & INTERACTIVITY

Updates included:
- Tailwind CSS CDN integration with the tw- utility prefix. The prefix prevents Tailwind's base styles from overriding the existing custom design.
- Font Awesome Free icon library integration on all five pages.
- A working light/dark theme toggle in the header of every page. The selected theme is saved in localStorage and carries across pages in the same browser.
- Existing English/Portuguese language switching and localized dates are retained.
- Existing contact form validation and confirmation behavior are retained.

To preview, extract the ZIP and open index.html. An internet connection is needed for Tailwind CDN, Font Awesome, Google Fonts, and remote images. For best results, run a local server as described above.
