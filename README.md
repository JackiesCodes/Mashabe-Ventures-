# Mashabe Ventures — Company Website

Static website for **Mashabe Ventures Proprietary Limited**, a Botswana-registered software and digital technology company.

## Files
- `index.html` — page content (Hero, Overview, Products & Revenue, How we operate, Company info, Contact)
- `styles.css` — styling (responsive, mobile menu)
- `script.js` — fills in company details, mobile nav, contact form
- `config.js` — **edit this file** to set your company details
- `assets/favicon.svg` — site icon

## Updating company details
Open `config.js` and fill in the CIPA UIN, BURS TIN, email, phone and addresses.
Any value left as `""` is hidden from the site automatically, so no placeholder text is ever shown to visitors.

The contact form opens the visitor's email app addressed to the `email` in `config.js`
(no server needed). Set the email before going live.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Deploying
It's plain HTML/CSS/JS, so it works on any static host: GitHub Pages, Netlify, Vercel or cPanel hosting.
