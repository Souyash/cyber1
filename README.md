# TrapsDetect website

A static website built from the TrapsDetect design: plain HTML, CSS and JavaScript.
No framework, no build step and no server code. Upload the folder to any web host and it runs.

## What's inside

```
index.html            Home (team switcher, services explorer)
red-team.html         Red Team · Offensive Security
blue-team.html        Blue Team · Defensive Security
ai-security.html      AI Security & Agentic
infrastructure.html   Secure Infrastructure
shield.html           Shield · Personal & Small Office
academy.html          Academy · Training & Awareness
contact.html          Contact form
site.webmanifest      App icon settings
assets/
  css/common.css      Shared styles (header, footer, cookie banner, chat)
  css/fonts.css       Self-hosted Inter + Space Grotesk
  css/pages/*.css     Page styles and animations
  js/config.js        YOUR SETTINGS: form endpoints, CRM hook, cookie hook
  js/data.js          Text used by interactive parts (menus, team switcher, chat)
  js/site.js          Site behaviour (no dependencies)
  fonts/              Font files (SIL Open Font License)
  img/                Favicons, app icons, logos, social share image
```

## Run it on your computer

Double-clicking `index.html` works, but a local server behaves exactly like real hosting:

```
cd trapsdetect-website
python3 -m http.server 8080
```

Then open http://localhost:8080

## Host it

Any static host works. Upload everything inside this folder (keep the structure):

- **Netlify:** drag the folder onto https://app.netlify.com/drop
- **Cloudflare Pages / Vercel:** create a project and upload the folder (no build command, output = root)
- **GitHub Pages:** push the files to a repository, then Settings → Pages → deploy from branch
- **cPanel / shared hosting:** upload the files into `public_html`

All paths are relative, so the site also works inside a subfolder.

## Connect the contact form and chat (assets/js/config.js)

Out of the box, forms show their success message but don't send anything. To receive leads:

1. Create a form endpoint, for example a free Formspree form (https://formspree.io), Getform or Basin,
   or use your CRM's web-form/webhook URL.
2. Paste the URL into `contactEndpoint` (contact page) and `chatEndpoint` (the "Need help?" chat).

Each submission includes the visitor's details, the chosen team, the selected services (contact form)
or the chat topic, and the page it came from.

To use your CRM's own live chat (Zoho SalesIQ, HubSpot, Freshchat, Tawk.to, ...), paste its embed
script just before `</body>` on every page, or load it from `onConsent` in `config.js`, and remove
the `<div data-dc="CookieBot">` block if you no longer want the built-in assistant.

## Cookies

The banner stores the visitor's choice in the browser (`localStorage`) and fires `onConsent`
in `config.js` with their preferences. Load analytics or marketing scripts there only when allowed.
Link "Cookie Policy", "Privacy Policy", "Terms of Service" and "Responsible Disclosure" to your real
policy pages (they currently point to `#`).

## Fill in the placeholders

Search all files for these and replace them with your details:

| Placeholder        | Where                                  |
|--------------------|----------------------------------------|
| `[YOUR EMAIL]`     | Footer and contact page                |
| `[YOUR PHONE]`     | Footer and contact page                |
| `[YOUR ADDRESS]`   | Footer and contact page                |
| `[RESPONSE TIME]`  | Contact and Red Team pages             |
| `[YOUR PRICE]`     | Shield plan cards                      |
| `[YOUR CRM]`       | "Powered by" line in the chat          |

Also update the social links in the footer (LinkedIn, X, GitHub) with your profile URLs.

## Editing text

- Static text (headings, paragraphs, cards) is plain HTML. Edit it in the page files.
  The header, footer, cookie banner and chat appear on every page, so change them in each file.
- Text that changes as visitors click (team switcher, header menus, rotating header lines,
  contact form services, chat replies) lives in `assets/js/data.js`. Some of it is also in
  `<template>` blocks at the bottom of `index.html` and `contact.html`, so change it in both places.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile.
