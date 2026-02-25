function updateTime() {
    const now = new Date();
    
    // Formatting Date
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    document.getElementById('date').textContent = now.toLocaleDateString(undefined, dateOptions);
    
    // Formatting Time
    const timeOptions = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
    };
    document.getElementById('time').textContent = now.toLocaleTimeString(undefined, timeOptions);
}

// Initial call
updateTime();

// Update every second
setInterval(updateTime, 1000);

// Add a nice hover effect to the name
const nameElement = document.getElementById('name');
nameElement.addEventListener('mouseover', () => {
    nameElement.style.transform = 'scale(1.05)';
    nameElement.style.transition = 'transform 0.3s ease-out';
});

nameElement.addEventListener('mouseout', () => {
    nameElement.style.transform = 'scale(1)';
});
