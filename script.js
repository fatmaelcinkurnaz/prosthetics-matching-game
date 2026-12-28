const cards = document.querySelectorAll(".prosthetic-card");
const dropZone = document.getElementById("drop-zone");
const attachedImage = document.getElementById("attached-prosthetic");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const restartButton = document.getElementById("restart-button");

const CORRECT_PROSTHETIC = "prosthetic-3";
let completed = false;

cards.forEach((card) => {
  card.addEventListener("dragstart", (event) => {
    if (completed) {
      event.preventDefault();
      return;
    }

    event.dataTransfer.setData("text/plain", card.id);
    event.dataTransfer.effectAllowed = "move";
    card.classList.add("dragging");
  });

  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
  });

  // Keyboard alternative: focus a card and press Enter to try it.
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !completed) {
      checkAnswer(card.id);
    }
  });
});

dropZone.addEventListener("dragover", (event) => {
  if (completed) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("drag-over");

  const selectedId = event.dataTransfer.getData("text/plain");
  if (selectedId) checkAnswer(selectedId);
});

function checkAnswer(selectedId) {
  if (completed) return;

  const selectedCard = document.getElementById(selectedId);
  if (!selectedCard) return;

  if (selectedId === CORRECT_PROSTHETIC) {
    completed = true;
    attachedImage.hidden = false;
    dropZone.hidden = true;
    selectedCard.classList.add("used");

    feedback.textContent = "Correct! You found the right prosthetic and completed the picture.";
    feedback.className = "success";
    scoreDisplay.textContent = "1 / 1";

    cards.forEach((card) => {
      if (card.id !== CORRECT_PROSTHETIC) {
        card.setAttribute("draggable", "false");
      }
    });
  } else {
    feedback.textContent = "Not quite. Try another prosthetic option.";
    feedback.className = "error";
    dropZone.classList.add("wrong");
    window.setTimeout(() => dropZone.classList.remove("wrong"), 650);
  }
}

restartButton.addEventListener("click", () => {
  completed = false;
  attachedImage.hidden = true;
  dropZone.hidden = false;
  dropZone.classList.remove("wrong", "drag-over");
  feedback.textContent = "Ready? Drag one of the three options onto the highlighted area.";
  feedback.className = "";
  scoreDisplay.textContent = "0 / 1";

  cards.forEach((card) => {
    card.classList.remove("used", "dragging");
    card.setAttribute("draggable", "true");
  });
});
