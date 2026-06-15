# 🛍️ Jinadari - Premium Fashion E-Commerce Platform

A comprehensive, full-stack e-commerce platform built with a **Microservices Architecture**. Designed for a premium fashion brand, this system features a highly interactive customer storefront and a powerful, real-time administrative dashboard for seamless business operations.

---

## 🏗️ Architecture Overview

This project is structured using a distributed **Microservices Architecture** to ensure high availability, scalability, and separation of concerns. The backend is divided into specialized nodes, communicating seamlessly with a dynamic React.js frontend.

### 🔌 Microservices Cluster Map

| Service Name | Port | Description |
| :--- | :--- | :--- |
| **Auth Service** | `5002` | Handles user registration, authentication, and customer registry. |
| **Payment Service** | `5003` | Manages checkout processes and transaction tracking. |
| **Notification Service** | `5004` | Dispatches order confirmations and promotional email campaigns. |
| **Category Service** | `5005` | Manages apparel categories and classifications. |
| **Media Service** | `5006` | Handles image uploads and static media delivery. |
| **Marketing Service** | `5007` | Manages discount coupons, dynamic hero banners, and customer reviews. |
| **Product Inventory** | `8081` | Core catalog management, stock levels, and product deployment. |
| **Order Fulfillment** | `8082` | Order placement, status tracking, and fulfillment lifecycle. |

---

## 💻 Tech Stack

### Frontend (Client Interface & Admin Terminal)
* **React.js** (Component-driven UI)
* **Tailwind CSS** (Utility-first styling & animations)
* **Axios** (Promise-based HTTP client for API communication)
* **Recharts** (Data visualization & analytics)
* **Lucide React** (Modern iconography)
* **Vite** (Next-generation frontend tooling)

### Backend (Microservices Cluster)
* **Spring Boot (Java)** & **Node.js**
* **RESTful APIs** for cross-service communication
* **JPA / Hibernate** for ORM and database management

---

## 🚀 Key Features

### For Customers
* **Advanced Product Viewer:** Includes 1:1 dynamic image crop-zoom, hover interactions, and dynamic size guides.
* **Smart Cart System:** Groups identical products while separating different sizes/colors of the same SKU.
* **Promo Code Engine:** Real-time coupon validation with usage limits and automatic cart discount calculation.
* **Community Reviews:** Ability to submit product reviews with star ratings (subject to admin approval before public display).

### For Administrators (Live Control Terminal)
* **Real-time Dashboard:** Visual analytics of total sales, low stock alerts, and category distributions using interactive charts.
* **Catalog Editor:** Full CRUD operations for products and categories, including multi-image uploads to the Media Service.
* **Fulfillment System:** Track and update order statuses (Pending -> Confirmed -> Delivered) with automated email dispatch.
* **Marketing Hub:** 
  - Deploy bulk promotional emails via the Notification Service.
  - Generate and monitor usage limits of promotional coupons.
  - Review moderation (Approve/Pending) for customer feedback.
  - Live Website Content Editor to dynamically change Hero Banners.

---

## ⚙️ Local Setup & Execution

### Prerequisites
* Node.js (v16+)
* Java (JDK 17+)
* Maven
* Respective Databases configured for microservices (MySQL / MongoDB).

### Running the Frontend
1. Navigate to the frontend directory.
2. Install dependencies:
```bash
   npm install
