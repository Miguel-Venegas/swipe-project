# Swipe — Responsive Landing Page

🔗 **Live Demo:** https://swipe-project-mocha.vercel.app/  
📦 **Repository:** https://github.com/Miguel-Venegas/swipe-project

A fully responsive, mobile-friendly marketing landing page built with **semantic HTML**, a **CSS design system**, and a small amount of **vanilla JavaScript** for responsive navigation.

This project was completed as the culminating assignment for an HTML/CSS course. Rather than following a guided tutorial, the page was **designed and implemented independently using learned concepts**, then compared against the course reference solution to evaluate different implementation approaches.

---

## Overview

The goal of this project was to apply core frontend fundamentals to a real-world style landing page, with emphasis on:

- layout structure
- responsive behavior
- reusable styling patterns
- maintainable CSS architecture

The result is a static, production-style marketing page with full desktop, tablet, and mobile support.

---

## Features

- **Responsive layout**
  - Desktop, tablet, and mobile breakpoints
  - Layout adapts using Flexbox, Grid, and media queries

- **Responsive navigation**
  - Desktop navigation bar
  - Mobile hamburger menu with slide-in panel

- **Minimal JavaScript**
  - Handles UI state only (menu open/close + icon animation)
  - No libraries or frameworks

- **CSS design system**
  - Centralized CSS variables for:
    - colors
    - typography
    - spacing
    - sizing
    - animation timing

- **Reusable layout patterns**
  - Two-column layouts
  - Four-column grids
  - Section and content containers

- **Advanced styling**
  - Skewed background sections
  - Layered layouts using `z-index`
  - Hover states and transitions

---

## Mobile Navigation Logic

On smaller screens:

- The desktop navigation menu is hidden
- A hamburger icon is displayed
- Clicking the icon:
  - animates the hamburger bars using CSS transforms
  - slides the mobile navigation panel into view

JavaScript is intentionally minimal and only toggles CSS classes; all animation and layout behavior is handled in CSS.

---

## 🛠 Tech Stack

- **HTML5**
  - Semantic structure (`nav`, `main`, `section`, `footer`)

- **CSS3**
  - Custom properties (design tokens)
  - Flexbox & Grid
  - Media queries
  - Transitions & transforms

- **Vanilla JavaScript**
  - DOM selection
  - Event listeners
  - Class toggling for UI state

---

## Deployment

- Deployed with **Vercel**
- Static frontend deployment
- Optimized for fast load times and responsive rendering

---

## What I Learned

- How to translate design intent into layout logic
- How CSS architecture affects scalability and maintainability
- How responsive navigation relies more on layout/state control than JavaScript
- How multiple implementations can validly solve the same UI problem

---

## Notes

This project emphasizes frontend fundamentals and layout reasoning rather than interactivity or backend integration, and serves as a foundation for more complex frontend and full-stack projects.