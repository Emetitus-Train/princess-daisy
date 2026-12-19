# Princess Daisy Hairline & Luxury Wears: website

React + Vite + Tailwind CSS (TypeScript). A landing page that links to three businesses:
**Luxury Wears**, **Wigs & Hair** and **Hair Salon**, plus About, Contact, FAQ and testimonials.
Orders and bookings go to WhatsApp (salon bookings can also go by text message or email). No backend needed.

## Run it on your computer

```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # production build into /dist
```
Needs Node 18 or newer.

## Change content (no coding needed beyond editing text)

| What | File |
| --- | --- |
| Phone numbers, emails, social links, WhatsApp number, slogans, turn testimonials on or off | `src/data/site.ts` |
| Clothing items, sizes, prices, colours | `src/data/clothing.ts` |
| Wigs and hair items, lengths, prices | `src/data/wigs.ts` |
| Salon services, prices, gallery | `src/data/salon.ts` |
| FAQ answers and customer testimonials | `src/data/content.ts` |
| Brand colours | `tailwind.config.ts` |

### Add a product
1. Put the photo in `public/images/wears/` (or `public/images/wigs/`). Portrait photos (4:5) look best.
2. Copy an existing entry in the data file, change the name, price, sizes and set `image: 'images/wears/your-photo.jpg'`.
3. Leave out `image` to show a branded placeholder until you have a photo.

> **Important:** every item, price, salon service and testimonial in this project is **sample content**.
> Replace them with your real ones before you go live. The testimonials are made-up examples: replace them with real
> customer words or set `showTestimonials: false` in `src/data/site.ts`.

## Host it

The build output is the `dist` folder. Because the site has several pages (/wears, /wigs ...), the host must send
every route to `index.html`. This is already set up for each host below.

### Vercel
1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project**, import the repo. Framework preset: **Vite** (auto-detected).
3. Deploy. `vercel.json` handles page routing.

### Netlify
1. Push to GitHub, then **Add new site > Import an existing project**.
2. Build command `npm run build`, publish directory `dist` (already in `netlify.toml`).
3. Deploy. `netlify.toml` and `public/_redirects` handle page routing.
   (Drag-and-drop also works: run `npm run build`, then drop the `dist` folder on Netlify.)

### Lovable
1. Push this folder to a GitHub repository.
2. In Lovable connect GitHub and import the repository (or start a project and sync it to this repo).
3. It is a standard Vite + React + TypeScript + Tailwind project, so Lovable can edit and publish it.

### Custom hosting (cPanel, VPS, any web host)
1. Run `npm install && npm run build`.
2. Upload everything **inside** `dist/` to your web root (e.g. `public_html`).
3. **Apache / cPanel:** the `.htaccess` file is included in `dist/`. Make sure hidden files are uploaded.
4. **Nginx:** add this to your server block:
   ```nginx
   location / { try_files $uri $uri/ /index.html; }
   ```
5. Hosting in a sub-folder (example.com/shop/)? Set `base: '/shop/'` in `vite.config.ts` before building.

## Notes
- The crown logo on the site is drawn in code with the flyer's colours. To use your own logo file, put it in
  `public/images/` and swap it into `src/components/Logo.tsx`.
- The flyer image (`public/images/flyer.jpg`) is used on the Home and About pages and for link previews.
- Fonts (Bricolage Grotesque, DM Sans, Yellowtail) are bundled with the site, so no external font requests.
