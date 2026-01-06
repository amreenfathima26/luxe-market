# LuxeMarket - Premium Online Grocery Store 🛒

A modern, feature-rich online grocery store built with **HTML, CSS, and Vanilla JavaScript**. 

> **Live Demo:** [Insert your GitHub Pages Link Here]

## ✨ Features

- **Premium UI**: Glassmorphism design with responsiveness and animations.
- **Full E-Commerce Flow**: 
  - Browse products by category.
  - Real-time **Search** and **Filtering**.
  - **Sort** by price or name.
  - Add to **Cart** and **Wishlist**.
  - Full **Checkout** process with mock payment.
  - **Order History** in User Profile.
- **Admin Dashboard**:
  - Add new products.
  - Create and manage ad campaigns.
- **Tech Stack**:
  - **Frontend**: Plain HTML5, CSS3, JavaScript (ES6+).
  - **State Management**: Custom centralized `Store` using `localStorage` (No backend required!).
  - **Routing**: Custom Hash-based Router (SPA).

## 🚀 How to Run Locally

Since this project uses modern JavaScript Modules (`import`/`export`), it **must** be run on a local web server (opening `index.html` directly will not work).

### Option 1: Using the provided script (Windows)
1. Double-click `start.bat` in the project folder.
2. It will start a local Python server and open the site in your browser automatically.

### Option 2: Using Python manually
```bash
# Open terminal in project folder
python -m http.server 8000
# Open http://localhost:8000
```

### Option 3: Using VS Code Live Server
1. Install the "Live Server" extension.
2. Right-click `index.html` -> "Open with Live Server".

## 📦 Deployment (GitHub Pages)

This project handles routing via **Hash-based routing** (`/#/shop`), making it 100% compatible with GitHub Pages without any complex configuration!

1. Upload files to a GitHub repository.
2. Go to **Settings** -> **Pages**.
3. Select `main` branch and save.
4. Your site is live! ✅

## 👤 Admin Access

To access the Admin Dashboard features:
- **Email**: `admin@admin.com`
- **Password**: `admin`

## 📝 License

Free to use for learning and educational purposes.
