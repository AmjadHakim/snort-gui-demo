// Demo only: replaces the Python backend with made-up data.
// Nothing here comes from a real network, and no Snort service is controlled.
const DEMO_DATA = {
  "/api/alerts": {
    "alerts": [
      "01/01-12:00:00.100000  [**] [1:1000001:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 203.0.113.45 -> 192.168.1.10",
      "01/01-12:00:04.107311  [**] [1:1000002:1] SCAN Nmap XMAS [**] [Classification: Attempted Information Leak] [Priority: 2] {TCP} 203.0.113.45:40112 -> 192.168.1.10:22",
      "01/01-12:00:08.114622  [**] [1:1000003:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 192.168.1.25 -> 192.168.1.10",
      "01/01-12:00:12.121933  [**] [1:1000004:1] DNS - DNS Query Detected [**] [Classification: Misc activity] [Priority: 3] {UDP} 192.168.1.25:52985 -> 192.168.1.1:53",
      "01/01-12:00:16.129244  [**] [1:1000005:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 203.0.113.45 -> 192.168.1.10",
      "01/01-12:00:20.136555  [**] [1:1000006:1] SSH - Connection Attempt [**] [Classification: Attempted Administrator Privilege Gain] [Priority: 1] {TCP} 198.51.100.23:51544 -> 192.168.1.10:22",
      "01/01-12:00:24.143866  [**] [1:1000007:1] ICMP Large Packet [**] [Classification: Potentially Bad Traffic] [Priority: 2] {ICMP} 198.51.100.23 -> 192.168.1.10",
      "01/01-12:00:28.151177  [**] [1:1000008:1] HTTP - Website Connection [**] [Classification: Misc activity] [Priority: 3] {TCP} 192.168.1.30:50361 -> 192.0.2.80:80",
      "01/01-12:00:32.158488  [**] [1:1000009:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 203.0.113.45 -> 192.168.1.10",
      "01/01-12:00:36.165799  [**] [1:1000010:1] FTP - Login Attempt [**] [Classification: Misc activity] [Priority: 3] {TCP} 198.51.100.23:51602 -> 192.168.1.10:21",
      "01/01-12:00:40.173110  [**] [1:1000011:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 192.168.1.25 -> 192.168.1.10",
      "01/01-12:00:44.180421  [**] [1:1000012:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 203.0.113.45 -> 192.168.1.10"
    ],
    "message": "Loaded 12 alerts from /var/log/snort/snort.alert.fast."
  },
  "/api/rules": {
    "rules": [
      "dns.rules",
      "dos.rules",
      "ftp.rules",
      "icmp.rules",
      "local.rules",
      "scan.rules",
      "web-misc.rules"
    ],
    "message": "Loaded 7 rule files."
  },
  "/api/ids": {
    "sources": [
      {
        "ip": "203.0.113.45",
        "host": "-",
        "count": 4,
        "last": "01/01-12:00:44.180421  [**] [1:1000012:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 203.0.113.45 -> 192.168.1.10"
      },
      {
        "ip": "192.168.1.25",
        "host": "-",
        "count": 2,
        "last": "01/01-12:00:40.173110  [**] [1:1000011:1] ICMP PING [**] [Classification: Misc activity] [Priority: 3] {ICMP} 192.168.1.25 -> 192.168.1.10"
      },
      {
        "ip": "198.51.100.23",
        "host": "-",
        "count": 1,
        "last": "01/01-12:00:24.143866  [**] [1:1000007:1] ICMP Large Packet [**] [Classification: Potentially Bad Traffic] [Priority: 2] {ICMP} 198.51.100.23 -> 192.168.1.10"
      }
    ],
    "message": "Loaded 12 alerts from /var/log/snort/snort.alert.fast.",
    "logPath": "/var/log/snort/snort.alert.fast"
  },
  "/api/config": {
    "configPath": "/etc/snort/snort.conf",
    "homeNet": "192.168.1.0/24",
    "homeNetMessage": "Loaded HOME_NET.",
    "interface": "eth0",
    "interfaceMessage": "Interface detected.",
    "logPath": "/var/log/snort/snort.alert.fast",
    "rulesDir": "/etc/snort/rules"
  },
  "/api/host": {
    "bind": "0.0.0.0",
    "port": 8000,
    "ips": [
      "192.168.1.10"
    ]
  },
  "/api/neighbors": {
    "devices": [
      {
        "ip": "192.168.1.1",
        "mac": "00:00:5e:00:53:01",
        "state": "REACHABLE",
        "iface": "eth0",
        "vendor": "Unknown"
      },
      {
        "ip": "192.168.1.25",
        "mac": "00:00:5e:00:53:19",
        "state": "STALE",
        "iface": "eth0",
        "vendor": "Unknown"
      }
    ]
  }
};

let demoServiceStatus = "active";

window.fetch = async (url) => {
  const path = String(url);
  let body = DEMO_DATA[path];
  if (path === "/api/service/status") {
    body = { status: demoServiceStatus, message: "Service status loaded." };
  } else if (path.startsWith("/api/service/")) {
    const action = path.split("/").pop();
    demoServiceStatus = action === "stop" ? "inactive" : "active";
    body = { ok: true, message: `Service ${action} requested.` };
  }
  return new Response(JSON.stringify(body || { error: "Not found" }), {
    status: body ? 200 : 404,
    headers: { "Content-Type": "application/json" },
  });
};

const demoBanner = document.createElement("div");
demoBanner.textContent =
  "Demo of Snort GUI 1.0 - sample data only, not connected to Snort";
demoBanner.style.cssText =
  "position:fixed;left:0;right:0;bottom:0;z-index:10;padding:10px 16px;" +
  "background:#0d1b2a;color:#fff;text-align:center;font-size:14px;font-weight:600";
document.body.appendChild(demoBanner);
document.body.style.paddingBottom = "72px";
