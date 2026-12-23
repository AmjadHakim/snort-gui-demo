# Snort GUI 1.0 demo

A preview of the first version of my Snort GUI, kept as basic as it was.

**Open the demo:** <https://amjadhakim.github.io/snort-gui-demo/>

- All alerts, IP addresses and devices are made up.
- The demo isn't connected to Snort. The Start, Stop and Restart buttons only change the text on the page.
- The pages and design are the same as in version 1.0. `demo.js` supplies the sample data in place of the Python server.

## Pages

| Page | What it shows |
|---|---|
| Home | Links to every page, server IPs and connected devices |
| Local Setup | Home network, interface and Snort file locations |
| Alerts + Rules | Alerts and rule files |
| Live IDS | The IP addresses that cause alerts |
| Service Control | Snort status, with Start, Stop and Restart buttons |

## Known issues in 1.0

The demo keeps these as they were:

- Live IDS doesn't count TCP and UDP alerts.
- The gateway always shows `-`.
