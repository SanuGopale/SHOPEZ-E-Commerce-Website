# 🛍️ ShopEZ - Full Stack MERN E-commerce Application

A complete e-commerce platform built with MongoDB, Express.js, React.js, and Node.js.

![ShopEZ Banner](https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=200&fit=crop)

---

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Database Design (ER Diagram)](#database-design)
- [API Documentation](#api-documentation)
- [User Roles](#user-roles)
- [MVC Architecture](#mvc-architecture)

---

## ✨ Features

### User Features
- 🔐 Register / Login with JWT Authentication
- 🏠 Home page with banners and category browsing
- 🔍 Search products by name
- 📦 Browse all products with filters (category, gender, price, discount)
- 🛒 Add to cart, update quantity, remove items
- 💳 Checkout with delivery details and payment method selection
- 📋 View order history with status tracking
- 👤 Profile page with order details

### Admin Features
- 📊 Dashboard with stats (users, products, orders, revenue)
- ➕ Add / Edit / Delete products
- 📋 View and manage all orders, update status
- 👥 View and manage all users
- 🗂️ Category management

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| HTTP Client | Axios |
| Styling | Custom CSS |

---

## 📁 Project Structure

```
shopez/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── userController.js   # User CRUD & auth
│   │   ├── productController.js # Product CRUD
│   │   ├── cartController.js   # Cart operations
│   │   ├── orderController.js  # Order management
│   │   └── adminController.js  # Banners & categories
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protect & adminOnly
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Product.js          # Product schema
│   │   ├── Cart.js             # Cart schema
│   │   ├── Order.js            # Order schema
│   │   └── Admin.js            # Banner & Category schemas
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   └── adminRoutes.js
│   ├── seed.js                 # Database seeder
│   ├── index.js                # Express server entry point
│   ├── .env                    # Environment variables
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── Navbar.js
        │   ├── ProductCard.js
        │   └── AdminSidebar.js
        ├── context/
        │   ├── AuthContext.js   # Auth state management
        │   └── CartContext.js   # Cart state management
        ├── pages/
        │   ├── HomePage.js
        │   ├── ProductsPage.js
        │   ├── ProductDetailPage.js
        │   ├── CartPage.js
        │   ├── CheckoutPage.js
        │   ├── LoginPage.js
        │   ├── RegisterPage.js
        │   ├── ProfilePage.js
        │   ├── AdminDashboard.js
        │   ├── AdminProducts.js
        │   ├── AdminOrders.js
        │   └── AdminUsers.js
        ├── App.js
        ├── App.css
        └── index.js
```

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Step 1: Clone / Download the project
```bash
cd shopez
```

### Step 2: Install dependencies
```bash
# Install root deps
npm install

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

### Step 3: Configure Environment
Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopez
JWT_SECRET=shopez_jwt_secret_key_2024
NODE_ENV=development
```

For MongoDB Atlas, replace MONGO_URI with your connection string.

### Step 4: Seed the Database
```bash
cd backend
node seed.js
```
This creates:
- **Admin**: admin@shopez.com / admin123
- **User**: john@example.com / user123
- 10 sample products across 5 categories

### Step 5: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

Open **http://localhost:3000** in your browser.

---

## 🗄️ Database Design

### Collections

#### Users
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| username | String | Display name |
| email | String | Unique email |
| password | String | Bcrypt hashed |
| usertype | String | 'user' or 'admin' |

#### Products
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| title | String | Product name |
| description | String | Details |
| mainImg | String | Image URL |
| carousel | [String] | Additional images |
| category | String | Product category |
| sizes | [String] | Available sizes |
| gender | String | Men/Women/Unisex |
| price | Number | Original price |
| discount | Number | Discount percentage |

#### Cart
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| userId | ObjectId | Reference to User |
| productId | ObjectId | Reference to Product |
| title, mainImg, ... | - | Snapshot of product |
| quantity | Number | Item quantity |

#### Orders
| Field | Type | Description |
|-------|------|-------------|
| _id | ObjectId | Primary key |
| userId | ObjectId | Reference to User |
| name, mobile, email | String | Customer details |
| address, pincode | String | Delivery address |
| title, price, discount | - | Product snapshot |
| quantity, size | - | Order specifics |
| paymentMethod | String | COD or Online |
| status | String | Order status |
| orderDate, deliveryDate | Date | Timestamps |

---

## 📡 API Documentation

### Auth / Users
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/users/register | Public | Register user |
| POST | /api/users/login | Public | Login user |
| GET | /api/users/profile | User | Get profile |
| GET | /api/users | Admin | Get all users |
| DELETE | /api/users/:id | Admin | Delete user |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/products | Public | Get all (with filters) |
| GET | /api/products/:id | Public | Get single product |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/:id | Admin | Update product |
| DELETE | /api/products/:id | Admin | Delete product |

**Query params:** `?category=Mobiles&gender=Men&sort=price_asc&search=iphone`

### Cart
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/cart | User | Get user's cart |
| POST | /api/cart | User | Add item |
| PUT | /api/cart/:id | User | Update quantity |
| DELETE | /api/cart/:id | User | Remove item |
| DELETE | /api/cart/clear | User | Clear cart |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/orders | User | Place order |
| GET | /api/orders/myorders | User | User's orders |
| GET | /api/orders | Admin | All orders |
| PUT | /api/orders/:id/status | Admin | Update status |
| DELETE | /api/orders/:id | Admin | Delete order |

### Admin
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/admin/banners | Public | Get banners |
| POST | /api/admin/banners | Admin | Add banner |
| DELETE | /api/admin/banners/:id | Admin | Delete banner |
| GET | /api/admin/categories | Public | Get categories |
| POST | /api/admin/categories | Admin | Add category |
| DELETE | /api/admin/categories/:id | Admin | Delete category |

---

## 👥 User Roles

### Regular User
- Browse all products
- Search and filter products
- Add items to cart
- Place orders
- View order history

### Admin
- All user capabilities
- Manage products (CRUD)
- View and update all orders
- Manage users
- Access admin dashboard

---

## 🏗️ MVC Architecture

```
Request → Route → Middleware → Controller → Model → MongoDB
                                    ↓
Response ←────────────────── Controller
```

- **Models** (`/models`): Mongoose schemas defining data structure
- **Controllers** (`/controllers`): Business logic, handles requests/responses
- **Routes** (`/routes`): URL mapping to controllers
- **Middleware** (`/middleware`): JWT auth, admin checks

---

## 🔐 Security Features

- Passwords hashed with **bcryptjs** (10 salt rounds)
- **JWT tokens** expire in 30 days
- **Route-level protection** with middleware
- **Admin-only routes** require usertype check
- **CORS** enabled for cross-origin requests

---

## 📱 Pages Overview

| Page | Route | Access |
|------|-------|--------|
| Home | / | Public |
| Products | /products | Public |
| Product Detail | /products/:id | Public |
| Login | /login | Public |
| Register | /register | Public |
| Cart | /cart | User |
| Checkout | /checkout | User |
| Profile & Orders | /profile | User |
| Admin Dashboard | /admin | Admin |
| Admin Products | /admin/products | Admin |
| Admin Orders | /admin/orders | Admin |
| Admin Users | /admin/users | Admin |

---

## 🌟 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@shopez.com | admin123 |
| User | john@example.com | user123 |
