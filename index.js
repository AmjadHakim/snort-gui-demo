const hostStatus = document.querySelector("#host-status");
const hostIps = document.querySelector("#host-ips");
const refreshHostButton = document.querySelector("#refresh-host");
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

refreshHostButton.addEventListener("click", loadHost);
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
