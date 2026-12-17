

let isDark = false;
let clickCount = 0;

// Get the HTML elements.
let title = document.getElementById("main-title");
let button = document.getElementById("theme-button");
let message = document.getElementById("theme-message");
let counter = document.getElementById("click-counter");


function lightMode() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";

    title.innerHTML = "Goedemorgen! Welkom op mijn portfolio.";
}


function darkMode() {
    document.body.style.backgroundColor = "#181818";
    document.body.style.color = "white";

    title.innerHTML = "Welkom in gamer mode.";
}


function toggleTheme() {

    clickCount = clickCount + 1;

   
    counter.innerHTML = "Clicks: " + clickCount;

    if (isDark === false) {
        darkMode();
        isDark = true;
        button.innerHTML = "Light";
    } else {
        lightMode();
        isDark = false;
        button.innerHTML = "Dark";
    }

    
    if (clickCount >= 20) {
        message.innerHTML = "Oke, je zit vast als NPC. Disco mode geactiveerd! 🎉";

        
        document.body.style.backgroundColor = "#ff00ff";
        document.body.style.color = "#00ffff";
        title.style.color = "#ffff00";
        button.style.backgroundColor = "#00ff00";
        button.style.color = "black";

    }

   
    else if (clickCount >= 10) {
        message.innerHTML = "Bro, kies gewoon. 😂";
    }

    else {
        message.innerHTML = "";
    }
}
