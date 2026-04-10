# RFC Industries - Engineering Onboarding & Standard Operating Procedure (SOP)

Welcome to the **RFC Industries** frontend repository! This document is designed by our senior engineering team to help any developer (fresher or experienced) quickly understand the codebase, figure out where things are, and make changes with confidence. 

---

## 🏗️ Architecture & Technology Stack

This application is built with modern, production-grade tools:
- **Framework:** [Next.js (Pages Router)](https://nextjs.org/docs/pages) - For SSR/SSG and easy routing.
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework for rapid and consistent UI development.
- **Database:** [MongoDB](https://www.mongodb.com/) via [Mongoose](https://mongoosejs.com/) - For storing product catalogs and user inquiries.
- **Node Environment:** >=18.x

---

## 📂 Code Structure & Where to Find Things

We follow a modular approach. Here is the blueprint of `src/`:

```text
src/
├── components/     # Reusable UI elements (Navbar, Footer, ProductCards, etc.)
│                   # -> Make changes here if a button or layout widget needs a global update.
├── models/         # Mongoose DB Schemas (Product.js, Inquiry.js)
│                   # -> Make changes here if you need to add a new field to the database.
├── pages/          # Every file here automatically becomes a route!
│   ├── api/        # Backend Node.js endpoints (e.g., /api/products)
│   ├── _app.jsx    # The root wrapper for all pages (Globals like Navigation & Footer go here)
│   ├── index.jsx   # The Homepage (http://localhost:3000/)
│   └── ...         # Other pages like about.jsx, contact.jsx
├── styles/         # Global styles (globals.css, Tailwind imports)
├── utils/          # Helper functions (db.js for MongoDB connection, formatting utils)
└── data/           # Static seed JSON or fallback data
```

---

## 🛠️ Step-by-Step Guide to Making Common Changes

### 1. How to add a new Page?
If you need to add a "Careers" page:
1. Go to `src/pages/`.
2. Create `careers.jsx`.
3. Export a default React component. It is automatically available at `http://localhost:3000/careers`.

### 2. How to edit an existing Component (e.g., Navigation)?
1. Go to `src/components/` and locate the file (e.g., `Navbar.jsx`).
2. We use **Tailwind CSS**, so you will see classes like `bg-slate-900 text-white`. To change the color, simply change `bg-slate-900` to `bg-blue-900`. 
3. **Save** the file, and the local dev server will hot-reload instantly.

### 3. How to add an API Endpoint?
1. Next.js handles full-stack features via `src/pages/api/`.
2. To create an API for newsletters, create `src/pages/api/newsletter.js`.
3. The file should export a default async function: `export default async function handler(req, res) { ... }`.

### 4. How to modify Database Fields?
1. Open `src/models/` and select the schema (e.g., `Product.js`).
2. Add your new field (e.g., `weight: { type: String, required: false }`).
3. Ensure your API routes at `src/pages/api/` are passing this new field when saving to MongoDB.

---

## 🚀 Local Development Setup

Follow these steps to get the app running on your machine:

1. **Install Dependencies**
   ```bash
   npm install
   ```
   *(If you face permission issues on Windows PowerShell, run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` first).*

2. **Configure Environment Variables**
   Create a `.env.local` file in the root directory (alongside `package.json`). Ask your team lead for credentials, or use local ones:
   ```env
   # MongoDB URI - using local DB for dev
   MONGODB_URI=mongodb://localhost:27017/rfc-industries
   # Base API URL
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` to view the app. 

---

## ✅ Best Practices (For Freshers & Seniors)
- **Don't repeat yourself (DRY):** If you use the same piece of UI twice, extract it into `src/components/`.
- **Comment your code:** Always leave JS-Doc style comments (`/** ... */`) for complex functions to help the next developer.
- **Fail Gracefully:** In API routes, always use `try-catch` blocks and return proper HTTP status codes (`400`, `500`).

Happy Coding! 🚀
