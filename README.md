# Paradise Nursery

Paradise Nursery is a React shopping application for houseplants. The experience includes a landing page, a plant catalogue with three collections, and a Redux-powered shopping cart.

## Features

- Landing page with company details and a Get Started link.
- Eighteen plants across Low light, Bright rooms, and Trailing plants collections.
- Add to Cart buttons disable after selection and update the cart count.
- Cart page with thumbnails, unit prices, totals, increase/decrease controls, delete controls, Checkout feedback, and Continue Shopping.
- Responsive layout with keyboard focus states and reduced-motion support.

## Run locally

```bash
npm install
npm run dev
```

The project uses React, React Router, Redux Toolkit, and Vite.

## Live app

[Open Paradise Nursery](https://lamquyenbandacc.github.io/paradise-nursery/)

## State and deployment

`src/redux/CartSlice.jsx` defines the `addItem`, `removeItem`, and `updateQuantity` reducers. Both the product listing and shopping cart read from the same Redux store. Reducing a quantity to zero removes that item from the cart.

`npm run build` creates the production files in `dist`. The GitHub Actions workflow deploys them to GitHub Pages. HashRouter keeps all three routes working on the static host.

Plant photographs are local WebP files. Their Wikimedia Commons source pages, authors, and licenses are linked from the Photo credits page. The catalogue and prices are fictional educational project data; checkout deliberately displays Coming Soon.
