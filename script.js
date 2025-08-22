document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
      alert("Thanks for your interest! Contact us to complete your order.");
    });
  });
});
