# 2026 Mood Calendar

A light, interactive, and responsive web application that lets you track your daily mood throughout the year 2026 by coloring in date circles.

---

## ✨ Features

* **Interactive Mood Tracker**: Select from 5 distinct mood levels—Very Happy, Happy, Neutral, Sad, and Angry/Stressed.
* **Full Year 2026 Layout**: Renders all 12 months with accurate calendar day offsets for 2026.
* **Persistent Storage**: Uses browser `localStorage` to automatically save your mood entries so your progress remains saved upon refreshing or returning to the page.
* **Toggle Moods**: Click a date circle with a selected mood color to apply it; click again with the same active color to reset the day back to default.
* **Responsive Grid Layout**: Automatically scales from 3 columns down to 2 columns or a single column for mobile devices.

---

## 🎨 Mood Color Palette

| Mood | Icon | Color Code |
| :--- | :---: | :--- |
| **Very Happy** | `fa-laugh-beam` | `#2ec4b6` |
| **Happy** | `fa-smile` | `#70e000` |
| **Neutral** | `fa-meh` | `#ffea00` |
| **Sad** | `fa-frown` | `#ff9100` |
| **Angry / Stressed** | `fa-angry` | `#ff0054` |

---

## 📁 File Structure

```text
2026-mood-calendar/
│
├── index.html     # HTML structure and FontAwesome icon setup
├── style.css      # Custom styling, grid layout, and responsive media queries
└── script.js       # Dynamic calendar generation, click handlers, and LocalStorage logic
