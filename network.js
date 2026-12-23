const alertList = document.querySelector("#alert-list");
const alertStatus = document.querySelector("#alert-status");
const ruleList = document.querySelector("#rule-list");
const rulesStatus = document.querySelector("#rules-status");
const refreshAlertsButton = document.querySelector("#refresh-alerts");
const refreshRulesButton = document.querySelector("#refresh-rules");
const refreshHostButton = document.querySelector("#refresh-host");
const logPath = document.querySelector("#log-path");
const rulesDir = document.querySelector("#rules-dir");
const hostStatus = document.querySelector("#host-status");
const hostIps = document.querySelector("#host-ips");
const gateway = document.querySelector("#gateway");
const neighborStatus = document.querySelector("#neighbor-status");
const neighborList = document.querySelector("#neighbor-list");
const refreshNeighborsButton = document.querySelector("#refresh-neighbors");

function renderList(target, items, emptyText) {
  target.innerHTML = "";
  if (!items.length) {
    const item = document.createElement("li");
    item.textContent = emptyText;
    target.appendChild(item);
    return;
  }
  items.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    target.appendChild(item);
  });
}

async function loadConfig() {
  try {
    const response = await fetch("/api/config");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    logPath.textContent = data.logPath || "-";
    rulesDir.textContent = data.rulesDir || "-";
  } catch (error) {
    logPath.textContent = "-";
    rulesDir.textContent = "-";
  }
}

async function loadAlerts() {
  alertStatus.textContent = "Loading alerts...";
  try {
    const response = await fetch("/api/alerts");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    renderList(alertList, data.alerts || [], "No alerts yet.");
    alertStatus.textContent = data.message || "Alerts loaded.";
  } catch (error) {
    alertStatus.textContent = `Alerts error: ${error.message}`;
    renderList(alertList, [], "Unable to load alerts.");
  }
}

async function loadRules() {
  rulesStatus.textContent = "Loading rules...";
  try {
    const response = await fetch("/api/rules");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    renderList(ruleList, data.rules || [], "No rules found.");
    rulesStatus.textContent = data.message || "Rules loaded.";
  } catch (error) {
    rulesStatus.textContent = `Rules error: ${error.message}`;
    renderList(ruleList, [], "Unable to load rules.");
  }
}

async function loadHost() {
  hostStatus.textContent = "Loading server IPs...";
  try {
    const response = await fetch("/api/host");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    const items = (data.ips || []).map((ip, index) => {
      const label = `Device ${index + 1}`;
      return `${label} - http://${ip}:${data.port || 8000}`;
    });
    renderList(hostIps, items, "No IPs detected.");
    gateway.textContent = data.gateway || "-";
    hostStatus.textContent = "Use these URLs from Windows.";
  } catch (error) {
    hostStatus.textContent = `Host error: ${error.message}`;
    renderList(hostIps, [], "Unable to load IPs.");
    gateway.textContent = "-";
  }
}

refreshAlertsButton.addEventListener("click", loadAlerts);
refreshRulesButton.addEventListener("click", loadRules);
refreshHostButton.addEventListener("click", loadHost);

loadConfig();
loadAlerts();
loadRules();
loadHost();

async function loadNeighbors() {
  neighborStatus.textContent = "Loading devices...";
  try {
    const response = await fetch("/api/neighbors");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    const items = (data.devices || []).map((device) => {
      return `${device.vendor} - ${device.ip} (${device.mac})`;
    });
    renderList(neighborList, items, "No devices found.");
    neighborStatus.textContent = "Devices from ARP table.";
  } catch (error) {
    neighborStatus.textContent = `Device error: ${error.message}`;
    renderList(neighborList, [], "Unable to load devices.");
  }
}

refreshNeighborsButton.addEventListener("click", loadNeighbors);
loadNeighbors();
