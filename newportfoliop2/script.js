"use strict";

function initializePortfolio() {
    const currentYear = new Date().getFullYear();
    const myName = "Tony Mathurin";
    const greeting = `Hi ${myName}!`;
    const footerText = document.getElementById("footer-text");

    if (footerText) {
        footerText.textContent = `${greeting} © ${currentYear}`;
    }

    const dateTime = document.getElementById("site-date");
    if (dateTime) {
        const formatDateTime = new Intl.DateTimeFormat(undefined, {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

        const updateDateTime = () => {
            const now = new Date();
            dateTime.dateTime = now.toISOString();
            dateTime.textContent = formatDateTime.format(now);
        };

        updateDateTime();
        window.setInterval(updateDateTime, 60_000);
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
