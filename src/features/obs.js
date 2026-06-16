import { addLog } from "./logger.js";

export function fakeObsAction(command) {
  if (command.type === "scene") {
    addLog(`Scene changed to ${command.value}`);
    return;
  }

  if (command.type === "toggle") {
    addLog(`${command.value} toggled`);
    return;
  }

  if (command.type === "audio") {
    addLog(`${command.value} muted/unmuted`);
    return;
  }

  if (command.type === "panic") {
    addLog("PANIC MODE activated");
    return;
  }

  addLog(`Command executed: ${command.label}`);
}
