# Deploying Cubed Digital Labs

## 1. Run it locally
```
npm install
npm run dev
```
Opens at http://localhost:5173

## 2. Build for production
```
npm run build
```
This creates a `dist/` folder — that's the entire site, ready to host.

## 3. Deploy to Netlify
Same drag-and-drop flow you used for House of Laundry:
1. Run `npm run build`
2. Go to netlify.com → **Add new site → Deploy manually**
3. Drag the `dist/` folder in
4. Netlify gives you a live `something.netlify.app` URL immediately

**Important for React Router:** this site uses client-side routing (`/about`, `/services`, etc. are not real files — React creates them in the browser). Netlify needs to know to serve `index.html` for all of them, or refreshing on `/about` will 404.

Create a file at `public/_redirects` (already included in this project) containing:
```
/*    /index.html   200
```
Vite copies anything in `public/` into `dist/` automatically, so this just works once you deploy.

**Better long-term option:** connect this project to a GitHub repo and link that repo in Netlify instead of dragging folders each time — every `git push` auto-deploys. Worth doing once you're editing this regularly.

## 4. Point cubeddigital.co.za at it
In Netlify: **Site settings → Domain management → Add a custom domain**, enter `cubeddigital.co.za`, then choose one of:

- **Netlify DNS (easiest):** Netlify gives you 4 nameservers — update them at your domain registrar (wherever you registered cubeddigital.co.za). Netlify then manages DNS entirely, including `www`.
- **Keep your current registrar's DNS:** add the records Netlify shows you — typically an `A` record for the root domain pointing at Netlify's load balancer IP, and a `CNAME` for `www` pointing at your `*.netlify.app` address.

DNS changes can take a few hours to propagate. Netlify auto-issues a free HTTPS certificate once the domain resolves — no extra setup needed there.

## 5. Do you need a backend?
**Not for this site as it stands.** Right now every page is static content plus a phone number/WhatsApp link — there's nothing that needs to store or process data server-side.

You'll need one once you add something that has to *save* information, for example:
- A contact form that emails you or stores enquiries in a database
- A client portal or login area
- The Guta RaMwari calendar app, or anything with persistent data

For a simple contact form, you don't need a full backend — **Netlify Forms** (built into Netlify, just add a `data-netlify="true"` attribute) or a service like Formspree will handle form submissions without you running a server. For anything with real data and logic (client portal, bookings), **Supabase** is the natural next step since it's already your stack for Guta RaMwari — a small Node/Express API is the other option if you want more control.

Worth adding when a specific feature needs it, not before.
