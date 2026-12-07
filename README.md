# Match Your Personality 🕸️

A simple, interactive web app that matches your personality to a Marvel Avenger.
It calculates the closest match using Euclidean distance in a 10-dimensional space. 

🔗 **Live Demo:**  [https://syonsabnani.github.io/match-your-personality/]
## How it works (The Logic)
I stored the traits of 10 Avengers in a JavaScript array. 
When a user rates themselves on the sliders, the app calculates the "distance" between the user's scores and each Avenger's scores. The Avenger with the smallest distance is the winner.

## Tech Stack
* **HTML/CSS:** Custom dark mode UI, Flexbox, and media queries for mobile.
* **Vanilla JavaScript:** All the game logic and DOM manipulation.
* **Chart.js:** To draw the Bar chart and Donut chart.
* **Canvas-Confetti & Web Speech API:** For the celebration effects and voice.

---

## 🗺️ How I built this (The 10-Day Journey)

*I followed a strict one-step-at-a-time plan to build this from scratch.*

### ✅ Day 1: Skeleton & UI
- [x] Setup HTML, CSS, JS files.
- [x] Dark gradient theme.
- [x] Git & GitHub setup.

### ✅ Day 2: Dynamic Sliders
- [x] Avenger data matrix.
- [x] Name screen -> Quiz screen transition.
- [x] 10 sliders generated via JS loop.

### ✅ Day 3: The Math (Euclidean Distance)
- [x] Write the Euclidean distance formula.
- [x] Calculate match and find the Avenger with the lowest distance.

### ✅ Day 4 & 5: Result Screen & Charts
- [x] Big "You are..." reveal with the exact text flow.
- [x] Percentage match calculation.
- [x] Bar Chart (User vs Avenger) and Donut Chart (Top 3).

### ✅ Day 6 & 7: Responsive & Polish
- [x] Fixed the mobile layout.
- [x] Made HUD sliders (glowing purple dot, Stark Gold hover).
- [x] Added a custom "Data Mask" favicon.

### ✅ Day 8, 9 & 10: Effects & Deployment
- [x] Added confetti and Text-to-Speech on the result screen.
- [x] Fixed the empty name bug and checked the console.
- [x] Deployed live on GitHub Pages.

---
*Disclaimer: This is a fan-made project for educational purposes. All Marvel characters belong to Disney/Marvel.*