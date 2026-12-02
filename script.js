const acceptButton = document.getElementById("acceptButton");
const response = document.getElementById("response");

acceptButton.addEventListener("click", () => {
  response.hidden = false;
  acceptButton.textContent = "Accepted with love ♥";
  acceptButton.disabled = true;
  acceptButton.setAttribute("aria-describedby", "response");
  response.scrollIntoView({ behavior: "smooth", block: "center" });
});
