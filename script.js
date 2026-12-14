const closedView = document.getElementById("closedView");
const openView = document.getElementById("openView");
const envelopeBtn = document.getElementById("envelopeBtn");
const toggleBtn = document.getElementById("toggleBtn");

let isOpen = false;

function updateView() {
  if (isOpen) {
    closedView.classList.add("hidden");
    openView.classList.remove("hidden");
    toggleBtn.textContent = "Cerrar la carta";
  } else {
    openView.classList.add("hidden");
    closedView.classList.remove("hidden");
    toggleBtn.textContent = "Abrir mi mensaje";
  }
}

envelopeBtn.addEventListener("click", () => {
  isOpen = true;
  updateView();
});

toggleBtn.addEventListener("click", () => {
  isOpen = !isOpen;
  updateView();
});