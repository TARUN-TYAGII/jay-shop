# Sandeep Bookshop - Web Application

A full-stack web application for **Sandeep Bookshop**. Customers can browse books, stationery, and art supplies, add items to their cart, and place orders via WhatsApp with zero friction.

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion + Swiper
- **Backend**: Node.js + Express + SQLite (via better-sqlite3)
- **Auth**: JWT (admin only)

## Getting Started

### Prerequisites

- Node.js 18+ installed

### 1. Start the Backend

```bash
cd backend
npm install
npm run seed    # Seeds sample data (books, stationery, categories, admin user)
npm run dev     # Starts on http://localhost:5000
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev     # Starts on http://localhost:3000
```

### 3. Open in Browser

- **Customer site**: http://localhost:3000
- **Admin panel**: http://localhost:3000/admin/login

### Admin Credentials

- **Username**: `admin`
- **Password**: `admin123`

## Features

### Customer
- Browse products by category (Fiction, Non-Fiction, Children's, Academic, Stationery, Art Supplies)
- Search and sort products
- View product details with pricing and availability
- Add to cart (persisted in localStorage)
- Place orders via WhatsApp with pre-filled message

### Admin
- Login with JWT authentication
- Add/Edit/Delete products with image upload
- Create/Delete categories
- View product inventory at a glance

## Project Structure

```
Jay/
├── backend/           # Express API server
│   ├── server.js      # Entry point
│   ├── database.js    # SQLite schema
│   ├── seed.js        # Sample data seeder
│   ├── routes/        # API route handlers
│   ├── middleware/     # JWT auth middleware
│   └── uploads/       # Product images
├── frontend/          # Next.js application
│   └── src/
│       ├── app/       # Pages (App Router)
│       ├── components/# Reusable UI components
│       ├── context/   # Cart state management
│       └── lib/       # Utilities & API client
└── README.md
```
