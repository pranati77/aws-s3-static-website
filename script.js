const themeBtn = document.getElementById("themeBtn");
const heroCard = document.getElementById("overview");
const noteForm = document.getElementById("noteForm");
const stepInput = document.getElementById("stepInput");
const logList = document.getElementById("logList");
const statusMsg = document.getElementById("statusMsg");

// Toggle visual state on the hero card
themeBtn.addEventListener("click", () => {
  heroCard.classList.toggle("accent-mode");
});

// Validate and append a verification item to the list
noteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const trimmedText = stepInput.value.trim();

  if (!trimmedText) {
    statusMsg.textContent = "Please enter a non-empty note.";
    return;
  }

  const li = document.createElement("li");
  li.textContent = trimmedText;
  logList.appendChild(li);

  stepInput.value = "";
  statusMsg.textContent = "Log entry added.";
});
