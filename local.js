const refreshButton = document.querySelector("#refresh-local");
const configStatus = document.querySelector("#config-status");
const configPath = document.querySelector("#config-path");
const homeNet = document.querySelector("#home-net");
const iface = document.querySelector("#interface-name");
const logPath = document.querySelector("#log-path");
const rulesDir = document.querySelector("#rules-dir");

async function loadConfig() {
  configStatus.textContent = "Loading config...";
  try {
    const response = await fetch("/api/config");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    configPath.textContent = data.configPath || "-";
    homeNet.textContent = data.homeNet || "-";
    iface.textContent = data.interface || "-";
    logPath.textContent = data.logPath || "-";
    rulesDir.textContent = data.rulesDir || "-";
    configStatus.textContent = data.homeNetMessage || "Config loaded.";
  } catch (error) {
    configStatus.textContent = `Config error: ${error.message}`;
  }
}

refreshButton.addEventListener("click", loadConfig);
loadConfig();
