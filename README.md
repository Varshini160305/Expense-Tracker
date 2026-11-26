# Personal Expense Tracker

A lightweight, responsive financial dashboard built with vanilla HTML, CSS, and JavaScript. Track daily income and expenses, filter transaction history by category, and visualize spending habits with a custom HTML5 Canvas chart.

## Features

- *Real-Time Balance Calculation:* Automatically computes total balance, income, and expenses.
- *Data Persistence:* Uses browser localStorage so transactions remain saved across page reloads.
- *Category Filtering:* Filter transaction history dynamically by spending category.
- *Custom Canvas Visualization:* Renders a live donut chart breaking down expenses by category without third-party chart libraries.
- *Dark Mode Support:* Toggle between light and dark themes using CSS custom properties.

## Tech Stack

- *HTML5:* Semantic layout and <canvas> graphics.
- *CSS3:* CSS Grid, Flexbox, responsive media queries, and CSS variables.
- *JavaScript (ES6+):* DOM manipulation, array methods (reduce, filter, map), Canvas API, and Web Storage API.

## Getting Started in VS Code

1. *Clone or download* this project folder to your computer.
2. Open the folder in *Visual Studio Code*.
3. Install the *Live Server* extension (by Ritwick Dey) if you haven't already.
4. Right-click index.html and select *Open with Live Server* to launch the app in your browser.

## Future Improvements

- Add CSV export functionality for monthly reports.
- Include a date picker and monthly spending comparison view.
- Add a legend next to the donut chart displaying percentage breakdowns.
