"use strict";

function initializePortfolio() {
    const currentYear = new Date().getFullYear();
    const myName = "Tony Mathurin";
    const greeting = `Hi ${myName}!`;
    const footerText = document.getElementById("footer-text");
    const now = new Date();
    const greetingMessage = document.getElementById("greeting-message");
    const schoolMessage = document.getElementById("school-message");

    if (footerText) {
        footerText.textContent = `${greeting} © ${currentYear}`;
    }

    if (greetingMessage) {
        const hour = now.getHours();
        const greetingByTime = hour < 6
            ? "Goedenacht!"
            : hour < 12
                ? "Goedemorgen!"
                : hour < 18
                    ? "Goedemiddag!"
                    : "Goedenavond!";
        greetingMessage.textContent = `${greetingByTime} Welkom op mijn portfolio.`;

        const weekday = now.getDay();
        if (schoolMessage && weekday >= 1 && weekday <= 5 && hour >= 9 && hour < 15) {
            schoolMessage.textContent = "Hé, zou jij nu niet in de les zitten? 📚";
        }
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

    const navigationToggle = document.getElementById("navigation-toggle");
    const navigationLinks = document.getElementById("navigation-links");

    if (navigationToggle && navigationLinks) {
        const closeNavigation = () => {
            navigationLinks.classList.remove("is-open");
            navigationToggle.setAttribute("aria-expanded", "false");
            navigationToggle.setAttribute("aria-label", "Menu openen");
        };

        navigationToggle.addEventListener("click", () => {
            const isExpanded = navigationToggle.getAttribute("aria-expanded") === "true";
            navigationLinks.classList.toggle("is-open", !isExpanded);
            navigationToggle.setAttribute("aria-expanded", String(!isExpanded));
            navigationToggle.setAttribute("aria-label", isExpanded ? "Menu openen" : "Menu sluiten");
        });

        navigationLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeNavigation);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeNavigation();
        });
    }

    const wrappedCards = Array.from(document.querySelectorAll(".wrapped-card"));
    const wrappedEndMessage = document.getElementById("wrapped-end-message");

    wrappedCards.forEach((card) => {
        card.addEventListener("click", () => {
            if (card.classList.contains("is-revealed")) return;

            const question = card.querySelector(".wrapped-card__question");
            const hint = card.querySelector(".wrapped-card__hint");
            const answer = card.querySelector(".wrapped-card__answer");
            if (!question || !hint || !answer) return;

            card.classList.add("is-revealed");
            card.setAttribute("aria-pressed", "true");
            question.hidden = true;
            hint.hidden = true;
            answer.hidden = false;

            if (wrappedEndMessage && wrappedCards.every((wrappedCard) => wrappedCard.classList.contains("is-revealed"))) {
                wrappedEndMessage.hidden = false;
            }
        });
    });

    const themeToggle = document.getElementById("theme-toggle");
    const clickCounter = document.getElementById("click-counter");
    const themeMessage = document.getElementById("theme-message");
    let themeClicks = 0;
    let isDark = false;

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            themeClicks += 1;
            isDark = !isDark;
            document.body.classList.toggle("theme-dark", isDark);
            document.body.classList.toggle("theme-disco", themeClicks >= 20);
            themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
            themeToggle.setAttribute("aria-pressed", String(isDark));

            if (clickCounter) clickCounter.textContent = `Theme clicks: ${themeClicks}`;
            if (themeMessage) {
                themeMessage.textContent = themeClicks >= 20
                    ? "Oke, je zit vast als NPC. Disco mode geactiveerd! 🎉"
                    : themeClicks >= 10
                        ? "Bro, kies gewoon. 😂"
                        : "";
            }
        });
    }

    const cookieBanner = document.getElementById("cookie-banner");
    const acceptButton = document.getElementById("accept-button");
    const refuseButton = document.getElementById("refuse-button");
    const refuseAgainButton = document.getElementById("refuse-again-button");
    const cookieText = document.getElementById("cookie-text");
    const cookieChoiceKey = "portfolio-cookie-choice";
    let refusedCookies = false;

    if (cookieBanner && acceptButton && refuseButton && refuseAgainButton && cookieText) {
        try {
            cookieBanner.hidden = sessionStorage.getItem(cookieChoiceKey) !== null;
        } catch (error) {
            console.error("Could not read the cookie preference.", error);
        }

        const closeCookieBanner = (choice) => {
            try {
                sessionStorage.setItem(cookieChoiceKey, choice);
            } catch (error) {
                console.error("Could not save the cookie preference.", error);
            }
            cookieBanner.hidden = true;
        };

        acceptButton.addEventListener("click", () => {
            closeCookieBanner(refusedCookies ? "refused" : "accepted");
        });

        refuseButton.addEventListener("click", () => {
            cookieText.textContent = "Weet je het zeker? Het zijn echt maar onschuldige koekjes.";
            refuseButton.hidden = true;
            refuseAgainButton.hidden = false;
        });

        refuseAgainButton.addEventListener("click", () => {
            cookieText.textContent = "Prima hoor, dan doe ik zelf het licht wel uit.";
            refuseAgainButton.hidden = true;
            acceptButton.textContent = "Sluiten";
            refusedCookies = true;
        });
    }

    const copyEmailButton = document.getElementById("copy-email-button");
    const copyEmailStatus = document.getElementById("copy-email-status");
    const emailLink = document.querySelector('.contact-card[href^="mailto:"]');

    if (copyEmailButton && copyEmailStatus && emailLink) {
        copyEmailButton.addEventListener("click", async () => {
            const email = emailLink.getAttribute("href").slice("mailto:".length);

            try {
                if (!navigator.clipboard || !navigator.clipboard.writeText) {
                    throw new Error("Clipboard access is unavailable in this browser.");
                }
                await navigator.clipboard.writeText(email);
                copyEmailStatus.textContent = "E-mail gekopieerd!";
            } catch (error) {
                console.error("Could not copy the email address.", error);
                copyEmailStatus.textContent = `Kopiëren niet gelukt. E-mail: ${email}`;
            }
        });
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
