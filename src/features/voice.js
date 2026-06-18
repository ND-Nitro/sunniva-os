let voiceEnabled = false;

function browserCanSpeak() {
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function stopSpeaking() {
  if (!browserCanSpeak()) return;

  window.speechSynthesis.cancel();
}

function speak(message) {
  if (!voiceEnabled || !browserCanSpeak()) return;

  stopSpeaking();

  const voiceMessage = new SpeechSynthesisUtterance(message);
  voiceMessage.lang = "en-US";
  voiceMessage.rate = 0.95;
  voiceMessage.pitch = 1;

  window.speechSynthesis.speak(voiceMessage);
}

function updateVoiceUi(voiceToggle, voiceStatus) {
  if (!voiceToggle || !voiceStatus) return;

  if (voiceEnabled) {
    voiceStatus.textContent = "Online";
    voiceToggle.textContent = "Voice ON";
    voiceToggle.classList.remove("is-off");
    voiceToggle.classList.add("is-on");
    return;
  }

  voiceStatus.textContent = "Off";
  voiceToggle.textContent = "Voice OFF";
  voiceToggle.classList.remove("is-on");
  voiceToggle.classList.add("is-off");
}

export function initVoiceControls({
  voiceBtn,
  voiceToggle,
  voiceStatus,
  addLog,
}) {
  const writeLog = typeof addLog === "function" ? addLog : () => {};

  updateVoiceUi(voiceToggle, voiceStatus);

  if (voiceToggle) {
    voiceToggle.addEventListener("click", () => {
      voiceEnabled = !voiceEnabled;
      updateVoiceUi(voiceToggle, voiceStatus);

      if (voiceEnabled) {
        writeLog("Voice assistant enabled");
        speak("Sunniva voice assistant is online.");
        return;
      }

      stopSpeaking();
      writeLog("Voice assistant disabled");
    });
  }

  if (voiceBtn) {
    voiceBtn.addEventListener("click", () => {
      voiceStatus.textContent = "Listening";
      writeLog("Listening for one command");

      speak("I am listening.");

      setTimeout(() => {
        voiceStatus.textContent = voiceEnabled ? "Online" : "Off";
        writeLog("Voice command ended");
      }, 2500);
    });
  }
}
