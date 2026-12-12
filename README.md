# 💰 Budget Tracker

> A **portable, offline-first, single-user** monthly budget tracker that runs entirely in your browser. No installation, no signup, no server — just download and use.

![Status](https://img.shields.io/badge/status-active-success)
![Version](https://img.shields.io/badge/version-2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Offline](https://img.shields.io/badge/offline-100%25-brightgreen)
![No Backend](https://img.shields.io/badge/backend-none-lightgrey)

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

### Dashboard
<img src="screenshots/dashboard.png" alt="Dashboard" width="650">
<br>
<em>Summary cards + pie chart + recent transactions</em>

### Add Entry
<img src="screenshots/add-entry.png" alt="Add Entry" width="650">
<br>
<em>Clean form with category selection</em>

### History
<img src="screenshots/history.png" alt="History" width="650">
<br>
<em>Filterable table with export/import</em>

### Compare
<img src="screenshots/compare.png" alt="Compare" width="650">
<br>
<em>Month-over-month comparison with bar chart</em>

---

## 🚀 Run Locally
Run locally — it's literally **2 steps**:

**1. Clone the repo**
```bash
git clone https://github.com/harishnirmalkar2128-hub/budget-tracker.git

```
2. Open in browser
```bash
cd budget-tracker
```
(Double-click index.html, or right-click → Open with your browser)

## ⭐**Show Your Support**
-If this project helped you or inspired you, give it a ⭐ on GitHub — it means a lot!

---
# 👨‍💻 Author

* **Name:** Harish Nirmalkar
* **Course:** Master of Computer Applications (MCA)
* **GitHub:** [@harishnirmalkar2128-hub](https://github.com/harishnirmalkar2128-hub)
* **LinkedIn:** [Harish Nirmalkar](https://www.linkedin.com/in/harish-nirmalkar2128/)
