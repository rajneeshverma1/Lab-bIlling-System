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

## ⚙️ Quick Start Installation (3 Steps)

Follow these simple steps to install and run the project locally:

### 1. Clone the Repository
Open your terminal and run:
```bash
git clone https://github.com/rajneeshverma1/Lab-bIlling-System.git
cd Lab-bIlling-System
```

### 2. Install Packages & Setup Env
Install the required packages:
```bash
npm install
```
Next, create the environment file to connect to your MongoDB:
- **On Mac/Linux**:
  ```bash
  cp .env.local.example .env.local
  ```
- **On Windows (Command Prompt)**:
  ```cmd
  copy .env.local.example .env.local
  ```
- **On Windows (PowerShell)**:
  ```powershell
  cp .env.local.example .env.local
  ```
*(Open `.env.local` in your editor and configure your `MONGODB_URI` if you are using MongoDB Atlas or a non-default local URI).*

### 3. Start the Application
Run the Next.js development server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser, and you're good to go! 🎉
