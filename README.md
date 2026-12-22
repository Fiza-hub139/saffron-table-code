# Saffron Table

A one-page restaurant website for a sample business in Gujranwala, built with React and Tailwind CSS. It is designed for customers ordering from small phones on slow 3G connections.

## Features
- **Family deals, price sorting and repeat last order.**
- **Order sheet:** the order opens over the menu from the bottom bar, on all screen sizes.
- **Dish artwork:** add `photo` to a dish in `src/data.js` (file in `public/`) to show a real photo.
- **Hero:** restaurant name, headline, opening hours and a link to the menu.
- **Menu:** 10 dishes and 2 deals with short descriptions and prices in rupees, written as real text rather than an image.
- **Filter:** All, Deals, Desi, BBQ and Drinks buttons that update the list without reloading.
- **Order builder:** add or remove dishes, see the total, choose delivery or pickup, add a note and send it all as one WhatsApp message.
- **Search:** find dishes by name or description.
- **Saved order:** dish quantities stay on the device after a reload. Name and address are not saved.
- **Open or closed label:** based on Pakistan time. Change the hour rule in `App.jsx` with the timings.
- **Popular tags:** edit `POPULAR` in `src/data.js`.
- **Timings and location:** hours, address, Google Maps link and click-to-call.

## Tech stack
| Tool | Purpose |
|---|---|
| React 18 | Page components and filter state |
| Tailwind CSS 4 | Styling |
| Vite 6 | Development server and production build |

## Getting started
You need Node.js 22 or a current LTS release, and npm.

    npm install       # install dependencies
    npm run dev       # start the development server
    npm run build     # create the production site in dist/
    npm run preview   # serve the built site locally

Open the address shown in the terminal.

## Project structure
| File | What it does |
|---|---|
| `index.html` | Page shell, title and meta description |
| `src/App.jsx` | All page sections and the menu filter |
| `src/data.js` | Phone number, WhatsApp message, categories and dishes |
| `src/index.css` | Colours, heading font, focus and motion styles |
| `src/main.jsx` | Starts React in the browser |
| `src/entry-server.jsx` | Renders the page to HTML during the build |
| `scripts/prerender.js` | Inserts that HTML and the CSS into `dist/index.html` |
| `public/karahi.svg` | Hero illustration |
| `vite.config.js` | Vite, React and Tailwind setup |

## Customising
**Add a dish** by adding a row to `MENU` in `src/data.js`:

    ['BBQ', 'Dish name', 'Short description', 500],

The order is category, name, description, price. For a new category, also add it to `CATEGORIES`.

**Change the phone number** in `PHONE` (`src/data.js`), using the country code without `+`. Also change the number displayed in `src/App.jsx`.

**Change timings and address** in `src/App.jsx`. The hours appear in both the hero and the timings section.

**Change colours** in the `@theme` line of `src/index.css`.

## Performance
- The build puts the content into the HTML, so it appears before JavaScript loads. The filter works once JavaScript has loaded.
- No web fonts, photos or decorative libraries.
- Run a fresh speed test after changes.

## Accessibility
- Semantic landmarks and headings, a skip link and alt text.
- Visible keyboard focus and reduced-motion support.
- Filter buttons report their selected state, and the dish count is announced to screen readers.
- Main colour pairs have contrast of at least 6.6:1.
- A screen reader test and a Lighthouse audit are still to be done.

## Deployment
Run `npm run build` and upload the contents of `dist/` to any static host, such as Netlify or GitHub Pages.

## Before going live
The phone number, address, hours and prices are samples. Replace them all, including the map link and the footer's sample notice.
