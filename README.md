# Ecommerce Web Application – Week 1 Documentation

## Project Overview

### Brief explanation of the project
- An eCommerce web application where users can browse products, view product details, and manage items in a shopping cart.
- Week 1 focuses on building a **static frontend UI** and setting up the **project foundation** for future backend integration.

### Goal of Week 1
- Set up the development environment and project structure.
- Build static, responsive UI pages based on the Figma design.
- Create reusable UI components to support consistent layouts across pages.

## Tech Stack

- **Frontend**: Next.js (JavaScript), Tailwind CSS
- **Backend**: Node.js, Express.js

## Environment Setup

### Steps to install Node.js
- Download and install **Node.js (LTS)** from the official website.
- Verify installation:

```bash
node -v
npm -v
```

### Steps to create Next.js app
- Create the frontend project:

```bash
npx create-next-app@latest frontend
```

- Move into the project folder:

```bash
cd frontend
```

### Steps to setup Tailwind CSS
- Install Tailwind CSS and required dependencies:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

- Update `tailwind.config.js` content paths:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

- Add Tailwind directives to your global stylesheet (commonly `styles/globals.css`):

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Steps to setup Express server
- Create the backend folder and initialize a Node.js app:

```bash
mkdir backend
cd backend
npm init -y
```

- Install Express:

```bash
npm install express
```

- Create an entry file (example: `server.js`) and start a basic server.

### Commands for running frontend and backend
- Run frontend (Next.js):

```bash
cd frontend
npm run dev
```

- Run backend (Express):

```bash
cd backend
node server.js
```

> Tip: For auto-reload during development, you can use nodemon:
>
> ```bash
> npm install -D nodemon
> npx nodemon server.js
> ```

## Project Structure

### Frontend (Next.js)
```text
frontend/
├─ app/ or pages/
│  ├─ index.js                # Home Page
│  ├─ products/
│  │  ├─ index.js             # Product Listing Page
│  │  └─ [id].js              # Product Details Page (dynamic route)
│  └─ cart/
│     └─ index.js             # Cart Page
├─ components/
│  ├─ Navbar.js
│  ├─ Footer.js
│  ├─ ProductCard.js
│  └─ CartItem.js
├─ public/
│  ├─ images/
│  └─ favicon.ico
├─ styles/
│  └─ globals.css
├─ package.json
└─ tailwind.config.js
```

### Backend (Node.js + Express)
```text
backend/
├─ src/
│  ├─ server.js               # Express server entry
│  ├─ routes/                 # API routes (future work)
│  ├─ controllers/            # Controllers (future work)
│  └─ middleware/             # Middleware (future work)
├─ package.json
└─ .env                       # Environment variables (optional)
```

## Implemented Pages

- **Home Page**
  - Landing page layout with hero section, featured categories/products, and key promotions.
- **Product Listing Page**
  - Displays a grid/list of products with consistent cards (image, title, price, etc.).
- **Product Details Page**
  - Shows product images, description, price, and primary actions (e.g., add to cart).
- **Cart Page**
  - Displays selected items, quantity controls (UI), subtotal/total summary (UI), and checkout CTA (UI).

## Reusable Components

- **Navbar**
  - Main navigation links, branding/logo area, and cart access.
- **Footer**
  - Site-wide footer with helpful links, contact info, and branding.
- **ProductCard**
  - Reusable product preview UI for listing sections (image, name, price, quick actions).
- **CartItem**
  - Reusable cart row component to display item details, quantity UI, and remove action UI.

## Responsiveness

- **Approach**
  - Built with **Tailwind CSS** utility classes.
  - Uses **Flexbox** and **CSS Grid** for layouts (product grids, page sections, cart layout).
- **Mobile-first**
  - Base styles target mobile screens first.
  - Breakpoints (e.g., `sm`, `md`, `lg`, `xl`) are used to enhance layout for tablets and desktops.

## Design Implementation

- **Figma alignment**
  - Followed the Figma design for:
    - Spacing (padding/margins)
    - Typography (sizes, weights)
    - Colors (theme and UI states)
    - Layout structure (grid, sections, alignment)
- **Consistency**
  - Reusable components ensure consistent UI across all pages.
  - Tailwind utility classes help maintain a consistent design system.

## How to Run the Project

### 1) Start the frontend
```bash
cd frontend
npm install
npm run dev
```
- Frontend runs at: `http://localhost:3000`

### 2) Start the backend
```bash
cd backend
npm install
node server.js
```
- Backend runs at: `http://localhost:5000` (or your configured port)

## Deliverables

- **Responsive UI (desktop + mobile)**
  - Layout adapts smoothly across screen sizes using Tailwind breakpoints.
- **All pages match Figma design**
  - Implemented core pages and reusable components to match the provided Figma design closely.
