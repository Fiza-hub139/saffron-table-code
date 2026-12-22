# Decision note

The customer is on a slow 3G phone and wants a price and a way to order, so everything else had to justify its bytes.

I left out food photos. Good ones don't exist yet, and large images would delay the menu. Tiny SVG drawings illustrate the hero and dishes. When real photos arrive, I would add only a few, as compressed WebP with fixed dimensions, loaded lazily.

I left out web fonts. Georgia and the system font cost no downloads and cause no text flash.

I left out animation, carousel, icon and UI libraries. None helps someone choose dinner.

I left out an embedded map, which loads heavy third-party code. A plain Google Maps link does the job on demand.

I left out online checkout and payment. A small order builder totals the dishes and writes the WhatsApp message, with no server, account or extra library.

React was requested, but its JavaScript is the largest download. To stop it blocking the page, the HTML and CSS are generated at build time, so the menu and order button appear before the script arrives. Filtering and the order builder work once it loads; until then, every dish is shown.

For a stricter budget, I would replace React with a few lines of plain JavaScript.
