# Day 2 Project: 2026 Mood Calendar

Hey there! This is my Day 2 project for learning web development[cite: 5]. I built an interactive year-long mood calendar that lets you track and color-code your daily mood for all of 2026[cite: 5].

I wanted to keep this project clean, functional, and visually appealing without using any complex external libraries[cite: 5]. Everything is built using raw HTML, CSS, and Vanilla JavaScript—plus a few FontAwesome icons for the mood selectors[cite: 2, 5]! It's a great project for understanding calendar grid layouts, DOM manipulation, and dynamic state persistence[cite: 3, 5].

## Cool Stuff It Does

* **Interactive Mood Tracker**: Choose from 5 distinct mood levels (Very Happy, Happy, Neutral, Sad, and Angry/Stressed) represented by color-coded icons[cite: 2, 5].
* **Full 2026 Calendar Grid**: Automatically generates all 12 months with the exact starting day offsets and correct number of days for 2026[cite: 3, 5].
* **Persistent Local Storage**: Saves your mood history in your browser’s `localStorage` so your progress stays intact even when you refresh or leave the page[cite: 3, 5].
* **Toggle & Overwrite Days**: Easily color in days with your chosen mood, or click a date circle again with the same active mood to clear it back to default[cite: 3, 5].
* **Responsive Grid Design**: Smoothly transitions from a full 3-column desktop layout down to single-column viewing on mobile devices[cite: 4, 5].

## Files In This Project

* **index.html** - The semantic HTML structure containing the header, mood selection controls, and main calendar container[cite: 2, 5].
* **style.css** - Custom CSS utilizing Grid and Flexbox for clean calendar positioning, round day-circle styling, and responsive media queries[cite: 4, 5].
* **script.js** - Plain JavaScript that builds the calendar dynamically, calculates dates, handles click events, and reads/writes to `localStorage`[cite: 3, 5].

## Technologies Used

* **HTML5** (for semantic markup and page structure)[cite: 2, 5]
* **CSS3** (for CSS Grid layout, flex alignment, and custom button styling)[cite: 4, 5]
* **JavaScript ES6** (for date calculations, DOM generation, and `localStorage` persistence)[cite: 3, 5]
* **FontAwesome 6** (for the mood emoji icons)[cite: 2, 5]
