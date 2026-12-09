"use strict";

function initializePortfolio() {
    const currentYear = new Date().getFullYear();
    const myName = "Tony Mathurin";
    const greeting = `Hi ${myName}!`;
    const footerText = document.getElementById("footer-text");

    if (footerText) {
        footerText.textContent = `${greeting} © ${currentYear}`;
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            if (!targetId) return;

            const target = document.querySelector(targetId);
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            try {
                history.replaceState(null, "", targetId);
            } catch {
                window.location.hash = targetId;
            }
        });
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePortfolio);
} else {
    initializePortfolio();
}
