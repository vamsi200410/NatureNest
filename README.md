# 🌿 Naturenest Organics — Farm-to-Table E-Commerce Platform

A full-stack e-commerce web application for ordering fresh, organic farm produce directly from the farm. Built with React (Vite), Node.js (Express), and SQLite.

---

## 🚀 Features

### 🛒 Customer
- Browse & search organic products with filters (category, price range)
- Add to cart, update quantities, and checkout
- Secure payment via **Stripe**
- Email & password registration with **OTP email verification** (Brevo SMTP)
- **Google OAuth login** via InsForge
- View order history and manage profile

### 🛠️ Admin (`/admin`)
- Add, edit, and delete products (images hosted on **Cloudinary**)
- View and filter orders by status (Pending, Paid, Shipped, Delivered)
- Orders grouped by customer email
- Filter customer contact queries by email

### 🔐 Authentication
- JWT-based sessions
- Email verification with 6-digit OTP (Brevo SMTP / Nodemailer)
- Google Sign-In (InsForge OAuth)
- Password show/hide toggle

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS, Zustand |
| Backend | Node.js, Express.js |
| Database | SQLite (via `sqlite3`) |
| Auth | JWT, Nodemailer (Brevo SMTP), InsForge OAuth |
| Payments | Stripe Checkout |
| Images | Cloudinary |
| Icons | Lucide React |
| Animations | Framer Motion |

---

## 📁 Project Structure

```
Organic Framing/
├── frontend/           # React + Vite app
│   ├── src/
│   │   ├── components/ # Navbar, Footer, etc.
│   │   ├── hooks/      # useOAuthSync (Google login sync)
│   │   ├── lib/        # InsForge client
│   │   ├── pages/      # Home, Shop, Cart, Login, Register, Admin...
│   │   └── store/      # Zustand global state
│   └── .env
├── backend/            # Express REST API
│   ├── routes/         # auth.js, products.js, orders.js, contacts.js
│   ├── database.js     # SQLite setup & schema
│   ├── server.js       # Entry point
│   └── .env
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js >= 18
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/naturenest-organics.git
cd naturenest-organics
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `/backend`:

```env
PORT=5000
JWT_SECRET=your_jwt_secret

# Stripe
STRIPE_SECRET_KEY=sk_test_...

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Brevo SMTP (for email verification)
BREVO_API_KEY=your_brevo_smtp_password
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in `/frontend`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
VITE_INSFORGE_BASE_URL=https://your-app.insforge.app
VITE_INSFORGE_ANON_KEY=your_anon_key
```

Start the frontend:

```bash
npm run dev
```

---

## 🔑 Admin Access

To make a user an admin, register with the email `admin@naturenestorganics.com` — it will automatically be assigned the `admin` role, or update the `role` column directly in the SQLite database.

---

## 📸 Key Pages

| Page | Route |
|------|-------|
| Home | `/` |
| Shop | `/shop` |
| Product Detail | `/product/:id` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| Login | `/login` |
| Register | `/register` |
| My Profile | `/profile` |
| Admin Dashboard | `/admin` |
| About Us | `/about` |
| Contact | `/contact` |

---

## 📬 Email Verification Flow

1. User registers → backend generates a 6-digit OTP and emails it via **Brevo SMTP**
2. User enters OTP on the verification screen
3. Account is activated and user is logged in automatically

---

## 🔒 Environment Variables Summary

| Variable | Used In | Description |
|----------|---------|-------------|
| `JWT_SECRET` | Backend | Signs JWT auth tokens |
| `STRIPE_SECRET_KEY` | Backend | Stripe server-side key |
| `CLOUDINARY_*` | Backend | Image upload credentials |
| `BREVO_API_KEY` | Backend | Brevo SMTP password for emails |
| `VITE_API_URL` | Frontend | Backend base URL |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Frontend | Stripe public key |
| `VITE_INSFORGE_BASE_URL` | Frontend | InsForge backend URL |
| `VITE_INSFORGE_ANON_KEY` | Frontend | InsForge anonymous JWT key |

---

## 📄 License

MIT © 2025 Naturenest Organics
