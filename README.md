<div align="center">

# 🚀 WebCraft AI — Prompt-to-Website SaaS Platform

**Transform natural language prompts into responsive, production-ready single-page websites with instant live editing and one-click deployment.**

[![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Framework-Express%20v5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Stripe](https://img.shields.io/badge/Payments-Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![Render](https://img.shields.io/badge/Deployment-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://render.com/)
[![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)](LICENSE)

[**🌐 Live Application**](https://websitebuilder-6.onrender.com/) • [**📦 GitHub Repository**](https://github.com/SiddharthRai22/websiteBuilder)

</div>

---

## 📌 Overview

**WebCraft AI** is a full-stack **AI-powered Web Building SaaS platform** that enables users, designers, and developers to instantly generate complete, responsive, framework-free websites using natural language prompts. 

Equipped with a **Monaco-based IDE**, split-screen live preview, token/credit-based monetization via **Stripe Checkout & Webhooks**, and an instant hosting engine, WebCraft AI bridges the gap between raw AI code generation and deployment-ready web products.

---

## ✨ Features

- 🧠 **AI Prompt-to-Code Generation**: Leverages OpenRouter LLM architecture with a specialized system prompt to craft production-ready HTML5, CSS3, and JavaScript code.
- ⚡ **Interactive Split-Screen Editor**: In-browser code editing using **Monaco Editor** (`@monaco-editor/react`) with real-time DOM re-rendering.
- 🚀 **One-Click Instant Hosting**: Publish generated websites online with unique live URLs for immediate public access.
- 💳 **Credit & Subscription Billing**: Integrated Stripe payment gateway supporting automated credit allocation via secure webhook processing.
- 🔐 **Multi-Provider Authentication**: Seamless user authentication supporting Google OAuth via Firebase Auth and JWT cookie session protection.
- 📊 **Responsive Dashboard**: Manage created websites, monitor credit balances, track deployment statuses, and launch workspace editors.
- 🎨 **Modern Sleek UI**: Built with React 19, Tailwind CSS v4, and Framer Motion for smooth micro-interactions.

---

## 🛠️ Tech Stack

### Frontend
- **Framework & Core:** React 19, Vite
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`), React Redux
- **Routing:** React Router DOM v7
- **Styling & Animations:** Tailwind CSS v4, Motion (Framer Motion)
- **Code Editor:** Monaco Editor (`@monaco-editor/react`)
- **Authentication:** Firebase Authentication (Google OAuth + Email)
- **Icons & HTTP Client:** Lucide React, Axios

### Backend
- **Runtime & Server:** Node.js, Express.js (v5)
- **Database & ORM:** MongoDB, Mongoose v9
- **AI Service:** OpenRouter API (Mistral/LLM integration)
- **Payments & Webhooks:** Stripe SDK (Checkout Sessions + Raw JSON Webhook Handler)
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), Cookie Parser, CORS

### Hosting & Infrastructure
- **Cloud Hosting:** Render (Client & Server deployment)

---

## 🏗️ Architecture & Data Flow

```text
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│                 │  HTTP │                 │  REST │                 │
│  React 19 Client ├──────► Express 5 API   ├──────►   OpenRouter     │
│ (Vite + Redux)  │       │    Server       │       │    (AI LLM)     │
└────────┬────────┘       └────────┬────────┘       └─────────────────┘
         │                         │
         │ Authentication          │ Storage & Billing
         ▼                         ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│  Firebase Auth  │       │  MongoDB Database│       │     Stripe      │
│  (Google OAuth) │       │   (Mongoose)    │       │ (Checkout/Hooks)│
└─────────────────┘       └─────────────────┘       └─────────────────┘
```

### Directory Structure

```text
websiteBuilder/
├── client/                   # Frontend React + Vite Application
│   ├── src/
│   │   ├── components/       # Reusable UI Components (Navbar, Footer, etc.)
│   │   ├── pages/            # Page Views (Home, Dashboard, Editor, Generate, Pricing, LiveSite)
│   │   ├── redux/            # State Management (User & Project Slices)
│   │   ├── firebase.js       # Firebase SDK Configuration
│   │   └── App.jsx           # Main App Routing & Providers
│   └── package.json
│
└── server/                   # Backend Express + Node.js API
    ├── config/               # Database Connection & OpenRouter AI Setup
    ├── controllers/          # Business Logic (Auth, Website, Billing, Webhooks)
    ├── middleware/           # JWT Authentication Middleware (`isAuth.js`)
    ├── models/               # Mongoose Schemas (User, Website)
    ├── routes/               # Express Route Definitions
    ├── index.js              # Server Entry Point & Middleware Pipeline
    └── package.json
```

---

## ⚙️ Environment Variables

### Client (`/client/.env`)
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_BACKEND_URL=http://localhost:5000
```

### Server (`/server/.env`)
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
CLIENT_URL=http://localhost:5173
```

---

## 🚀 Quick Start & Setup

### Prerequisites
- **Node.js**: v18.x or higher
- **npm** or **yarn**
- **MongoDB**: Local instance or MongoDB Atlas URI
- **OpenRouter API Key**: For AI code generation
- **Stripe Account**: For payment testing

### 1. Clone the Repository
```bash
git clone https://github.com/SiddharthRai22/websiteBuilder.git
cd websiteBuilder
```

### 2. Setup & Run Backend Server
```bash
cd server
npm install
# Configure environment variables in server/.env
npm run dev
```
*Server runs at `http://localhost:5000`*

### 3. Setup & Run Frontend Client
```bash
# In a separate terminal window
cd client
npm install
# Configure environment variables in client/.env
npm run dev
```
*Client application runs at `http://localhost:5173`*

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/google` | Public | Authenticate user via Google OAuth & set JWT cookie |
| `GET` | `/api/auth/logout` | Public | Clear authentication cookie & logout user |
| `GET` | `/api/user/me` | Authenticated | Retrieve authenticated user profile & credit balance |
| `POST` | `/api/website/generate` | Authenticated | Generate a new website from AI prompt (deducts credit) |
| `POST` | `/api/website/update/:id` | Authenticated | Save manual code changes to an existing project |
| `GET` | `/api/website/get-all` | Authenticated | Fetch all websites owned by current user |
| `GET` | `/api/website/get-by-id/:id` | Authenticated | Retrieve detailed website code by ID |
| `GET` | `/api/website/deploy/:id` | Authenticated | Deploy website & generate public live URL |
| `GET` | `/api/website/get-by-slug/:slug` | Public | Serve rendered public website preview |
| `POST` | `/api/billing/` | Authenticated | Create Stripe checkout session for credit purchase |
| `POST` | `/api/stripe/webhook` | Stripe System | Handle payment success events & credit top-ups |

---

## 🔮 Future Improvements

- 🌐 **Custom Domain Mapping**: Allow users to point custom domains to deployed projects.
- 📁 **Multi-Page Generation**: Support multi-route file trees with automatic navigation.
- 📦 **Code Export Engine**: One-click download of generated projects as `.zip` archives.
- 👥 **Team Workspaces**: Real-time collaboration on generated websites.
- 🎨 **Design System Presets**: Customizable color palettes, typography, and component libraries.

---

## 🔗 Live Demo & Links

- **Live Deployment:** [websitebuilder-6.onrender.com](https://websitebuilder-6.onrender.com/)
- **Source Code Repository:** [github.com/SiddharthRai22/websiteBuilder](https://github.com/SiddharthRai22/websiteBuilder)

---

## 📄 License

This project is licensed under the **ISC License**.

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/SiddharthRai22">Siddharth Rai</a></sub>
</div>
