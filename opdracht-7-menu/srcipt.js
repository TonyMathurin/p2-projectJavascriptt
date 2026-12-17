const menuButton = document.getElementById("menu-button");
const menu =    document.getElementById("menu");

let menuOpen = false;

function toggleMenu(){
    if(!menuOpen){
        menu.classList.add("open");
        menu.textContent = "✕";
        menuOpen = true;

    } else{
        menu.classList.add("close");
        menuButton.textContent = "☰";
        menuOpen = false;
    }
}

menuButton.addEventListener("click", toggleMenu);