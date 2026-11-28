# QNEX Digital Solutions — Website

A mobile-first static website built with plain HTML, CSS and JavaScript. No framework or build step is required.

## Run locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing — important configuration

Edit `config.js`:

- `email`: the real public business email address.
- `whatsappNumber`: digits only, including country code. For Nepal use `977` followed by the number. Remove the `X` placeholder.
- `phoneDisplay`: public-facing phone number.
- `location`: preferred business location wording.
- `social`: add full URLs for Instagram, Facebook, TikTok and LinkedIn. Empty values are not shown.

Also update the JSON-LD email and `sameAs` entries in `index.html` to match the real business details. Replace the concept portfolio cards with actual work and update the privacy/terms pages to reflect your final operating practices and any third-party tools you add.

## Contact form behaviour

The form validates required fields in the browser and opens the visitor's email application with a prefilled inquiry addressed to the configured email. The visitor must press Send. This static version does not store or transmit submissions and does not require a backend. For direct form delivery without the visitor's email app, connect a form service or your own backend before launch.

## Deploy to a custom domain

Upload the contents of this folder (not the outer folder) to your hosting provider's web root, commonly `public_html` on shared hosting. Point your domain's DNS A/AAAA records or nameservers to the hosting provider, enable HTTPS/SSL, and test both the root domain and `www` version. DNS and SSL settings depend on your registrar and host; domain connection cannot be completed from this code package alone.

## Included

- Responsive landing page: mobile, tablet, iPad and desktop breakpoints
- Mobile navigation, portfolio filters, FAQ accordions, reveal-on-scroll effects
- Service inquiry links that preselect the contact form service
- WhatsApp floating contact shortcut (requires a real number in `config.js`)
- Email inquiry handoff with client-side validation
- Privacy Policy and Terms & Conditions starter pages
- SEO metadata, Open Graph basics, JSON-LD business schema and favicon

## Launch checklist

- [ ] Set real email, phone, WhatsApp and social URLs in `config.js`
- [ ] Confirm business name, location and contact details
- [ ] Replace concept portfolio visuals and add real testimonials only with permission
- [ ] Review legal pages for your actual data practices and local legal requirements
- [ ] Decide whether to add a server-side or hosted contact form
- [ ] Add analytics only after configuring any required privacy notice/consent
- [ ] Upload files, point DNS, enable SSL and test on real devices
