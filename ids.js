const idsList = document.querySelector("#ids-list");
const idsStatus = document.querySelector("#ids-status");
const idsLog = document.querySelector("#ids-log");
const idsIp = document.querySelector("#ids-ip");
const idsHost = document.querySelector("#ids-host");
const idsTotal = document.querySelector("#ids-total");
const idsLast = document.querySelector("#ids-last");
const idsCount = document.querySelector("#ids-count");
const refreshButton = document.querySelector("#refresh-ids");

function renderSources(sources) {
  idsList.innerHTML = "";
  if (!sources.length) {
    const item = document.createElement("li");
    item.textContent = "No source IPs found.";
    idsList.appendChild(item);
    return;
  }
  sources.forEach((source, index) => {
    const item = document.createElement("li");
    const label = source.host && source.host !== "-" ? source.host : source.ip;
    item.textContent = `${label} (${source.count} alerts)`;
    item.dataset.index = index;
    idsList.appendChild(item);
  });
}

function updateDetails(source) {
  idsIp.textContent = source.ip || "-";
  idsHost.textContent = source.host || "-";
  idsTotal.textContent = String(source.count || 0);
  idsLast.textContent = source.last || "No recent alert line.";
}

async function loadIds() {
  idsStatus.textContent = "Loading IDS data...";
  try {
    const response = await fetch("/api/ids");
    if (!response.ok) {
      throw new Error(`Server error (${response.status})`);
    }
    const data = await response.json();
    const sources = data.sources || [];
    renderSources(sources);
    idsLog.textContent = `Log: ${data.logPath || "-"}`;
    idsStatus.textContent = data.message || "IDS data loaded.";
    idsCount.textContent = `${sources.length} sources`;
    if (sources.length) {
      updateDetails(sources[0]);
    } else {
      updateDetails({ ip: "-", count: 0, last: "No recent alert line." });
    }

    Array.from(idsList.children).forEach((item) => {
      item.addEventListener("click", () => {
        const index = Number(item.dataset.index);
        const source = sources[index];
        if (source) {
          updateDetails(source);
        }
      });
    });
  } catch (error) {
    idsStatus.textContent = `IDS error: ${error.message}`;
    renderSources([]);
    idsLog.textContent = "Log: -";
    idsCount.textContent = "0 sources";
  }
}

refreshButton.addEventListener("click", loadIds);
loadIds();
