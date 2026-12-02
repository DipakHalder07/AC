# AC Service Siliguri — website

A plain HTML + CSS website with a small JavaScript file. It needs no build step and no server code.

## Pages

| URL | File | Main keyword |
|---|---|---|
| `/` | `index.html` | AC service in Siliguri |
| `/ac-repair/` | `ac-repair/index.html` | AC repair in Siliguri |
| `/ac-gas-filling/` | `ac-gas-filling/index.html` | AC gas filling in Siliguri |
| `/ac-installation/` | `ac-installation/index.html` | AC installation in Siliguri |
| `/ac-deep-cleaning/` | `ac-deep-cleaning/index.html` | AC deep cleaning in Siliguri |
| `/ac-amc/` | `ac-amc/index.html` | AC AMC in Siliguri |
| `/areas/` | `areas/index.html` | AC service in Sevoke Road, Matigara… |
| `/contact/` | `contact/index.html` | Book AC service in Siliguri |

## Change these before going live (use Find & Replace in all files)

| Find | Replace with |
|---|---|
| `86175 13004` | Your phone number as shown (only if it changes) |
| `918617513004` | Same number with 91 and no spaces (calls, WhatsApp, schema and `js/main.js`) |
| `acservicesiliguri.online` | Your real domain, if it's different |

**Shop address:** the site is set up as a doorstep business with no street address. If customers can visit your shop, add the address to the footer, the contact page and the `address` part of the schema, exactly as it is on your Google Business Profile.

**After editing CSS or JS:** change `?v=20261202` to the new date in every page, so returning visitors get the new file.

**FAQ and prices:** each also appears in the `application/ld+json` block in the page's head. Change both places together.

Also check:
- **Prices:** these are sample prices. Change them to your real prices in every page.
- **Working hours:** "8 AM – 9 PM, all 7 days". Change if different.
- **Promises:** "same-day visit", "warranty" and similar. Keep only the ones you really offer.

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
