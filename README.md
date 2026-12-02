# AC Service Siliguri — website

A plain HTML + CSS website with a small JavaScript file. It needs no build step and no server code.

## Pages

| URL | File | Main keyword |
|---|---|---|
| `/` | `index.html` | AC service in Siliguri |
| `/ac-repair/` | `ac-repair/index.html` | AC repair in Siliguri |
| `/ac-gas-filling/` | `ac-gas-filling/index.html` | AC gas filling in Siliguri |
| `/ac-installation/` | `ac-installation/index.html` | AC installation in Siliguri |
| `/areas/` | `areas/index.html` | AC service in Sevoke Road, Matigara… |
| `/contact/` | `contact/index.html` | Book AC service in Siliguri |

## Change these before going live (use Find & Replace in all files)

| Find | Replace with |
|---|---|
| `90000 00000` | Your phone number as shown, e.g. `98321 12345` |
| `919000000000` | Your number with 91 and no spaces, e.g. `919832112345` (used for calls and WhatsApp, also in `js/main.js`) |
| `Your Shop Address` | Your real shop address |
| `734001` | Your PIN code |
| `acservicesiliguri.online` | Your real domain, if it's different |

Also check:
- **Prices:** these are sample prices. Change them to your real prices in every page.
- **Working hours:** "8 AM – 9 PM, all 7 days". Change if different.
- **Promises:** "same-day visit", "warranty" and similar. Keep only the ones you really offer.
- **Map location:** in `index.html` the `latitude` / `longitude` values point to central Siliguri. Put your shop's location (right-click your shop on Google Maps to copy it).

## Put it online free (Cloudflare Pages)

1. Make a free account at https://dash.cloudflare.com
2. Go to **Workers & Pages → Create → Pages → Upload assets**.
3. Drag the whole `acservicesiliguri` folder in and click **Deploy**.
4. Open **Custom domains** and add your domain (e.g. `acservicesiliguri.online`). Follow the steps it shows.

## After it's live

1. Add the site to **Google Search Console** (https://search.google.com/search-console) and submit `https://yourdomain/sitemap.xml`.
2. Put the website link in your **Google Business Profile**.
3. Use the exact same business name, address and phone on Google, JustDial and the website.
4. Test the speed at https://pagespeed.web.dev
# AC
