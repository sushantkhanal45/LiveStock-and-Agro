# Enlighten Agro & Livestock Pvt. Ltd. — Website

Multi-page company website for **Enlighten Agro & Livestock Pvt. Ltd.** (Est. 2026),
Mahagadhimai-05, Kabahi Jabadi, Bara, Nepal.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** and
**lucide-react**. Every page is pre-rendered to plain HTML in `out/`, so it runs on
Vercel, Netlify, cPanel or any static host with no server. Order inquiries go straight
into a **Google Sheet** through a Google Apps Script web app.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in the two values (see "Environment variables")
npm run dev                  # http://localhost:3000
```

## Pages

| URL | Purpose |
| --- | --- |
| `/` | Home: hero, product categories, featured products, company snapshot, farming model, operations, why us, ordering steps |
| `/about/` | Story, mission & vision, values, company profile |
| `/products/` | Full catalogue with category tabs and instant search (English or Nepali) |
| `/products/<slug>/` | One page per product (8 pages): overview, highlights, buyers, order card, related products |
| `/operations/` | The 6 registered operations (व्यवसायका कारोबारहरु) + interactive integrated-farming loop |
| `/wholesale/` | Who we supply, ordering process, FAQ |
| `/contact/` | Inquiry form (Google Sheets), call / WhatsApp, map, FAQ |
| `/privacy/` | Privacy notice for the inquiry form |
| `/credits/` | Licence credits for the illustrative product photos |
| 404 | Branded "page not found" with product shortcuts |

Every page has its own title, description, canonical URL, social preview image and
schema.org structured data (Organization, Product, BreadcrumbList, FAQPage).
`sitemap.xml`, `robots.txt` and a web manifest are generated at build time.

**Pre-filled inquiries:** any link to `/contact/?product=<slug>&type=wholesale|retail|partnership`
opens the form with that product and inquiry type already selected. Use the helper
`inquiryHref()` in `src/lib/routes.ts` to build these links.

**Always-on contact:** phones get a bottom bar (Call · WhatsApp · Get a Quote), and
desktops get a floating WhatsApp button.

---

## Architecture

```
src/
  app/                      routes only: each page composes sections + sets metadata
    layout.tsx              fonts, default metadata, Navbar/Footer/ContactDock, org JSON-LD
    page.tsx                home
    about/ products/ products/[slug]/ operations/ wholesale/ contact/ privacy/
    not-found.tsx  sitemap.ts  robots.ts  manifest.ts  favicon.ico  icon.png  apple-icon.png
  content/                  ✏️ ALL business content lives here (typed)
    company.ts              name, address, phones, contact person, logo assets
    products.ts             the 8 products: text, highlights, buyers, order details, photo
    operations.ts           6 registered operations, farming-loop steps, "why us" points
    faqs.ts                 ordering FAQ
  components/
    brand/                  Logo, WhatsApp icon
    layout/                 Navbar (+ products menu, mobile drawer), Footer, ContactDock
    ui/                     Button, Section/Container/SectionHeading, PageHeader (+breadcrumbs), JsonLd
    sections/               HomeHero, FarmingLoop, OperationsGrid, OrderProcess, ValueProps, FaqList, CtaBand
    products/               ProductCard, ProductMedia, ProductExplorer
    contact/                InquiryForm, ContactChannels
  lib/
    routes.ts               every URL + inquiryHref() + main navigation
    seo.ts                  pageMetadata(), absoluteUrl(), SITE_URL, OG image
    schema.ts               JSON-LD builders
    inquiry.ts              inquiry types + submitInquiry() (Google Sheets webhook)
    contact.ts              tel:/WhatsApp/map links, Nepal phone validation
    cn.ts                   className helper
public/
  logo.jpg                  original official logo
  brand/crest-*.webp        optimised round crest (128/256/512) used in the UI
  og-image.jpg              1200×630 social preview
  .htaccess                 404 page + caching for Apache/cPanel
