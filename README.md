# Aetheria AI - Interactive Web Platform & Responsive Navigation

![Build Status](https://img.shields.io/badge/Status-Active_Production-brightgreen)
![Category](https://img.shields.io/badge/Category-Web_Application-blue)
![Technologies](https://img.shields.io/badge/Tech-HTML5_|_CSS3_|_JavaScript-orange)

## 📌 Overview

**Aetheria AI** is a state-of-the-art responsive web application featuring an **Interactive Navigation Menu** fixed to the top of the viewport. The navigation bar dynamically transforms its background color, blur depth, elevation, and active item highlight when scrolling down or hovering over menu items.

---

## ✨ Key Features & Component Interactivity

### 1. 🎯 Fixed Interactive Navigation Menu
* **Fixed Position**: Stays anchored at the top of the screen across all sections.
* **Scroll-Driven Transformations**:
  * Automatically shifts from a transparent header to a glassmorphic floating menu upon scrolling (> 40px).
  * Modifies opacity, backdrop blur (`backdrop-filter`), border-glow, and shadow dynamically.
* **Hover Animations**:
  * Navigation links feature smooth hover color shifts, glowing indicator pills, and animated icon states.
* **Active Section Tracking**:
  * Integrates high-performance `IntersectionObserver` to highlight the menu link corresponding to the section in view.
* **Top Progress Indicator**:
  * Real-time reading progress bar displaying scroll percentage.

### 2. 🌙 Adaptive Dark / Light Theme System
* Instant theme toggle button with smooth icon rotation (Moon / Sun).
* Automatically remembers user preference in `localStorage`.

### 3. 🎨 Live Navbar Customizer & Controls
* Real-time glass blur strength slider (`0px` to `30px`).
* Dynamic navbar accent color selector (Indigo, Pink, Emerald, Amber, Cyan).
* Style preset options: *Floating Glass*, *Minimal Clean*, and *Vibrant Gradient*.

### 4. 📱 100% Mobile Responsive Layout
* Fully responsive across desktop, tablet, and mobile displays.
* Animated hamburger menu button morphing into an 'X' with a smooth glass slide-out drawer.

---

## 🛠️ Tech Stack

* **HTML5**: Semantic tags (`<header>`, `<nav>`, `<section>`, `<footer>`, `<form>`).
* **CSS3**: Vanilla CSS with custom properties (CSS variables), Flexbox, CSS Grid, Glassmorphism backdrop-filters, keyframe animations, and media queries.
* **JavaScript**: Pure ES6 Vanilla JavaScript, `IntersectionObserver`, `scroll` event handling, theme persistence, and custom toast notifications.

---

## 📂 Project Structure

```
project/
│
├── index.html        # Main HTML structure & semantic layout
├── style.css         # Custom CSS design system & responsive layout
├── script.js        # JavaScript interactivity, scroll detection & theme state
└── README.md         # Detailed project documentation
```

---

## 🚀 How to Run Locally

1. **Open `index.html`**:
   * Double-click `index.html` to view directly in your web browser.
2. **Or run with a local server**:
   * **Python**: `python -m http.server 8080` (open `http://localhost:8080`)
   * **Node.js**: `npx serve .`
