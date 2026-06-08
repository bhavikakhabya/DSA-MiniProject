# 🍽️ Smart Restaurant Management System

> A **DSA-powered** restaurant management mini-project featuring a C++ backend engine and an interactive React frontend that mirrors its core logic in the browser.

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [DSA Concepts Used](#-dsa-concepts-used)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Running the C++ Backend](#running-the-c-backend)
  - [Running the React Frontend](#running-the-react-frontend)
- [Module Breakdown](#-module-breakdown)
  - [C++ Backend — main.cpp](#c-backend--maincpp)
  - [React Frontend](#react-frontend)
- [Screenshots](#-screenshots)
- [Contributors](#-contributors)
- [License](#-license)

---

## 📖 About the Project

- **Smart Restaurant** is a mini-project built to demonstrate how fundamental **Data Structures and Algorithms** can be applied to solve real-world restaurant management problems.
- The project contains two layers:
  - A **C++ console application** (`main.cpp`) that implements the core DSA logic (BST, Queue, Stack, Sorting, Maps).
  - A **React + Vite web frontend** that provides an interactive, visual demo of the same algorithms running in the browser.
- The system handles menu management, order processing, table allocation, inventory tracking, dynamic pricing, and predictive wait-time estimation.

---

## ✨ Key Features

- **🔍 BST-Based Menu Search** — Instantly look up any dish by its numeric ID using a Binary Search Tree.
- **📋 Order Queue (FIFO)** — Orders are enqueued and processed in first-in-first-out order with VIP priority support.
- **↩️ Undo Last Order (Stack)** — Cancel the most recent order using a stack-based undo mechanism.
- **🪑 Smart Table Allocation** — Allocate the best-fit table for a party using sorting; the frontend extends this with a graph-based BFS merge for large groups.
- **📦 Inventory Management** — Track ingredient stock levels with low-stock alerts using a Map/Hash Map.
- **💰 Dynamic / Surge Pricing** — Adjust dish prices in real time based on demand and queue depth.
- **⏱️ Predictive Wait-Time Estimation** — Estimate preparation time using a DP-like accumulation that factors in queue congestion, dish complexity, and chef efficiency.
- **🌗 Dark / Light Theme Toggle** — Switch between light and dark modes with persistent preference via `localStorage`.

---

## 🧠 DSA Concepts Used

| # | Data Structure / Algorithm | Where It Is Used |
|---|---------------------------|------------------|
| 1 | **Binary Search Tree (BST)** | Menu storage and O(log n) dish lookup by ID (`insert`, `search` in `main.cpp`; `findDishById` in `model.js`) |
| 2 | **Queue (FIFO)** | Order processing — orders are enqueued and dispatched sequentially (`queue<Order>` in `main.cpp`; `dispatchOrderSample` in `model.js`) |
| 3 | **Stack (LIFO)** | Undo / cancel the last order (`stack<Order>` in `main.cpp`) |
| 4 | **Sorting (Best-Fit)** | Table allocation — tables sorted by capacity, first-fit match (`sort` + linear scan in `main.cpp`; `allocateTables` in `model.js`) |
| 5 | **Graph + BFS** | Adjacent-table merging for large parties in the frontend (`allocateTables` BFS traversal in `model.js`) |
| 6 | **Map / Hash Map** | Inventory tracking with key-value ingredient stock (`map<string,int>` in `main.cpp`; `inventory` object in `model.js`) |
| 7 | **Dynamic Programming (DP-style)** | Predictive wait-time estimation — iterative accumulation with congestion and efficiency factors (`predictPrepTimeDP` in `model.js`) |
| 8 | **Priority Queue (Logical)** | VIP orders are sorted to the front of the dispatch queue (`dispatchOrderSample` comparator in `model.js`) |

---

## 🛠️ Tech Stack

### Backend (Console)
- **Language:** C++
- **Standard Libraries:** `<iostream>`, `<queue>`, `<stack>`, `<map>`, `<vector>`, `<algorithm>`

### Frontend (Web)
- **Framework:** React 18
- **Build Tool:** Vite 5
- **Styling:** Vanilla CSS with CSS custom properties (light/dark theming)
- **Language:** JavaScript (JSX)

---

## 📁 Project Structure

```
dsa_cpp_miniproject/
│
├── main.cpp                          # C++ backend — core DSA logic
│
├── frontend/                         # React + Vite web frontend
│   ├── index.html                    # HTML entry point
│   ├── package.json                  # NPM dependencies & scripts
│   │
│   └── src/
│       ├── main.jsx                  # React DOM mount point
│       ├── App.jsx                   # Root application component
│       ├── styles.css                # Global CSS (light/dark themes)
│       │
│       ├── data/
│       │   └── model.js              # Core DSA logic (BST, Queue, DP, BFS, Pricing)
│       │
│       └── components/
│           ├── BSTSearch.jsx          # BST ID-based dish search
│           ├── OrderQueue.jsx         # Kitchen dispatch queue (VIP priority)
│           ├── PredictiveWait.jsx     # Wait-time estimator (DP)
│           ├── TableAllocator.jsx     # Floor table allocation (Sort + BFS)
│           ├── Inventory.jsx          # Ingredient stock tracker (Map)
│           └── ThemeToggle.jsx        # Dark / Light mode toggle
│
└── README.md                         # ← You are here
```

---

## 🚀 Getting Started

### Prerequisites

- **For C++ backend:**
  - A C++ compiler (g++, clang++, or MSVC)
- **For React frontend:**
  - [Node.js](https://nodejs.org/) (v16 or above)
  - npm (comes with Node.js)

---

### Running the C++ Backend

```bash
# 1. Navigate to the project root
cd dsa_cpp_miniproject

# 2. Compile
g++ -o restaurant main.cpp

# 3. Run
./restaurant
```

- The console will display the menu, prompt you to place orders, show preparation status, offer undo, compute dynamic pricing, and allocate tables interactively.

---

### Running the React Frontend

```bash
# 1. Navigate to the frontend directory
cd dsa_cpp_miniproject/frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

- Open the URL shown in the terminal (usually `http://localhost:5173`) to access the interactive dashboard.

---

## 📦 Module Breakdown

### C++ Backend — `main.cpp`

| Function / Struct | Purpose |
|---|---|
| `struct Menu` | Stores dish info — `id`, `name`, `price`, `complexity` |
| `struct Node` | BST node wrapping a `Menu` item |
| `insert(root, menu)` | Inserts a menu item into the BST |
| `search(root, id)` | Searches the BST for a dish by ID |
| `struct Order` | Stores an order — `id`, `qty`, `item` |
| `prepTime(base, qSize, complexity)` | Calculates estimated preparation time |
| `dynamicPrice(price, demand)` | Adjusts price based on demand level |
| `allocateTable(tables, people)` | Finds the best-fit table using sorting |
| `main()` | Drives the full restaurant workflow end-to-end |

---

### React Frontend

| Component | File | Description |
|---|---|---|
| **App** | `App.jsx` | Root layout — header, card grid, footer |
| **BSTSearch** | `BSTSearch.jsx` | Input a dish ID → search the BST → display result |
| **OrderQueue** | `OrderQueue.jsx` | Shows the kitchen dispatch queue with VIP priority sorting |
| **PredictiveWait** | `PredictiveWait.jsx` | Adjust queue depth & chef count → predict total prep time |
| **TableAllocator** | `TableAllocator.jsx` | Enter party size → allocate best-fit / merged tables |
| **Inventory** | `Inventory.jsx` | View, add, and deduct stock with low-stock highlighting |
| **ThemeToggle** | `ThemeToggle.jsx` | Toggle dark/light theme with persistent `localStorage` |

| Data / Logic | File | Description |
|---|---|---|
| `createDishes()` | `model.js` | Returns the static dish catalogue |
| `findDishById()` | `model.js` | BST-style lookup by dish ID |
| `dispatchOrderSample()` | `model.js` | Generates and priority-sorts sample orders |
| `predictPrepTimeDP()` | `model.js` | DP-based wait-time prediction |
| `allocateTables()` | `model.js` | Best-fit allocation with BFS merge fallback |
| `getSurgePrice()` | `model.js` | Computes surge-adjusted pricing |
| `inventory`, `deduct()`, `addStock()` | `model.js` | In-memory inventory with threshold alerts |

---

## 👥 Contributors

| Name | Contribution |
|------|-------------|
| **Aryan** | BST menu storage and search (C++ backend) |
| **Bhavika** | Order queue, dynamic pricing, table allocation (C++ backend) |
| **Snehil** | Main driver function and console UI flow (C++ backend) |

---

## 📄 License

This project is built for **academic / educational purposes** as a Semester 2 DSA Mini-Project.

---

<p align="center">
  Made with ❤️ using C++ and React
</p>
