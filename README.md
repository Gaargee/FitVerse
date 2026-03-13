# FitVerse — Premium Women's Fashion E-Commerce

A full-stack e-commerce website for a premium women's fashion brand built with React + Vite + TailwindCSS + Supabase.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

The app runs in **demo mode** out of the box (no Supabase setup required). All product data uses built-in mock data so you can explore the full UI immediately.

---

## 📁 Project Structure

```
fitverse/
├── src/
│   ├── components/
│   │   ├── Header.jsx            # Sticky nav with search & cart badge
│   │   ├── Hero.jsx              # Parallax hero section
│   │   ├── CategoryGrid.jsx      # 5-column category grid
│   │   ├── ProductCard.jsx       # Reusable product card with hover effects
│   │   ├── FeaturedProducts.jsx  # 4-column featured grid
│   │   ├── TrendingCarousel.jsx  # Swiper.js horizontal carousel
│   │   ├── AboutSection.jsx      # Brand story with stats
│   │   ├── Testimonials.jsx      # Customer review carousel
│   │   ├── Newsletter.jsx        # Email subscription section
│   │   ├── Footer.jsx            # Full footer with links
│   │   └── BackToTop.jsx         # Animated scroll-to-top button
│   ├── pages/
│   │   ├── Home.jsx              # Full homepage
│   │   ├── Shop.jsx              # Product listing with filters & sort
│   │   ├── ProductPage.jsx       # Product detail with image gallery
│   │   ├── Cart.jsx              # Shopping cart
│   │   ├── Checkout.jsx          # Multi-step checkout (demo payment)
│   │   ├── About.jsx             # Brand story page
│   │   ├── Login.jsx             # Sign-in page
│   │   ├── Signup.jsx            # Registration with password strength
│   │   └── Profile.jsx           # Account: orders, wishlist, settings
│   ├── lib/
│   │   ├── supabaseClient.js     # Supabase client (env vars)
│   │   ├── mockData.js           # Demo products, categories, testimonials
│   │   ├── cartStore.jsx         # Cart context + localStorage persistence
│   │   └── authContext.jsx       # Supabase Auth context
│   ├── App.jsx                   # Router + providers
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Tailwind + global styles
├── supabase_schema.sql           # Full database schema + seed data
├── .env.example                  # Environment variable template
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🗄️ Supabase Setup (Optional — for real auth & data)

### 1. Create a Supabase project
Go to [supabase.com](https://supabase.com) → New Project

### 2. Run the schema
In **SQL Editor**, paste and run `supabase_schema.sql`. This creates:
- `categories` table
- `products` table  
- `cart_items` table
- `orders` table
- `order_items` table
- Row Level Security policies
- Seed data (8 products, 5 categories)

### 3. Create `.env` file
```bash
cp .env.example .env
```

Fill in your values from **Settings → API**:
```
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Enable Email Auth
In **Authentication → Providers → Email**, toggle it on.

---

## ✨ Features

### Frontend
- **9 full pages** — Home, Shop, Product, Cart, Checkout, About, Login, Signup, Profile
- **Parallax hero** with Framer Motion scroll animations
- **Category grid** with hover zoom effect
- **Product cards** with slide-up Add to Cart animation
- **Swiper.js carousels** for trending products and testimonials
- **Shop filters** — category, price range, rating + 4 sort options
- **Multi-step checkout** — delivery form → payment → confirmation
- **Cart persistence** via localStorage
- **Responsive** — mobile-first design

### Design
- Blush pink `#F4C2C2`, soft beige `#F5E9DA`, warm brown `#A67C52`
- Playfair Display (serif headings) + DM Sans (body)
- Framer Motion animations throughout — scroll reveals, page transitions, hover states

### Backend (when Supabase configured)
- Supabase Auth — email/password signup & login
- Product fetching from PostgreSQL
- Cart operations
- Order creation and history
- Row Level Security for all tables

---

## 🎨 Color Palette

| Name | Hex |
|------|-----|
| Blush Pink | `#F4C2C2` |
| Soft Beige | `#F5E9DA` |
| Warm Brown | `#A67C52` |
| Cream | `#FAF6F0` |
| White | `#FFFFFF` |
| Black | `#1A1A1A` |

---

## 📦 Tech Stack

- **React 18** + **Vite 5**
- **TailwindCSS 3** — utility-first styling
- **Framer Motion** — animations and transitions
- **Swiper.js** — touch-enabled carousels
- **Lucide React** — clean icon library
- **React Router v6** — client-side routing
- **Supabase** — auth, database, storage
