# 🌸 VALERIA

### *Elegance in Every Outfit. Confidence in Every Style.*

A modern and scalable RESTful backend API for a women's fashion e-commerce platform where customers can discover trendy fashion products and sellers can manage their collections with ease.

---

## 🚀 Technology Stack

* ⚡ Node.js
* 🚂 Express.js
* 🍃 MongoDB Atlas
* 🔗 MongoDB Node Driver
* 🌐 CORS
* 🔐 Dotenv

---

## 🌍 Server URL

```text
https://valeria-server.vercel.app/
```

---

## 💻 Backend Status

✅ Express Server
✅ MongoDB Connected
✅ REST API Development
🚧 Authentication (Coming Soon)
🚧 Cart & Orders
🚧 Wishlist & Reviews

---
# 📡 API Reference

## 🌍 Base URL

```text
http://localhost:5000
```

---

## 🚀 Available Endpoints

| Method | Endpoint | Description | Frontend Usage |
| :----- | :------- | :---------- | :------------- |
| GET | `/` | Check server status | Server Health Check |
| GET | `/users` | Fetch all registered users | Admin Dashboard / User Management |
| GET | `/product` | Fetch all products | Home Page, Shop Page, Product Listing |
| POST | `/seller/product` | Create a new product | Seller Dashboard → Add Product |
| GET | `/seller/my/products` | Fetch seller's own products | Seller Dashboard → My Products |
| PATCH | `/seller/my/product/:id` | Update a specific product | Edit Product |
| DELETE | `/seller/my/product/:id` | Delete a specific product | Delete Product |
| PATCH | `/admin/users/fraud/:id` | Mark a seller as fraud and hide all products | Admin Dashboard |

---

# 🌸 Frontend Integration Guide

## 🏠 Home Page

**Endpoint**

```http
GET /product
```

**Purpose**

Returns all available fashion products.

**Used In**

- Home Page
- Featured Products Section

---

## 🛍️ Shop Page

**Endpoint**

```http
GET /product
```

**Purpose**

Returns all products for the shopping page.

**Used In**

- Shop Page
- Product Grid
- Product Cards

---

## ➕ Add Product

**Endpoint**

```http
POST /seller/product
```

**Purpose**

Creates a new fashion product.

**Used In**

- Seller Dashboard
- Add Product Form

**Request Body Example**

```json
{
  "title": "Elegant Floral Dress",
  "category": "Dress",
  "price": 1599,
  "stock": 10,
  "image": "image-url"
}
```

The server automatically adds:

- `status : "pending"`
- `createdAt : Current Date`

---

## 👗 My Products

**Endpoint**

```http
GET /seller/my/products
```

**Purpose**

Returns only the products uploaded by the currently logged-in seller.

**Used In**

- Seller Dashboard
- My Products Page

> **Note:** Authentication (JWT) will be integrated in the next development phase.

---

## ✏️ Update Product

**Endpoint**

```http
PATCH /seller/my/product/:id
```

**Purpose**

Updates an existing product.

**URL Parameter**

```text
:id = Product ObjectId
```

**Used In**

- Edit Product Page
- Seller Dashboard

---

## 🗑️ Delete Product

**Endpoint**

```http
DELETE /seller/my/product/:id
```

**Purpose**

Deletes an existing product permanently.

**URL Parameter**

```text
:id = Product ObjectId
```

**Used In**

- Seller Dashboard
- Delete Product Button

---

## 👥 Get All Users

**Endpoint**

```http
GET /users
```

**Purpose**

Returns all registered users.

**Used In**

- Admin Dashboard
- User Management

---

## 🚫 Mark Seller as Fraud

**Endpoint**

```http
PATCH /admin/users/fraud/:id
```

**Purpose**

Marks a seller as fraudulent and automatically hides all products uploaded by that seller.

**URL Parameter**

```text
:id = User ObjectId
```

**Used In**

- Admin Dashboard
- Seller Management

---

# 🚧 Upcoming APIs

| Method | Endpoint | Purpose |
| :----- | :------- | :------ |
| POST | `/auth/register` | Register User |
| POST | `/auth/login` | Login User |
| POST | `/orders` | Place New Order |
| GET | `/orders` | Get Order History |
| POST | `/wishlist` | Add Product to Wishlist |
| GET | `/wishlist` | Get Wishlist Items |
| POST | `/reviews` | Add Product Review |
| GET | `/reviews` | Get Product Reviews |
| POST | `/cart` | Add Product to Cart |
| GET | `/cart` | Get Cart Items |

---

# 📌 Development Notes

- Authentication middleware (**JWT**) will be added in the next phase.
- Protected routes will use `req.user` after authentication is implemented.
- Products are currently created with a default status of **pending**.
- Future updates will include **Orders, Cart, Wishlist, Reviews, Stripe Payment, and Dashboard Analytics**.