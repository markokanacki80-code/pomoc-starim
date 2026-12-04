# Pomoć starim

Responsive one-page website for coordinating everyday help for older adults: rides and accompaniment to doctors, banks and institutions, grocery shopping, and other errands. Interface copy is in Serbian Latin.

## Run locally

Open `index.html` in a browser. The site uses Google Fonts when an internet connection is available and falls back to system sans-serif fonts otherwise.

## Configure contact details before publishing

1. Open `app.js` and replace `unesite-email@primer.rs` in `CONTACT_EMAIL` with the real email address that should receive booking requests.
2. Replace the placeholder phone number `+381600000000` in `index.html` (both the `tel:` links and displayed contact details) with the real contact number.
3. The booking form validates required fields and prepares an email with the request details using the visitor's default email application. The visitor must press Send in that application to complete the request. This static site does not send email in the background; for that, connect a server-side endpoint or a form delivery provider.

No third-party form service or analytics is configured. Do not collect sensitive medical details through this form.
