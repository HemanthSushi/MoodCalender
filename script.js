// State variables
let currentMood = null;
const currentYear = new Date().getFullYear(); // Automatically uses the current year

// Load saved mood data from LocalStorage, or initialize an empty object
const savedMoods = JSON.parse(localStorage.getItem('moodCalendarData')) || {};

// DOM Elements
const moodButtons = document.querySelectorAll('.mood-btn');
const calendarContainer = document.getElementById('calendar');

// Array of month names
const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// 1. Setup Mood Selection Logic
moodButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove 'selected' class from all buttons
        moodButtons.forEach(btn => btn.classList.remove('selected'));
        
        // Add 'selected' class to the clicked button
        button.classList.add('selected');
        
        // Update current mood state
        currentMood = button.getAttribute('data-mood');
    });
});

// 2. Generate Calendar
function generateCalendar() {
    months.forEach((month, index) => {
        // Create month container
        const monthDiv = document.createElement('div');
        monthDiv.classList.add('month');
        
        // Add month title
        const monthTitle = document.createElement('h3');
        monthTitle.innerText = month;
        monthDiv.appendChild(monthTitle);
        
        // Create grid for days
        const daysGrid = document.createElement('div');
        daysGrid.classList.add('days-grid');
        
        // Get the number of days in the current month
        // (index + 1 gets the next month, 0 gets the last day of the current month)
        const daysInMonth = new Date(currentYear, index + 1, 0).getDate();
        
        // Generate a button for each day
        for (let day = 1; day <= daysInMonth; day++) {
            const dayBtn = document.createElement('button');
            dayBtn.classList.add('day');
            dayBtn.innerText = day;
            
            // Create a unique date string key (e.g., "2026-0-15" for Jan 15)
            const dateKey = `${currentYear}-${index}-${day}`;
            
            // If this date has a saved mood, apply it immediately
            if (savedMoods[dateKey]) {
                dayBtn.classList.add(`mood-${savedMoods[dateKey]}`);
            }
            
            // Add click listener to assign the active mood
            dayBtn.addEventListener('click', () => {
                if (!currentMood) {
                    alert("Please select a mood first!");
                    return;
                }
                
                // Clear any existing mood classes from this button
                dayBtn.className = 'day';
                
                // Add the new mood class
                dayBtn.classList.add(`mood-${currentMood}`);
                
                // Save to state and LocalStorage
                savedMoods[dateKey] = currentMood;
                localStorage.setItem('moodCalendarData', JSON.stringify(savedMoods));
            });
            
            daysGrid.appendChild(dayBtn);
        }
        
        monthDiv.appendChild(daysGrid);
        calendarContainer.appendChild(monthDiv);
    });
}

// Initialize the app
generateCalendar();