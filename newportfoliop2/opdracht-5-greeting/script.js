
// Get the current hour.
let hour = new Date().getHours();

let greeting = document.getElementById("greeting");
let schoolMessage = document.getElementById("school-message");

// Night
if (hour < 6) {
    greeting.innerHTML = "Goedenacht! 🌙";
    greeting.style.backgroundColor = "#20264d";
}

// Morning
else if (hour < 12) {
    greeting.innerHTML = "Goedemorgen! 🌅";
    greeting.style.backgroundColor = "#e69b45";
}

// Afternoon
else if (hour < 18) {
    greeting.innerHTML = "Goedemiddag! ☀️";
    greeting.style.backgroundColor = "#2589bd";
}

// Evening
else {
    greeting.innerHTML = "Goedenavond! 🌆";
    greeting.style.backgroundColor = "#67458c";
}

// Check if it is a weekday between 9 and 15.
let day = new Date().getDay();

if (day >= 1 && day <= 5 && hour >= 9 && hour < 15) {
    schoolMessage.innerHTML =
        "Hé, zou jij nu niet in de les zitten? 📚";
}
