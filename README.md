# Destined Hearts Organisation website

A responsive, dependency-free static website built with semantic HTML, CSS and vanilla JavaScript.

## Project overview

The site presents the organisation's mission, programmes, impact placeholders, gallery, donation guidance, ways to get involved and contact options.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Local WOFF2 fonts
- Local WebP/SVG images

## Run locally

Open `index.html` directly, or use a static server:

```powershell
cd "C:\Users\CAPTAIN\Desktop\Destined Hearts Organisation"
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Folder structure

- `index.html` - main website
- `privacy.html`, `terms.html`, `404.html` - supporting pages
- `styles.css` - shared presentation
- `js/site-config.js` - contact and payment configuration
- `js/main.js` - navigation, FAQ, gallery, donation and form behaviour
- `images/logo/` - official and replaceable logo assets
- `images/leadership/` - approved leadership photographs
- `images/hero/` - homepage hero image
- `images/children/` - children programme photography
- `images/disability-inclusion/` - disability inclusion photography
- `images/community-outreach/` - community outreach photography
- `images/food-distribution/` - food and essential supplies photography
- `images/volunteers/` - volunteer photography
- `images/gallery/` - additional gallery imagery
- `images/backgrounds/` - decorative background assets
- `_candidates/` - unorganised candidate images; do not publish images from this folder until reviewed for suitability and rights

## Replace the logo

The supplied official logo is stored at `images/logo/official-logo.png`. The header and footer reference this file directly. Replace that file to update the logo across the website. The older `images/logo/logo.svg` is a temporary fallback asset. The brand colours are CSS custom properties at the top of `styles.css`, beginning with `--navy`, `--green` and `--gold`.

## Replace or add images

Place approved WebP or AVIF images in the matching folder. Update the relevant `src` and `alt` attributes in `index.html`. Keep photos high quality but appropriately sized. Never present stock photography as a verified organisational event.

Before publishing any real beneficiary photo, obtain appropriate informed consent and guardian consent for minors. Keep source and licence records outside the public page if needed.

## Update contact details

Edit `js/site-config.js` and the matching footer/contact links in `index.html`. Keep local, international and WhatsApp number formats consistent.

## Update M-PESA details

Current settings are in `js/site-config.js`:

```javascript
paymentMethod: "phone",
phoneNumber: "0710870445",
phoneDisplay: "0710 870 445",
tillNumber: "",
paybillNumber: "",
accountReference: "",
recipientName: "",
```

The page is currently configured for M-PESA Send Money to a registered phone number, not Paybill or Till.

The confirmed M-PESA recipient name is `Antony Aoko`. Keep it in `recipientName` unless the organisation supplies a change in writing.

To switch to a Till:

1. Confirm the Till Number with Safaricom and the organisation.
2. Set `paymentMethod` to `"till"`.
3. Set `tillNumber`.
4. Keep `paybillNumber` empty.

To switch to Paybill, set `paymentMethod` to `"paybill"`, set `paybillNumber`, and only set `accountReference` if it is required.

The relevant field is displayed automatically. The website does not send or confirm payments.

## Future Daraja integration

Do not place Daraja credentials in HTML, CSS or JavaScript. A future integration requires an authorised backend, server-side Safaricom credentials, HTTPS, validated callbacks and organisation approval. Consumer keys, secrets, passkeys and access tokens must remain in server environment variables.

## Deploy with Cloudflare Pages

1. Upload the project to a Git repository.
2. In Cloudflare Pages, choose **Create > Pages > Connect to Git**.
3. Select the repository.
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: `/` or `.`.
7. Set custom 404 handling to serve `404.html` if using a framework-free Pages configuration.

The project can also be deployed to any static web host.

## Remaining production requirements

- Supply and approve the official logo.
- Supply verified M-PESA recipient name.
- Replace illustrative stock images with properly licensed or organisation-owned images.
- Supply verified impact figures, programme changes and approved organisational history.
- Supply any confirmed physical street address before adding a map.
- Connect a secure backend or email service if the organisation wants actual form submission.
- Add analytics, cookies or consent controls only after choosing an approved implementation.
