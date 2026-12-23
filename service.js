const statusLabel = document.querySelector("#service-status");
const statusMessage = document.querySelector("#service-message");
const refreshButton = document.querySelector("#refresh-status");
const startButton = document.querySelector("#start-service");
const stopButton = document.querySelector("#stop-service");
const restartButton = document.querySelector("#restart-service");

function setStatus(text) {
  const normalized = (text || "unknown").toLowerCase();
  statusLabel.textContent = normalized;
  statusLabel.classList.remove("good", "bad", "unknown");
  if (normalized === "active") {
    statusLabel.classList.add("good");
    return;
  }
  if (normalized === "inactive" || normalized === "failed") {
    statusLabel.classList.add("bad");
    return;
  }
  statusLabel.classList.add("unknown");
}

async function loadStatus() {
  statusMessage.textContent = "Loading status...";
  try {
    const response = await fetch("/api/service/status");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    setStatus(data.status || "unknown");
    statusMessage.textContent = data.message || "Status loaded.";
  } catch (error) {
    setStatus("unknown");
    statusMessage.textContent = `Status error: ${error.message}`;
  }
}

async function sendAction(action) {
  statusMessage.textContent = "Sending command...";
  try {
    const response = await fetch(`/api/service/${action}`, {
      method: "POST",
    });
    const data = await response.json();
    statusMessage.textContent = data.message || "Command sent.";
  } catch (error) {
    statusMessage.textContent = `Command error: ${error.message}`;
  }
  loadStatus();
}

refreshButton.addEventListener("click", loadStatus);
startButton.addEventListener("click", () => sendAction("start"));
stopButton.addEventListener("click", () => sendAction("stop"));
restartButton.addEventListener("click", () => sendAction("restart"));

loadStatus();
