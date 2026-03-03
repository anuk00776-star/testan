// script.js

// Function to display current date and time
function displayCurrentDateTime() {
    const now = new Date();
    const options = { year: 'numeric', month: '2-digit', day: '2-digit',
                     hour: '2-digit', minute: '2-digit', second: '2-digit',
                     timeZone: 'UTC',
                     hour12: false };
    const dateTimeString = now.toLocaleString('sv-SE', options);
    document.getElementById('datetime').innerText = `Current Date and Time (UTC): ${dateTimeString}`;
}

// Call the function to display the date and time on page load
window.onload = displayCurrentDateTime;