# Cubed Digital Labs website

React, TypeScript, Tailwind CSS and Vite. Hosted on Netlify. No database or backend server needed.

## Run it on your computer

You need Node.js 22 or newer. Open this folder in VS Code, open the terminal and run:

```
npm install
npm run dev
```

Then open the address it shows, usually http://localhost:5173

`npm run build` checks the code and creates the final website in the `dist` folder.

## Put it on Netlify

1. Push this folder to a GitHub repository. Do not upload `node_modules` or `dist`.
2. In Netlify, add a new project from that repository. The settings are already in `netlify.toml`.
3. Review it on the temporary Netlify address first.
4. Turn on form detection under Forms, then deploy again so Netlify finds the enquiry form.
5. Add an email notification for the `project-enquiry` form, sent to info@cubeddigital.co.za.
6. Send a test enquiry from the Netlify address and check that it arrives in the inbox.
7. Only then move cubeddigital.co.za to this project. Leave the email (MX) DNS records alone.

To undo a bad update, open Deploys in Netlify and publish the previous one.

## Where to change things

| What | File |
| --- | --- |
| Email, WhatsApp number (also updates the QR code) and map | `src/content/site.ts` |
| Services, process and FAQs | `src/content/services.ts` |
| Technology logos | `src/content/technologies.ts` |
| Daily business tips | `src/content/tips.ts` |
| Technical terms explained | `src/content/glossary.ts` |
| Innovation products and their stages | `src/content/products.ts` |
| Page titles and Google descriptions | `src/content/pages.ts` |
| Thembeka case study | `src/pages/Thembeka.tsx` |
| Colours and fonts | `src/index.css` |
| Thembeka screenshots | `public/images` (keep the same file names) |

If you add or rename a form field, change both `src/components/EnquiryForm.tsx` and the hidden form in `index.html`.

## Before you launch

- [ ] A real test enquiry reached info@cubeddigital.co.za
- [ ] The privacy notice matches how you handle enquiries
- [ ] The Innovation stages are true today
- [ ] You are happy with the Thembeka screenshots and wording
- [ ] You are happy with the WhatsApp number shown, and the QR code opens the right chat
