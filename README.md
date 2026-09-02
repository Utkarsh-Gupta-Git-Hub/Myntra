# 🛍️ Myntra Clone — React + Redux E-Commerce UI

A front-end-focused clone of Myntra's shopping experience — browse products, add/remove items from a cart, and see a live-calculated price breakdown — built with **React 19** and **Redux Toolkit**, backed by a small Express API for serving product data.

> This is a UI/state-management portfolio piece, not a production e-commerce backend — there's no payments, auth, or persistent database. It's best read as a demonstration of clean React component structure and Redux data flow, not a full storefront.

---

## 🧭 What it does

- Renders a product grid fetched from a backend API on load
- Add-to-bag / remove-from-bag, with the cart icon in the header live-updating a count badge
- A dedicated bag page listing only the items currently in the cart
- A price summary panel that computes **Total MRP, discount, convenience fee, and final total** on the fly from whatever's in the cart
- A loading state (spinner) shown while the initial product fetch is in flight

---

## 🧩 Architecture

```mermaid
flowchart LR
    API["Express API<br/>:8080<br/>GET/POST /items"]
    JSON[("items.json<br/>file-backed store")]
    FETCH["FetchItems<br/>(on app mount)"]
    STORE[["Redux Store<br/>items · bag · fetchStatus"]]
    HOME["Home route<br/>product grid"]
    BAG["Bag route<br/>cart + summary"]

    API --> JSON
    FETCH -->|GET /items| API
    FETCH -->|dispatch| STORE
    STORE --> HOME
    STORE --> BAG
```

- **`FetchItems`** is a headless component mounted once at the app root — it dispatches the initial product fetch and tracks fetch status (`currentFetching`, `fetchingDone`) so the rest of the app can show a loading spinner without duplicating fetch logic per route.
- **Redux Toolkit** manages three slices: `items` (the product catalog), `bag` (an array of item IDs currently in the cart), and `fetchStatus` (loading state) — keeping cart state as just IDs (rather than duplicating full item objects) is a nice touch that avoids data duplication between the catalog and the cart.
- **React Router** handles the two views (`Home`, `Bag`) inside a shared layout (`Header` + `Footer` + `Outlet`).
- The **Express backend** is intentionally minimal: a file-backed JSON store (`items.json`) with `GET /items`, `GET /items/:id`, and `POST /items` — enough to serve real data to the frontend without needing a database for a UI-focused project.

---

## 🛠️ Tech stack

**Frontend** — React 19 · Redux Toolkit · React Router · Vite · Bootstrap (for buttons/utility classes) · react-icons

**Backend** — Node.js · Express · a flat-file JSON data store (no database)

---

## ⚙️ Running it locally

**Backend** (serves product data on `:8080`):
```bash
cd actual-backend
npm install
npm start
```

**Frontend** (Vite dev server):
```bash
cd Myntra-clone
npm install
npm run dev
```

The frontend expects the backend running at `http://localhost:8080` (hardcoded in `FetchItems.jsx` — see roadmap below for making this configurable).

---

## 🗺️ Roadmap / known limitations

- [ ] Move the backend URL into an environment variable instead of a hardcoded `http://localhost:8080`
- [ ] Replace the flat-file JSON store with a real database if this grows beyond a UI demo
- [ ] Add product search/filtering (the search bar in the header is currently non-functional UI)
- [ ] Add authentication and a real checkout flow ("Place Order" currently doesn't do anything)
- [ ] Add unit tests for the Redux slices and cart total calculations
- [ ] Only one product currently exists in the sample dataset — expand for a more realistic catalog

---

## 👤 Author

**Utkarsh Gupta**
[GitHub](https://github.com/Utkarsh-Gupta-Git-Hub)
