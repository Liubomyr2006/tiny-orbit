# 🪐 Tiny Orbit — Field Guide to Our Solar System & Night Sky

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES6">
  <img src="https://img.shields.io/badge/HTML5-Semantic%20%26%20Accessible-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Modern%20Custom%20Props-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/Dependencies-Zero%20(Pure%20Vanilla)-lightgrey?style=for-the-badge" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Localization-Ukrainian%20%7C%20English-success?style=for-the-badge" alt="Localization">
</p>

---

## 📌 Project Overview

**Tiny Orbit** is an atmospheric, interactive web guide to our Solar System and zodiac constellations. The project combines a dark cosmic aesthetic with elegant typography, smooth orbital animations, and real-time interactive star maps.

Built from scratch without heavy frameworks or third-party libraries, Tiny Orbit uses **Vanilla JS (ES6 Modules)**, **HTML5**, and **CSS3**. Its modular architecture ensures fast load times, high performance, and clean, readable code.

---

## 🔥 Key Features

### 🛸 1. Interactive Solar System
* **Dynamic Planet Orbits:** Custom CSS keyframe orbital periods simulating relative planetary revolution around the Sun.
* **Enlarged Hitboxes:** Transparent `::before` pseudo-elements (28px) extend click targets for moving celestial bodies, preventing missed clicks.
* **Smart Hover Pause:** Hovering over any planet automatically freezes its orbit for precise and comfortable selection.
* **Astronomical Fact Cards:** Displays detailed planetary data including category, orbital period, distance from the Sun, moon counts, custom planet coloring, and astrological symbols.
* **Global Motion Controller:** Instant toggle button (`Ⅱ / ▶`) to pause or resume all orbital motion system-wide.

### ♈ 2. Zodiac & Constellation Explorer
* **12 Zodiac Signs:** Complete coverage of tropical zodiac signs with their associated date ranges.
* **Real-time Vector Rendering:** Constellations are rendered dynamically using SVG based on precise star coordinates and line connections (`starPatterns`).
* **Astronomical Insights:** Describes key stars (e.g., Aldebaran, Regulus, Hamal, Shaula) and deep-sky objects (Pleiades, Beehive Cluster).
* **Educational Context:** Explains the scientific distinction between astrological signs and real astronomical constellation boundaries, including axial precession and Ophiuchus.

### 🌐 3. Full Real-Time Localization (UA / EN)
* On-the-fly language switching without page reloads.
* Synchronized accessibility attributes (`aria-label`, `aria-pressed`).
* Automatic localization of static interface elements, planet facts, lower navigation tabs, and zodiac cards.

### 🎨 4. UI/UX Design & Accessibility
* **Cosmic Visual Style:** Deep dark radial background layered with an ambient starfield.
* **Typography:** Elegant font pairings of `Playfair Display` (serif headers), `DM Sans` (body text), and `DM Mono` (labels and data indices).
* **Responsive Layout:** Fluid layout optimized for screens ranging from mobile displays (320px) to 4K monitors.
* **Reduced Motion Support:** Built-in `prefers-reduced-motion` CSS rules to respect accessibility settings.

---

## 🛠 Tech Stack

| Technology | Role / Usage |
| :--- | :--- |
| **HTML5** | Semantic markup and ARIA accessibility attributes (`aria-live`, `aria-pressed`, `aria-label`). |
| **CSS3** | Flexbox, CSS Grid, Custom Properties (`--planet-color`, `--accent`), keyframe animations, SVG styling. |
| **JavaScript (ES6+)** | Native ES Modules, DOM manipulation, event delegation, and dynamic template rendering. |
| **SVG** | Real-time vector rendering of constellation star sketches. |

---

## 📁 Project Architecture

```text
tiny-orbit/
├── index.html                  # Main application structure and base layout
├── styles.css                  # Global styles, layout grid, animations, and responsive breakpoints
└── js/
    ├── app.js                  # Main application entry point and module bootstrapper
    ├── modules/                # Core functional modules
    │   ├── animations.js       # Global orbit motion control (Pause/Play)
    │   ├── language.js         # Localization controller (UK/EN switching)
    │   ├── planetExplorer.js   # Planet selection logic, card updates, and tab syncing
    │   └── zodiacExplorer.js   # Zodiac selection and SVG constellation rendering
    ├── data/                   # Data structures and content
    │   ├── planetFacts.js      # Bilingual planetary descriptions and stats
    │   ├── planets.js          # Planet IDs, symbols, numbers, and hex colors
    │   ├── translations.js     # Static UI string localizations
    │   └── zodiacSigns.js      # Zodiac data, dates, facts, and star pattern coordinates
    └── utils/
        └── dom.js              # DOM selection utility helpers ($,$$)