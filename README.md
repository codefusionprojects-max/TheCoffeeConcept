# The Coffee Concept

React JS + Vite + Tailwind CSS v4 website for **The Coffee Concept** (Viman Nagar, Pune), featuring dedicated pages (`/`, `/about`, `/menu`, `/gallery`, `/contact`) with a sequential full-showcase Home page, an auto-rotating 4-photo hero carousel (2-second interval, pause/arrow/dot controls, hover-to-pause and reduced-motion support), scroll-reveal animations, warm hover interactions, searchable category menu, food & coffee gallery, and WhatsApp order cart.

## Project Structure

```text
├── public/
│   └── cafe/                 # Café photography, logo, and menu asset
├── src/
│   ├── components/
│   │   ├── cart/             # Slide-over cart/checkout drawer and floating cart button
│   │   ├── layout/           # Sticky header with mobile navigation and footer
│   │   ├── menu/             # Menu section, search, category pills, and item cards
│   │   ├── sections/         # Reusable page sections (Hero, About, Best Sellers, Gallery, Why Us, Visit/Contact)
│   │   └── ui/               # Reusable UI primitives (Brand, Icon, Photo, QuantitySelector, SectionLabel)
│   ├── constants/            # Site metadata, route navigation links, and shared Tailwind styles
│   ├── data/                 # Menu categories, items, best sellers, gallery, and highlights
│   ├── hooks/                # Custom React hooks (useCart)
│   ├── pages/                # Route pages (HomePage, AboutPage, MenuPage, GalleryPage, ContactPage)
│   ├── utils/                # Formatting and WhatsApp order URL builders
│   ├── App.jsx               # Route definitions and shared layout shell
│   ├── index.css             # Tailwind CSS v4 theme tokens and base styles
│   └── main.jsx              # Application entry point with BrowserRouter
├── index.html
├── jsconfig.json
├── package.json
└── vite.config.js
```

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
