document.addEventListener('DOMContentLoaded', () => {
  const currentYear = 2026;
  let selectedColor = '#2ec4b6';

  const calendarGrid = document.getElementById('calendarGrid');
  const moodButtons = document.querySelectorAll('.mood-btn');

  const savedMoods = JSON.parse(localStorage.getItem('moodCalendarData')) || {};

  // Handle Mood Selection
  moodButtons.forEach(button => {
    button.addEventListener('click', () => {
      moodButtons.forEach(btn => btn.classList.remove('selected'));
      button.classList.add('selected');
      selectedColor = button.getAttribute('data-color');
    });
  });

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Generate 12 Months
  monthNames.forEach((month, monthIndex) => {
    const monthCard = document.createElement('div');
    monthCard.className = 'month-card';

    // Month Title
    const monthTitle = document.createElement('h2');
    monthTitle.className = 'month-name';
    monthTitle.textContent = month;
    monthCard.appendChild(monthTitle);

    // Day Headers (Sun Mon Tue...)
    const daysHeader = document.createElement('div');
    daysHeader.className = 'days-header';
    daysOfWeek.forEach(day => {
      const daySpan = document.createElement('span');
      daySpan.textContent = day;
      daysHeader.appendChild(daySpan);
    });
    monthCard.appendChild(daysHeader);

    // Days Grid
    const daysGrid = document.createElement('div');
    daysGrid.className = 'days-grid';

    // Calculate first day and total days in month
    const firstDay = new Date(currentYear, monthIndex, 1).getDay();
    const totalDays = new Date(currentYear, monthIndex + 1, 0).getDate();

    // Add empty slots before start of month
    for (let i = 0; i < firstDay; i++) {
      const emptySlot = document.createElement('div');
      emptySlot.className = 'day-circle empty';
      daysGrid.appendChild(emptySlot);
    }

    // Add actual days
    for (let dayNum = 1; dayNum <= totalDays; dayNum++) {
      const dayCircle = document.createElement('div');
      dayCircle.className = 'day-circle';
      dayCircle.textContent = dayNum;

      const dateKey = `${currentYear}-${monthIndex + 1}-${dayNum}`;

      // Set saved color if present
      if (savedMoods[dateKey]) {
        dayCircle.style.backgroundColor = savedMoods[dateKey];
      }

      // Handle Day Click
      dayCircle.addEventListener('click', () => {
        // Toggle color off if clicked with same color, otherwise set new color
        if (dayCircle.style.backgroundColor === hexToRgb(selectedColor)) {
          dayCircle.style.backgroundColor = '#8e8e8e';
          delete savedMoods[dateKey];
        } else {
          dayCircle.style.backgroundColor = selectedColor;
          savedMoods[dateKey] = selectedColor;
        }

        // Save state to localStorage
        localStorage.setItem('moodCalendarData', JSON.stringify(savedMoods));
      });

      daysGrid.appendChild(dayCircle);
    }

    monthCard.appendChild(daysGrid);
    calendarGrid.appendChild(monthCard);
  });

  function hexToRgb(hex) {
    const bigint = parseInt(hex.replace('#', ''), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgb(${r}, ${g}, ${b})`;
  }
});