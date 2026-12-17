const tipButton = document.getElementById("tip-button");
const buyingTip = document.getElementById("buying-tip");

if (tipButton) {
  tipButton.addEventListener("click", function () {
    buyingTip.hidden = !buyingTip.hidden;

    if (buyingTip.hidden) {
      tipButton.textContent = "Show a buying tip";
      tipButton.setAttribute("aria-expanded", "false");
    } else {
      tipButton.textContent = "Hide the buying tip";
      tipButton.setAttribute("aria-expanded", "true");
    }
  });
}
