# 🛒 Simple E-commerce Store

A full-stack e-commerce web application built as **Task 1** of the **CodeAlpha Full Stack Development Internship**.

## 📌 Project Overview

This is a basic e-commerce store where users can browse products, view product details, add items to a shopping cart, register/login, and place orders. The backend is built with **Express.js** and **MongoDB**, and the frontend is built with plain **HTML, CSS, and JavaScript**.

## ✨ Features

- 🛍️ **Product Listing Page** — browse all products with search functionality
- 📄 **Product Details Page** — view individual product info, description, and stock
- 🛒 **Shopping Cart** — add/remove items, update quantities, view total price
- 🔐 **User Authentication** — register and login with hashed passwords and JWT-based sessions
- 📦 **Order Processing** — place orders with shipping details; stock is validated and updated automatically
- 📋 **Order History** — logged-in users can view their past orders
- 🗄️ **MongoDB Database** — stores products, users, and orders using Mongoose schemas

## 🛠️ Tech Stack

| Layer     | Technology                          |
|-----------|--------------------------------------|
| Frontend  | HTML, CSS, JavaScript (vanilla)      |
| Backend   | Node.js, Express.js                  |
| Database  | MongoDB with Mongoose                |
| Auth      | JWT (JSON Web Tokens), bcrypt.js     |

## 📂 Project Structure

```
ecommerce-store/
├── config/
│   └── db.js              # MongoDB connection setup
├── middleware/
│   └── auth.js             # JWT authentication middleware
├── models/
│   ├── Product.js
│   ├── User.js
│   └── Order.js
├── routes/
│   ├── auth.js              # Register/Login routes
│   ├── products.js          # Product routes
│   └── orders.js            # Order routes
├── seed/
│   └── seedProducts.js      # Sample product data seeder
├── public/                  # Frontend (served as static files)
│   ├── index.html            # Product listing page
│   ├── product.html          # Product details page
│   ├── cart.html              # Shopping cart & checkout
│   ├── login.html
│   ├── register.html
│   ├── myorders.html
│   ├── css/style.css
│   └── js/                   # Frontend JavaScript logic
├── server.js                 # Express app entry point
├── package.json
└── .env.example
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) installed locally, or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/simple-ecommerce-store.git
   cd simple-ecommerce-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_store
   JWT_SECRET=your_long_random_secret_key
   PORT=5000
   ```

4. **Seed sample products** (optional but recommended)
   ```bash
   npm run seed
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. Open your browser and go to:
   ```
   http://localhost:5000
   ```

## 🔑 API Endpoints

| Method | Endpoint                  | Description                        | Auth Required |
|--------|----------------------------|-------------------------------------|----------------|
| POST   | `/api/auth/register`       | Register a new user                 | No             |
| POST   | `/api/auth/login`          | Login and receive a JWT token       | No             |
| GET    | `/api/auth/me`             | Get current user profile            | Yes            |
| GET    | `/api/products`            | Get all products (supports `?keyword=`) | No         |
| GET    | `/api/products/:id`        | Get a single product by ID           | No             |
| POST   | `/api/orders`               | Place a new order                    | Yes            |
| GET    | `/api/orders/myorders`     | Get logged-in user's orders          | Yes            |
| GET    | `/api/orders/:id`          | Get a single order by ID              | Yes            |

## 📸 Pages

- **Home (`index.html`)** — product grid with search and "Add to Cart"
- **Product Details (`product.html`)** — full description, quantity selector, add to cart
- **Cart (`cart.html`)** — cart items, quantity updates, shipping form, checkout
- **Login / Register** — account creation and authentication
- **My Orders (`myorders.html`)** — order history with status and totals

## 🎓 About

This project was built as part of the **CodeAlpha Full Stack Development Internship** (Task 1 of 3).

## 📄 License

This project is open source and available for educational purposes.
