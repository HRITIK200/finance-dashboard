# 💰 Finance Dashboard

## 📌 Overview

This is a responsive **Finance Dashboard UI** built using React and Tailwind CSS.
It allows users to track their financial activity including income, expenses, and overall balance through an intuitive interface.

The project focuses on frontend design, state management, and interactive UI components.

---

## 🚀 Features

### 📊 Dashboard Overview

* Total Balance, Income, and Expense summary cards
* Line chart showing financial trends over time
* Pie chart showing spending breakdown by category

### 📋 Transactions Section

* View all transactions in a table
* Search transactions by category
* Delete transactions (Admin only)

### 🔐 Role-Based UI

* **Viewer** → Can only view data
* **Admin** → Can add and delete transactions
* Role switching via dropdown

### ➕ Add Transaction (Admin)

* Add new income or expense
* Form with validation

### 🧠 Insights Section

* Highest spending category
* Total income and expenses
* Savings calculation

### 💾 Data Persistence

* Data stored in **localStorage**
* Remains saved after page refresh

### 📱 Responsive Design

* Works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **Charts:** Recharts
* **State Management:** React Context API
* **Storage:** LocalStorage

---

## 📂 Project Structure

src/
├── components/
│   ├── Navbar.jsx
│   ├── Charts.jsx
│   ├── TransactionTable.jsx
│   ├── AddTransaction.jsx
│   ├── Insights.jsx
│
├── pages/
│   └── Dashboard.jsx
│
├── context/
│   └── AppContext.jsx
│
├── data/
│   └── mockData.js
│
├── App.jsx
└── main.jsx

---

## ⚙️ Setup Instructions

1. Clone the repository

```bash
git clone https://github.com/your-username/finance-dashboard.git
cd finance-dashboard
```

2. Install dependencies

```bash
npm install
```

3. Run the project

```bash
npm run dev
```

4. Open in browser

```
http://localhost:5173
```

---

## 🌐 Deployment

This project is deployed on Vercel:

👉 (Add your Vercel link here after deployment)

---

## 🎯 Key Highlights

* Clean and minimal UI design
* Modular and reusable components
* Role-based UI logic
* Proper state management
* Handles edge cases (empty state, filtering)
* Fully responsive layout

---

## 🧠 Learnings

* Built reusable UI components
* Implemented Context API for global state
* Integrated charts for data visualization
* Managed role-based UI logic
* Improved UI/UX design skills

---

## 👨‍💻 Author

**Hritik Pal**

---

## 📌 Note

This project is built as part of a frontend assignment to demonstrate UI design, state management, and frontend development skills.
