# Grand Aura Marquee Website

A responsive wedding marquee / event venue landing page built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure and content
- `style.css` — responsive styling
- `script.js` — mobile menu, booking form, WhatsApp links and reveal animations

## Run locally
Open `index.html` in a browser. For local development, you can also use the VS Code Live Server extension.

## IMPORTANT: Customize before publishing
Open `script.js` and change:
```js
const WHATSAPP_NUMBER = "923001234567";
```
Use the real venue WhatsApp number in international format, without `+`, spaces or dashes.

Then update these sample details in `index.html`:
- Grand Aura name / logo initials
- Venue address and city
- Phone number and email
- Capacity, years of experience and number of halls
- Menu, packages, event descriptions and images

The sample photos are loaded from Unsplash over the internet. Replace them with photos supplied/authorized by the venue owner for the final website.

## Publish on GitHub Pages
1. Upload the contents of this folder to your GitHub repository (not the outer folder).
2. Open repository **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site.

You can also deploy the repository through Netlify.
