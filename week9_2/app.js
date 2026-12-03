const actionButton = document.querySelector("#action-button");
const statusMessage = document.querySelector("#status");

actionButton.addEventListener("click", () => {
  statusMessage.textContent = "The deferred app script is working.";
});
