import "./css/style.css";

import { initAiChat } from "./features/ai.js";
import { commands } from "./data/commands.js";
import { initLogger, addLog } from "./features/logger.js";
import { playSound } from "./features/soundboard.js";
import { fakeObsAction } from "./features/obs.js";
import { initVoiceControls } from "./features/voice.js";

const commandGrid = document.querySelector("#commandGrid");
const logList = document.querySelector("#logList");
const voiceBtn = document.querySelector("#voiceBtn");
const voiceToggle = document.querySelector("#voiceToggle");
const voiceStatus = document.querySelector("#voiceStatus");
const obsStatus = document.querySelector("#obsStatus");
const aiForm = document.querySelector("#aiForm");
const aiInput = document.querySelector("#aiInput");
const aiMessages = document.querySelector("#aiMessages");

function createCommandButton(command) {
  const button = document.createElement("button");
  button.type = "button";
  button.classList.add("command-card");
  button.setAttribute("aria-label", command.label);

  button.innerHTML = `
    <span class="command-icon">${command.icon}</span>
    <strong>${command.label}</strong>
    <p>${command.description}</p>
  `;

  button.addEventListener("click", () => {
    handleCommand(command);
  });

  return button;
}

function handleCommand(command) {
  addLog(`Command received: ${command.label}`);

  if (command.type === "sound") {
    playSound(command.value);
    return;
  }

  fakeObsAction(command);
}

function renderCommands() {
  commands.forEach((command) => {
    const button = createCommandButton(command);
    commandGrid.append(button);
  });
}

function initApp() {
  initLogger(logList);
  renderCommands();

  initVoiceControls({
    voiceBtn,
    voiceToggle,
    voiceStatus,
    addLog,
  });

  initAiChat({
    aiForm,
    aiInput,
    aiMessages,
    addLog,
  });

  obsStatus.textContent = "Demo mode";

  addLog("Sunniva is online");
}

initApp();
