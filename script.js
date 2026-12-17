
const cardDays = document.getElementById("card-days");

if (cardDays !== null) {
  const birthYear = 2009;
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  const daysAlive = age * 365;
  const gamingHours = age * 120;
  const musicHours = age * 250;
  const pizzasEaten = age * 24;


  const cardsConfig = [
    {
      card: document.getElementById("card-days"),
      answer: document.getElementById("answer-days"),
      value: `${daysAlive.toLocaleString("nl-NL")} dagen`,
      isOpen: false,
    },
    {
      card: document.getElementById("card-gaming"),
      answer: document.getElementById("answer-gaming"),
      value: `± ${gamingHours.toLocaleString("nl-NL")} uur`,
      isOpen: false,
    },
    {
      card: document.getElementById("card-music"),
      answer: document.getElementById("answer-music"),
      value: `± ${musicHours.toLocaleString("nl-NL")} uur`,
      isOpen: false,
    },
    {
      card: document.getElementById("card-pizzas"),
      answer: document.getElementById("answer-pizzas"),
      value: `± ${pizzasEaten.toLocaleString("nl-NL")} pizza's`,
      isOpen: false,
    },
  ];

  const endMessage = document.getElementById("wrapped-end-message");
  let openCardsCount = 0;

  function revealAnswer(item) {
    if (!item.answer) {
      return;
    }

    item.answer.innerHTML = item.value;
    item.answer.style.display = "block";

    if (!item.isOpen) {
      item.isOpen = true;
      openCardsCount += 1;
    }

    if (openCardsCount === cardsConfig.length && endMessage) {
      endMessage.style.display = "block";
    }
  }

  // Scale the card slightly up on hover
  function handleMouseOver(card) {
    card.style.transform = "scale(1.05)";
  }

  // Reset card scale when the cursor leaves
  function handleMouseOut(card) {
    card.style.transform = "scale(1)";
  }

  cardsConfig.forEach((item) => {
    if (!item.card) {
      return;
    }

    item.card.addEventListener("click", () => revealAnswer(item));
    item.card.addEventListener("mouseover", () => handleMouseOver(item.card));
    item.card.addEventListener("mouseout", () => handleMouseOut(item.card));
  });
}

const logo = document.getElementById("logo");
let logoClicks = 0;

function activatePartyMode() {
  logoClicks += 1;
  if (logoClicks >= 5) {
    document.body.classList.toggle("party-mode");
  }
}

if (logo !== null) {
  logo.addEventListener("click", activatePartyMode);
}