```

**Design decisions**

- **Server Components by default.** Only the interactive pieces ship JavaScript
  (navbar, product explorer, farming loop, inquiry form); everything else is static HTML.
- **Content separated from layout.** Editing `src/content/*` updates every page,
  the footer, the navbar menu, the sitemap and the structured data together.
- **Static product pages** come from `generateStaticParams`; unknown slugs return 404
  (`dynamicParams = false`).
- **`trailingSlash: true`** writes `about/index.html` etc., so clean URLs work on any
  static host without rewrite rules.
- **Works without JavaScript:** navigation, FAQ (`<details>`), the inquiry form
  markup and scroll animations (CSS scroll-driven, skipped if unsupported or if the
  visitor prefers reduced motion).

---

## Editing content

| To change… | Edit |
| --- | --- |
| Phone numbers, address, contact person | `src/content/company.ts` |
| Product text, highlights, order details | `src/content/products.ts` |
| Add a product | add an entry to `PRODUCTS` in `src/content/products.ts`; its page, menu link, sitemap entry and form option appear automatically |
| Registered operations / farming steps | `src/content/operations.ts` |
| FAQ | `src/content/faqs.ts` |
| Brand colours & fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |

### Product photos

Each product uses two WebP files in `public/images/products/`:
`<slug>.webp` (1600×1000, detail page) and `<slug>-card.webp` (800×500, cards).
Alt text and licence credits are in `src/content/photos.ts`.

The home page hero is a full-screen slideshow of the five photos that hold up best at
that size (paddy, goats, fish, vegetables, chicks). Its copies live in
`public/images/hero/<slug>.webp`: 1440×900, compressed to about 150 KB or less, because
the first one is the page's largest image. The list, order and phone crop point (`focus`)
are in `SLIDE_PHOTOS` in `src/components/sections/HomeHero.tsx`. When you replace one of
these product photos, replace its hero copy too.

The current photos are **illustrative, freely licensed images from Wikimedia
Commons** (CC BY / CC BY-SA), not photos of the Enlighten Agro farm. The licences
require credit: they are all listed on the `/credits/` page, linked from the footer of
every page. Keep that page and link in place while these photos are used.

**Replacing with your own farm photos (recommended):** take landscape photos, save
both sizes under the same file names (overwrite the old ones), then remove that
product's `credit` in `src/content/photos.ts` and update its `alt` text. Your own
photos need no credit, and once none remain you can drop the Photo Credits link from
the footer.

### Page banners

The banner at the top of every inner page (About, Products, Operations, Wholesale,
Contact, and a shared default for product, privacy and credits pages) has its own
background photo in `public/images/banners/<key>.webp` (1600×800). The list and the
phone crop point (`focus`) are in `PAGE_BANNERS` in `src/content/photos.ts`, and a page
picks one with `<PageHeader banner="about" …>`.

These are **public domain** (CC0, or US-government USAID photos), so they need no
credit and do not appear on `/credits/`. None of them is used anywhere else on the site.
They sit under a dark green tint, so they are softened and compressed to about 100 KB.
To use your own photo, overwrite the file and set its `license` to `"Own photo"`.

---

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live site address, e.g. `https://www.yourdomain.com.np`. Used for canonical URLs, sitemap, robots.txt and social previews. **Set this before going live.** |
| `NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL` | Google Apps Script `/exec` URL that receives inquiries (setup below). |

Both are baked in at **build time**, so rebuild after changing them.

---

## Connect the form to Google Sheets

### 1. Create the sheet

1. Go to <https://sheets.google.com> and create a new blank spreadsheet, e.g.
   **"Enlighten Agro – Website Inquiries"**.
2. You don't need to add headers; the script creates an `Inquiries` tab with headers
   on the first submission.

### 2. Add the Apps Script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste the script below (the same code is saved in
   [`google-apps-script/Code.gs`](google-apps-script/Code.gs) for easy copying).
3. Click **Save** (💾).

```javascript
/**
 * Enlighten Agro & Livestock — website inquiry webhook.
 * Receives JSON (sent as text/plain) from the website form and appends a row.
 */
