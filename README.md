# Computer Lab Accessories Billing System

A clean, responsive, and minimalist Billing System built with Next.js (App Router), TypeScript, Tailwind CSS, and MongoDB (Mongoose), designed for college mini projects.

It features a modern dark-zinc theme, live telemetry cards, dynamic invoices constructor, auto-reducing inventory stock, and customizable receipt printing modes.

---

## 🚀 Key Features

- **Telemetry Dashboard**: Displays total inventory size, active invoice transactions count, and gross revenues recorded in real-time.
- **Product Hub**: Catalog overview to list, search, add, edit, and delete accessories (CRUD) with color-coded alerts indicating stock levels.
- **Invoices Ledger**: Queryable invoice log with navigation to custom receipt templates.
- **Receipt Printing Mode**: Custom receipt layout optimized to render cleanly under browser print triggers (Ctrl + P or Cmd + P).

---

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4.0 (dark theme configuration)
- **Language**: TypeScript
- **Database**: MongoDB
- **ODM**: Mongoose
- **Icons**: Lucide React

---

## 🏗 Project Folder Structure

```text
billing/
├── app/                  # Next.js App Router folders
│   ├── api/              # API routes (dashboard, products, bills)
│   ├── bills/            # Billing UI (new, lists, detailed page)
│   ├── products/         # Catalog UI (lists, new, edit forms)
│   ├── globals.css       # Core Tailwind and printing styles
│   └── layout.tsx        # Dashboard root shell with Sidebar
├── components/           # Reusable frontend components
├── lib/                  # DB connection and mongoose adapters
├── models/               # Mongoose Schema definitions (Product, Bill)
├── public/               # Static assets
├── .env.local.example    # Configuration variables blueprint
└── package.json          # Dependency packages configurations
```

---

## ⚙ Setup Instructions

### 1. Prerequisite
Ensure you have **Node.js** and **MongoDB** installed and running on your system.

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables Config
Create a copy of `.env.local.example` named `.env.local` and configure your database URI:
```bash
MONGODB_URI=mongodb://localhost:27017/computer_lab_billing
NEXT_PUBLIC_APP_NAME="Computer Lab Billing System"
```

### 4. Running the Project
Launch the local Next.js development server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.
