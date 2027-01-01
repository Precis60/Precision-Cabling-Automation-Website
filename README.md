# Precision Cabling & Automation

Public marketing website for Precision Cabling & Automation, Yarraville.

The site is a static React application (Vite) for GitHub Pages. It presents the practice — consultation, design, specification, installation, programming, and support — to residential and commercial clients.

Staff operations are not part of this website.

## Develop

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

```bash
npm run build
npm run preview
npm run lint
```

`npm run deploy` builds and publishes `dist/` with `gh-pages`.

## Contact form

Name, phone, email and a message are required. Site type, timeline and systems are optional.

- Set the repository secret `VITE_CONTACT_FORM_ENDPOINT` to send enquiries from the page. A Formspree endpoint looks like `https://formspree.io/f/xxxxxxxx`. Any URL that accepts the JSON body (`name`, `email`, `phone`, `siteType`, `systems`, `timeline`, `enquiryType`, `message`) works.
- **Until it is set, Send enquiry only opens the visitor's email app**, and enquiries can be lost.

Set the repository secret `VITE_PLAUSIBLE_DOMAIN` to count visits, phone-link clicks and sent enquiries with Plausible. Nothing loads while it is unset. The privacy policy changes its wording to match.

Secrets apply at the next deploy. Copy `.env.example` to `.env` for local values.

## Pages and addresses

`npm run build` writes a complete HTML file for every page, plus `sitemap.xml`, `robots.txt` and `404.html` (`scripts/prerender.js`). Old `#/` links are sent to the matching page. New pages need a route in `src/App.jsx` and an entry in `PAGES` in `src/entry-server.jsx`; pages added to `src/landingContent.js` get both automatically.

## Moving to precisioncabling.com.au

A push to `main` runs `.github/workflows/deploy.yml` and publishes to https://precis60.github.io/Precision-Cabling-Automation-Website/. To move to the custom domain:

1. At the DNS host, point the name at GitHub Pages. `www`: `CNAME` to `precis60.github.io`. Apex: `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Leave the mail (`MX` and `TXT`) records alone.
2. In the repository, under Settings, Secrets and variables, Actions, Variables, add `VITE_SITE_URL` with the value `https://www.precisioncabling.com.au/`, then run the deploy again. The build sets every address and writes the `CNAME` file.
3. Under Settings, Pages, confirm the custom domain and turn on Enforce HTTPS.
4. Cancel the Squarespace site once the new one answers on the domain.

Do steps 1 and 2 together: with the variable set, the site no longer loads at the github.io address.

## Content to fill in

- `src/projects.js`: published projects. The Work page and menu link appear with the first one.
- `src/credentials.js`: licences and insurance. Empty items stay hidden.
- `src/site.js`: email address and `legalName`, the registered entity, and `SOCIAL`, the Facebook and Instagram addresses.

## Contact details on the site

- Yarraville VIC 3013
- 0413 729 663
- jamie@projects-consultant.com

## Photographs

Illustrative images live in [`public/images`](public/images). [`public/images/README.md`](public/images/README.md) lists each slot: filename, where it appears, and the size and aspect to match when replacing it. Swap a file and keep the filename. The current files are Unsplash photographs under the [Unsplash License](https://unsplash.com/license). They are not projects of this practice, and not the premises.

## What this repository no longer contains

The embedded customer and staff application (CRM, dashboards, calendars, project editors, client portals, and the Express API under `backend/`) has been removed. If a Render service for that API is still running from an earlier deploy, shut it down. This site does not call it.
