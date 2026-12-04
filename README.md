# 💰 Budget Tracker

> A **portable, offline-first, single-user** monthly budget tracker that runs entirely in your browser. No installation, no signup, no server — just download and use.

![Status](https://img.shields.io/badge/status-active-success)
![Version](https://img.shields.io/badge/version-2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Offline](https://img.shields.io/badge/offline-100%25-brightgreen)
![No Backend](https://img.shields.io/badge/backend-none-lightgrey)

---

## 📖 Table of Contents

- [About The Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Screenshots](#-screenshots)
- [Demo](#-demo)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Data & Privacy](#-data--privacy)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🎯 About The Project

**Budget Tracker** is a lightweight, privacy-focused personal finance tool built for people who want to track their monthly expenses without sharing data with any third-party service.

Most budget apps require an account, sync your data to their servers, or charge a monthly fee. This project is the opposite:

- ✅ **100% Offline** — works without internet
- ✅ **No Signup** — just open and start using
- ✅ **No Backend** — all data stays on your device
- ✅ **Portable** — works on any modern browser (PC/Mobile)
- ✅ **Free Forever** — MIT licensed, no hidden costs

Whether you're a student tracking pocket money, a professional managing salary, or a family keeping household expenses in check — this tracker adapts to you.

---

## ✨ Features

### 💵 Core Tracking
- **Income & Expense entries** with category, date, and notes
- **Month-wise view** — switch between any month instantly
- **Persistent storage** — data saved via IndexedDB, survives browser restarts
- **Manual + Recurring entries** — add one-off or auto-repeating transactions

### 📊 Visual Analytics
- **Doughnut chart** — category-wise expense breakdown
- **Grouped bar chart** — income vs expense comparison (last 6 months)
- **Month-over-month comparison** — see exact difference vs previous month
- **Per-category bar chart** — which category increased/decreased

### 🔁 Smart Recurring Transactions
- Set rent, salary, Netflix, EMI once → **auto-adds every month**
- **Duplicate prevention** — won't double-add if you manually entered it
- **Day-of-month control** — add on 1st, 5th, 15th, etc.
- **Manual "Run Now"** — for testing or immediate execution

### 🚨 Budget Alerts
- Set monthly budget limit
- **80% warning** — soft yellow alert before overspend
- **100% danger alert** — red banner when budget crossed

### 🛠️ Utility Features
- **Export/Import JSON** — backup & restore your full data
- **Custom categories** — add/remove based on your lifestyle
- **Dark mode** — comfortable viewing at night
- **Multi-currency support** — ₹, $, €, £, or custom symbol
- **Delete individual entries** — with confirmation prompt

### 📱 Responsive Design
- **Mobile-first** — works perfectly on phones (360px+)
- **Tablet & desktop** — adapts to larger screens
- **Modern fintech UI** — clean typography, soft shadows, gradients
- **Micro-animations** — subtle, non-distracting polish

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | HTML5, CSS3, Vanilla JS | No framework — fast, portable |
| **Charts** | [Chart.js](https://www.chartjs.org/) v4 | Pie, bar, doughnut charts |
| **Storage** | IndexedDB + LocalStorage | Structured data + settings |
| **Fonts** | Google Fonts (Inter, Plus Jakarta Sans) | Premium typography |
| **Offline** | No external dependencies at runtime | Fully self-contained |

**Why no framework?**
Frameworks like React/Vue add build steps, dependencies, and complexity. For a personal tracker that needs to be portable (just double-click `index.html`), vanilla JS is the best choice. Zero build tools = zero maintenance headaches.

---

## 📸 Screenshots

> _Add your own screenshots here after running the app._
> 
### Dashboard
![Dashboard](screenshots/dashboard.png)
_Summary cards + pie chart + recent transactions_

### Add Entry
![Add Entry](screenshots/add-entry.png)
_Clean form with category selection_

### History
![History](screenshots/history.png)
_Filterable table with export/import_

### Compare
![Compare](screenshots/compare.png)
_Month-over-month comparison with bar chart_

### Recurring
![Recurring](screenshots/recurring.png)
_Auto-add rules + budget alerts_

### Dark Mode
![Dark Mode](screenshots/dark-mode.png)
_Full dark theme support_

---

## 🎮 Demo

**Try it live:** _(Add your GitHub Pages link here after deploying)_

Or run locally — it's literally 2 steps:

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/budget-tracker.git

# 2. Open in browser
cd budget-tracker
# Double-click index.html (or right-click → open with browser)

```
⭐ Show Your Support
If this project helped you or inspired you, give it a ⭐ on GitHub — it means a lot!

And if you build something on top of it, drop a link — always happy to see what people create.

<div align="center">
Built with ❤️ for people who want to own their data.
⬆ Back to Top

</div> ```
