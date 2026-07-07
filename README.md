# 🍕 FoodFusion — Full-Stack Restaurant Ordering Platform

A modern, responsive, full-stack restaurant ordering website built with React + Vite, Express.js, and MongoDB. Features JWT authentication, Stripe payment integration, admin dashboard with Chart.js analytics, and premium UI with dark/light mode.

![FoodFusion](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop)

## 🚀 Tech Stack

### Frontend
- **React 19** + **Vite** — Lightning-fast development
- **Tailwind CSS v4** — Utility-first styling
- **React Router v7** — Client-side routing
- **Framer Motion** — Smooth animations
- **React Icons** — Icon library
- **Chart.js** + **react-chartjs-2** — Admin analytics charts
- **React Hot Toast** — Toast notifications
- **Axios** — HTTP client

### Backend
- **Node.js** + **Express.js** — REST API server
- **MongoDB** + **Mongoose** — Database & ODM
- **JWT** — Authentication
- **bcryptjs** — Password hashing
- **Stripe** — Payment processing (demo mode)
- **Multer** — File uploads
- **Helmet** — Security headers
- **Express Validator** — Input validation

## 📁 Project Structure

```
foodfusion/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   │   ├── cards/         # FoodCard, TestimonialCard
│   │   │   └── layout/        # Navbar, Footer, Layout
│   │   ├── context/           # Auth, Cart, Theme contexts
│   │   ├── hooks/             # Custom React hooks
│   │   ├── pages/             # Page components
│   │   ├── services/          # API service (Axios)
│   │   ├── App.jsx            # Router setup
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   └── package.json
│
├── server/                    # Express Backend
│   ├── config/                # Database connection
│   ├── controllers/           # Route handlers (9)
│   ├── middleware/             # Auth, admin, validation, errors
│   ├── models/                # Mongoose schemas (7)
│   ├── routes/                # API routes (9)
│   ├── utils/                 # Helpers & seed data
│   ├── uploads/               # Image storage
│   ├── server.js              # Entry point
│   └── package.json
│
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- **Node.js** v18+ 
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Configure Environment

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/foodfusion
JWT_SECRET=your_super_secure_jwt_secret_key
JWT_EXPIRE=30d
STRIPE_SECRET_KEY=sk_test_your_stripe_key
NODE_ENV=development
```

### 3. Seed Database

```bash
cd server
npm run seed
```

This creates:
- **Admin user**: admin@foodfusion.com / admin123
- **Test user**: john@example.com / user123
- **18 food items** across 8 categories
- **3 coupon codes**: WELCOME50, FUSION20, FLAT100

### 4. Run Development Servers

```bash
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Frontend
cd client
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, categories, featured dishes, testimonials, FAQ |
| Menu | `/menu` | Food browsing with search, filters, sorting, pagination |
| Food Details | `/food/:id` | Image gallery, ingredients, nutrition, reviews |
| Cart | `/cart` | Shopping cart with coupons and price breakdown |
| Checkout | `/checkout` | Address, payment method, Stripe demo |
| Login | `/login` | JWT authentication |
| Register | `/register` | User registration |
| Dashboard | `/dashboard` | Profile, orders, wishlist, addresses, settings |
| Admin | `/admin` | Analytics, manage foods/orders/users |
| About | `/about` | Company story, team, values |
| Contact | `/contact` | Contact form, Google Maps |
| 404 | `/*` | Animated error page |

## 🔑 API Endpoints

### Auth
- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `GET /api/auth/profile` — Get profile (protected)
- `PUT /api/auth/profile` — Update profile (protected)

### Foods
- `GET /api/foods` — List with filters
- `GET /api/foods/featured` — Featured dishes
- `GET /api/foods/:id` — Single food
- `POST /api/foods` — Create (admin)
- `PUT /api/foods/:id` — Update (admin)
- `DELETE /api/foods/:id` — Delete (admin)

### Orders
- `POST /api/orders` — Create order
- `GET /api/orders/my` — My orders
- `GET /api/orders` — All orders (admin)
- `PUT /api/orders/:id/status` — Update status (admin)

### Categories, Reviews, Coupons, Wishlist, Users, Payment
Full CRUD endpoints available. See route files for complete list.

## 🎨 Features

- ✅ Dark / Light mode with system preference detection
- ✅ Glassmorphism UI design
- ✅ Framer Motion page transitions & animations
- ✅ Responsive (mobile, tablet, desktop)
- ✅ JWT authentication with protected routes
- ✅ Shopping cart with localStorage persistence
- ✅ Coupon code system (WELCOME50, FUSION20)
- ✅ Stripe dummy payment integration
- ✅ Admin dashboard with Chart.js analytics
- ✅ Order management with status tracking
- ✅ Food search, filters, sorting, pagination
- ✅ SEO meta tags & Open Graph
- ✅ Lazy loading with code splitting
- ✅ Toast notifications
- ✅ Loading skeletons
- ✅ Custom hooks for debounce, fetch, scroll

## 📜 License

MIT — Built with ❤️ by FoodFusion
