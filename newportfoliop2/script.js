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