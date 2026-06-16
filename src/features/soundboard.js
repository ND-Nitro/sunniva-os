import { addLog } from "./logger.js";

export function playSound(fileName) {
  const audio = new Audio(`/sounds/${fileName}`);

  audio.addEventListener("error", () => {
    addLog(`Sound file missing: ${fileName}`);
  });

  audio.play().catch(() => {
    addLog(`Could not play sound: ${fileName}`);
  });
}
