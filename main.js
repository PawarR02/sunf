const revealButton = document.getElementById("revealButton");
const message = document.getElementById("message");

revealButton.addEventListener("click", () => {
  message.classList.add("show");
  document.body.classList.add("revealed");

  // Gently move the message into view on smaller screens.
  setTimeout(() => {
    message.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 250);
});