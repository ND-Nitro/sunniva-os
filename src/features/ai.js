function createMessageElement(sender, message) {
  const messageElement = document.createElement("article");
  messageElement.classList.add("ai-message", sender);

  const senderLabel = sender === "user" ? "You" : "Sunniva";

  messageElement.innerHTML = `
    <span>${senderLabel}</span>
    <p>${message}</p>
  `;

  return messageElement;
}

function addAiMessage(aiMessages, sender, message) {
  const messageElement = createMessageElement(sender, message);
  aiMessages.append(messageElement);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

async function askSunniva(message) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  const text = await response.text();

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Server returned invalid JSON: ${text.slice(0, 120)}`);
  }

  if (!response.ok) {
    throw new Error(data.error || "Sunniva could not answer right now.");
  }

  return data.reply;
}

export function initAiChat({ aiForm, aiInput, aiMessages, addLog }) {
  const writeLog = typeof addLog === "function" ? addLog : () => {};

  aiForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = aiInput.value.trim();

    if (!message) return;

    aiInput.value = "";
    aiInput.disabled = true;

    addAiMessage(aiMessages, "user", message);
    addAiMessage(aiMessages, "sunniva", "Thinking...");

    writeLog(`AI request sent: ${message}`);

    try {
      const reply = await askSunniva(message);

      const thinkingMessage = aiMessages.querySelector(
        ".ai-message.sunniva:last-child p",
      );

      thinkingMessage.textContent = reply;
      writeLog("Sunniva answered");
    } catch (error) {
      const thinkingMessage = aiMessages.querySelector(
        ".ai-message.sunniva:last-child p",
      );

      thinkingMessage.textContent = error.message;
      writeLog("AI request failed");
    } finally {
      aiInput.disabled = false;
      aiInput.focus();
    }
  });
}
