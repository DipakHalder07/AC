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
| `/blog/` | `blog/index.html` | AC tips (5 posts, one folder each) |
| `/areas/` | `areas/index.html` | AC service in Sevoke Road, Matigara… |
| `/privacy-policy/` | `privacy-policy/index.html` | Privacy policy (update it if you add Google Analytics, ads or new forms) |
| `/contact/` | `contact/index.html` | Book AC service in Siliguri |

## Change these before going live (use Find & Replace in all files)

| Find | Replace with |
|---|---|
| `86175 13004` | Your phone number as shown (only if it changes) |
| `918617513004` | Same number with 91 and no spaces (calls, WhatsApp, schema and `js/main.js`) |
| `acservicesiliguri.online` | Your real domain, if it's different |

**Shop address:** the site is set up as a doorstep business with no street address. If customers can visit your shop, add the address to the footer, the contact page and the `address` part of the schema, exactly as it is on your Google Business Profile.

**After editing CSS or JS:** change `?v=20261203` to the new date in every page, so returning visitors get the new file.

**FAQ and prices:** each also appears in the `application/ld+json` block in the page's head. Change both places together.

**Microsoft Clarity:** the tracking code (project `zmwz93eibp`) is at the end of the `<head>` on every page. Copy it into any new page. The booking form has `data-clarity-mask="true"`, so keep that.

**Brand logos:** they are in `images/brands/` and show on the homepage after the hero. Lloyd, O General and IFB are text because no correct logo file was available. To use a logo, add the file and replace the `<span>` with an `<img>` like the others. Keep the "independent service provider" note under the grid.

Also check:
- **Prices:** these are sample prices. Change them to your real prices in every page.
- **Working hours:** "8 AM – 9 PM, all 7 days". Change if different.
- **Promises:** "same-day visit", "warranty" and similar. Keep only the ones you really offer.

## Hosting (live on Vercel)

The live address is `https://www.acservicesiliguri.online`. The address without `www` redirects to it, so every canonical link, the schema and the sitemap use `www`. Keep `www` as the main domain in Vercel. `vercel.json` sets caching and the ending slash on page addresses. Vercel does not use `_headers`, which is only for Cloudflare.

## Other option: put it online free (Cloudflare Pages)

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
