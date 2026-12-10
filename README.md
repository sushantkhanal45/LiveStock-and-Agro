# Enlighten Agro & Livestock Pvt. Ltd. — Website

Static single-page website for **Enlighten Agro & Livestock Pvt. Ltd.** (Est. 2026),
Mahagadhimai-05, Kabahi Jabadi, Bara, Nepal.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** and
**lucide-react**. It builds to a plain static `out/` folder, so it runs on Vercel,
Netlify, cPanel or any static host without a server. The contact/order form
sends inquiries straight into a **Google Sheet** through a Google Apps Script web app.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then paste your Apps Script URL (see below)
npm run dev                  # http://localhost:3000
```

### Add the company logo

The official logo lives at **`public/logo.jpg`** (square image; it's shown in a
circular frame). To use a different file, change `logo` in `src/data/site.ts`; if
the new image has no white margin around the crest, set `logoZoom` to `1`. If the file is missing, a built-in vector crest showing
"Est. 2026" is shown instead, so the site never displays a broken image.

---

## Project structure

```
next.config.ts               output: "export", unoptimized images
.env.example                 NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL=
src/app/layout.tsx           fonts (Playfair Display, Plus Jakarta Sans, Noto Sans Devanagari) + SEO metadata
src/app/globals.css          brand palette & animations (Tailwind v4 @theme)
src/app/page.tsx             assembles the page
src/app/favicon.ico, icon.png, apple-icon.png   tab/home-screen icons (cut from logo.jpg)
src/data/site.ts             company name, address, phone numbers, map + nav links
src/data/commodities.ts      8 commodities, 6 registered operations, farming loop
src/components/
  Navbar.tsx                 top info bar + sticky glass navbar + mobile menu
  Hero.tsx                   hero with CTAs and emblem card
  CommodityGrid.tsx          filterable commodity explorer with "Inquire" buttons
  OperationsSection.tsx      bilingual registered operations + integrated farming loop
  WhyChooseUs.tsx            reasons to choose the farm
  ContactSection.tsx         inquiry form (Google Sheets), call/WhatsApp cards, map
  Footer.tsx                 footer
  InquiryContext.tsx         shared state: "Inquire" buttons preselect the form
  InquiryButton.tsx, Logo.tsx, icons.tsx
```

To change phone numbers, address or products, edit the files in `src/data/`.
Every section reads from them.

---

## Connect the form to Google Sheets

### 1. Create the sheet

1. Go to <https://sheets.google.com> and create a new blank spreadsheet, e.g.
   **"Enlighten Agro – Website Inquiries"**.
2. You don't need to add headers; the script creates an `Inquiries` tab with headers
   on the first submission.

### 2. Add the Apps Script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste the script below.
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
| **cPanel / any static host** | Run `npm run build` locally with `.env.local` filled in, then upload the **contents** of `out/` into `public_html/` (File Manager or FTP). |

---

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |
