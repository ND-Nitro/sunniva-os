import { addLog } from "./logger.js";

export function initVoiceButton(button, statusElement) {
  button.addEventListener("click", () => {
    statusElement.textContent = "Listening...";
    addLog("Voice command started");

    setTimeout(() => {
      statusElement.textContent = "Idle";
      addLog("Voice command stopped");
    }, 3000);
  });
}