const SHEET_NAME = 'Inquiries';
const HEADERS = [
  'Timestamp',
  'Full Name',
  'Phone',
  'Commodity / Product',
  'Commodity ID',
  'Inquiry Type',
  'Quantity / Message',
  'Page URL',
];

// Optional: put an email address here to get notified of every new inquiry.
const NOTIFY_EMAIL = '';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // avoid two submissions writing the same row

  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Basic validation: name and phone are required.
    if (!data.name || !data.phone) {
      return json({ ok: false, error: 'Missing name or phone' });
    }

    const sheet = getSheet();
    const row = [
      data.timestamp ? new Date(data.timestamp) : new Date(),
      clean(data.name),
      clean(data.phone),
      clean(data.commodity),
      clean(data.commodityId),
      clean(data.inquiryType),
      clean(data.message),
      clean(data.source),
    ];
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: 'New website inquiry: ' + row[3] + ' (' + row[5] + ')',
        body: HEADERS.map(function (h, i) { return h + ': ' + row[i]; }).join('\n'),
      });
    }

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Visit the /exec URL in a browser to check the deployment is live. */
function doGet() {
  return json({ ok: true, service: 'Enlighten Agro inquiry webhook' });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#14451D')
      .setFontColor('#F9F8F3');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Trim, cap length and stop spreadsheet formula injection (=, +, -, @). */
function clean(value) {
  let s = String(value == null ? '' : value).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### 3. Deploy it as a Web App

1. Click **Deploy → New deployment**.
2. Click the ⚙️ gear next to "Select type" and choose **Web app**.
3. Set:
   - **Description:** `Website inquiries`
   - **Execute as:** **Me** (your Google account)
   - **Who has access:** **Anyone**
4. Click **Deploy**, then **Authorize access**, pick your Google account, and allow
   the permissions. If Google shows "unverified app", click **Advanced → Go to … (unsafe)**;
   it's your own script.
5. Copy the **Web app URL**. It looks like
   `https://script.google.com/macros/s/AKfy…/exec`.
6. Optional check: open that URL in a browser. You should see
   `{"ok":true,"service":"Enlighten Agro inquiry webhook"}`.

> **Changed the script later?** Go to **Deploy → Manage deployments → ✏️ Edit →
> Version: New version → Deploy**. Without this, the URL keeps running the old code.

### 4. Add the URL to the website

Put the URL in `.env.local` (for local dev) **and** in your hosting provider's
environment variables:

```env
NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/AKfy.../exec
```

`NEXT_PUBLIC_` variables are baked in **at build time**, so **rebuild** after setting
or changing the URL.

### How the form sends data

The form sends a `POST` with `mode: "no-cors"` and
`Content-Type: text/plain;charset=utf-8`. That avoids the CORS preflight, which Apps
Script can't answer. The browser can't read the response, so the site shows success
once the request has gone out. Check the sheet to confirm rows arrive.

Payload fields: `timestamp, name, phone, commodity, commodityId, inquiryType, message, source`.

**If the URL is not set**, the form still validates. Instead of submitting, it shows a
prompt with a **WhatsApp button prefilled with the visitor's inquiry** and
click-to-call buttons, so no lead is lost while the sheet is being set up.

A hidden "honeypot" field quietly discards simple spam bots.

---

## Build the static site

```bash
npm run build
```

This creates the **`out/`** folder: plain HTML, CSS, JS and images. To preview it
locally:

```bash
npx serve out
```

### Deploy

| Host | How |
| --- | --- |
| **Vercel** | Import the repo. Framework: Next.js. Add `NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL` under *Settings → Environment Variables*, then redeploy. |
| **Netlify** | Build command `npm run build`, publish directory `out`. Add the env var under *Site configuration → Environment variables*. |
| **cPanel / any static host** | Run `npm run build` locally with `.env.local` filled in, then upload the **contents** of `out/` into `public_html/` (File Manager or FTP). Include the hidden `.htaccess` file; it serves the branded 404 page. |

---

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |
