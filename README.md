# 🪐 Orbita — Interactive Solar System Telemetry Dashboard

Orbita is a premium, high-fidelity celestial telemetry console that provides structured data and rich visual analytics for the major planets and dwarfs in our solar system. Designed with a spaceship-console aesthetic, Orbita breaks away from standard "AI slop" or generic templates, featuring a dark-void color scheme, smooth CSS sphere animations, and robust, zero-dependency data exploration capabilities.

---

## ✨ Features

- **Dynamic Interactive Visualizer**: Click on any planet row in the telemetry database to scan and load its physical metrics. Watch the left monitor display update with a custom CSS rotating sphere representing the planet's atmospheric colors, gaseous composition, and rings.
- **Advanced Sorting Engine**: Toggle sorting orders (ascending/descending) instantly across Index, Name, Distance from the Sun, Diameter, Moons count, and Mean Temperature.
- **Real-Time Classification Filters**: Segment celestial bodies dynamically using glassmorphic tabs (`Terrestrial`, `Gas Giants`, `Ice Giants`, `Dwarf Planets`).
- **Omnipresent Search Utility**: Fast search filtering across names, orbital profiles, and specific planetary features (e.g. typing "water" will instantly highlight Earth). Press `/` to focus the search console instantly.
- **Telemetry Decorators**: Interactive details such as a fluctuating solar wind speed counter in the header, orbital tracks, and responsive glowing alerts.
- **Mobile First Responsive Layout**: Implemented using pure CSS grid, flexbox, and container query logic to look stunning on giant 4K monitors as well as smartphones.

---

## 🛠️ Technology Stack

- **Core Structure**: HTML5 semantic markup (`<header>`, `<main>`, `<section>`).
- **Styling**: Vanilla CSS3 Custom Properties (CSS variables), CSS Grid/Flexbox, custom glassmorphism, keyframe-based particle starfields, and sphere rotation effects.
- **Interactivity**: Vanilla ES6+ JavaScript, handling local application state and dynamic rendering.
- **Assets**: Custom inline SVG generation for high-performance mini-avatars and a generated 4K cosmic space background.
- **Fonts**: Space Grotesk (for UI, metrics, and headers) and Plus Jakarta Sans (for descriptive elements).

---

## 🚀 Getting Started

Since Orbita is built with pure, vanilla web technologies, there are no build steps, installations, or bundlers required. 

### 1. Run Locally
Simply open the `index.html` file in any modern web browser. 

For development, you can use local servers like **Live Server** (VS Code) or run a simple Python HTTP server:

```bash
# Python 3
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

---

## 📂 Project Structure

```
planet/
├── index.html            # Main markup and layout architecture
├── styles.css            # Custom variables, glassmorphic styles, keyframes, and responsiveness
├── app.js                # Core JS telemetry logic, planetary dataset, sorting and filtering
├── assets/               
│   └── bg.png            # Generated high-quality space background
└── README.md             # Project documentation (this file)
```
