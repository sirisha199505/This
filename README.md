# THIS – Thoda Hatke Indian Snack (frontend)

React + Vite + Tailwind CSS, with GSAP for scroll animation and Motion for overlays and speech bubbles. JavaScript only.

    npm install
    npm run dev        # develop
    npm run build      # production build in dist/, pre-rendered for search engines
    npm run preview    # check the build locally

For the live build set `SITE_URL` (e.g. `https://example.com`). It adds the canonical link, social image and sitemap.

## Where things live

| Change this | In this file |
| --- | --- |
| Products, claims, ingredients, nutrition | `src/data/products.js` |
| Contact, social and legal links | `src/data/brand.js` |
| Section order, names, colours, divider phrases | `src/data/sections.js` |
| Story, running quotes, blog, GAJAB's lines, quiz | `src/data/content.js` |
| Shop by tabs | `src/data/shop.js` |
| Photos | `src/assets/photos/`, named in `src/data/photos.js` |
| Colours and fonts | `src/styles/index.css` |
| GAJAB's drawing / movement | `src/components/GajabMascot.jsx` / `src/styles/mascot.css` |

`sections/` holds the pages, `components/` the reusable parts, `hooks/` and `lib/` the behaviour.

## Still needed from the brand

Each gap shows as a labelled placeholder on the site until it is filled in.

- [ ] Price and pack size for each of the 4 products: `price` (rupees) and `packSizes` in `products.js`
- [ ] Checkout: needs the backend. The cart (`src/lib/cart.js`) stores only product ids and quantities; the backend must look up prices and re-check quantities itself
- [ ] Ingredients, nutrition, allergens, pack sizes, approved claims
- [ ] Font files and web licences for THE Wildeast and Mistur Sleuth (Londrina Solid and Caprasimo stand in)
- [ ] Email, phone, address, social links, privacy policy, terms
- [ ] Approval of the website copy and of GAJAB's added raised-arm poses
- [ ] Blog posts (`blogPosts` in `content.js`)
- [ ] Domain name
- [ ] A new `public/og.jpg` (social preview) once real packets are in
