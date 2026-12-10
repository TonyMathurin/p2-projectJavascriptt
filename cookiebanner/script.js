function acceptCookies() {
  const banner = document.getElementById("cookie-banner");
  banner.style.display = "none";
}

function refuseCookies() {
  const textElement = document.getElementById("cookie-text");
  const refuseButton = document.getElementById("refuse-button");
  const refuseAgainButton = document.getElementById("refuse-again-button");

  textElement.textContent = "Weet je het zeker? Het zijn echt maar onschuldige koekjes.";
  refuseButton.style.display = "none";
  refuseAgainButton.style.display = "inline-block";
}

function refuseAgain() {
  const textElement = document.getElementById("cookie-text");
  const refuseAgainButton = document.getElementById("refuse-again-button");
  const acceptButton = document.getElementById("accept-button");

  textElement.textContent = "Prima hoor, dan doe ik zelf het licht wel uit.";
  refuseAgainButton.style.display = "none";
  acceptButton.textContent = "Sluiten";
}
async function copyEmail() {
  const email = "jouw.naam@voorbeeld.nl";
  const button = document.getElementById("copy-email-button");

  try {
    await navigator.clipboard.writeText(email);
    button.textContent = "Gekopieerd!";
  } catch (error) {
    button.textContent = "Kopiëren mislukt";
  }
}