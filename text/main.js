document.addEventListener("DOMContentLoaded", () => {
  // Select all buttons inside the cards
  const buttons = document.querySelectorAll(".card-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      // Find the parent card element to get context
      const card = event.target.closest(".card");
      const cardTitle = card.querySelector("h3").textContent;
      const cardId = card.getAttribute("data-card");

      // Simple interactive action
      alert(`You clicked "Learn More" on Card ${cardId}: ${cardTitle}!`);
    });
  });
});
