import { getCurrentTime } from "../utils/time.js";

let logListElement = null;

export function initLogger(element) {
  logListElement = element;
  addLog("Sunniva OS started");
  addLog("Dashboard ready");
}

export function addLog(message) {
  if (!logListElement) return;

  const logItem = document.createElement("div");
  logItem.classList.add("log-item");

  logItem.innerHTML = `
    <span>[${getCurrentTime()}]</span>
    <p>${message}</p>
  `;

  logListElement.prepend(logItem);
}
