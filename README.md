# React Product Admin Portal

This project is a React + Vite single-page application for managing a product catalog using browser localStorage.

## What it does

- Landing page for the admin portal
- Product listing page with search and responsive cards
- Add product form for creating new products
- Edit form for updating product details
- Product detail page with editable product view
- CRUD operations persisted locally in the browser

## Run the app

```bash
npm run dev
```

Open the Vite app in your browser to view the admin portal.

## Testing

Run the test suite with:

```bash
npm test -- --run
```

## Important files

In another terminal:

```bash
npm run dev
```

Open the Vite app in your browser to view the admin portal.

## Testing

Run the test suite with:

```bash
npm test -- --run
```

## Important files

- `src/components/ProjectList.jsx` — product listing, search, create, edit, delete
- `src/components/ProjectForm.jsx` — add/edit product form
- `src/components/AddProduct.jsx` — page for adding new products
- `src/components/EditProduct.jsx` — page for editing existing products
- `src/components/ProjectDetail.jsx` — product detail page
- `src/hooks/useFetch.js` — custom hook for general data fetching
- `src/data/sampleProducts.js` — initial sample products loaded into localStorage

## Notes

- The app uses React Router v6 for client-side routes.
- Product data is persisted in localStorage under the `products` key.
- The tests validate local CRUD operations and navigation.
