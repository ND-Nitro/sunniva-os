import OpenAI from "openai";

export default async function handler(request, response) {
  response.setHeader("Content-Type", "application/json");

  if (request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return response.status(500).json({
      error: "Missing OPENAI_API_KEY in Vercel environment variables",
    });
  }

  try {
    const client = new OpenAI({
      apiKey,
    });

    const body =
      typeof request.body === "string"
        ? JSON.parse(request.body)
        : request.body;

    const message = body?.message?.trim();

    if (!message || typeof message !== "string") {
      return response.status(400).json({ error: "Message is required" });
    }

    const aiResponse = await client.responses.create({
      model: "gpt-5.5",
      instructions: `
        You are Sunniva OS, Steffen's personal stream assistant.
        You help with OBS, streaming, commands, coding, planning and dashboard control.
        Answer short, friendly and practical.
        You sound like a helpful AI assistant inside a futuristic stream deck.
      `,
      input: message,
    });

    return response.status(200).json({
      reply: aiResponse.output_text || "Sunniva did not return any text.",
    });
  } catch (error) {
    console.error("Sunniva AI error:", error);

    return response.status(500).json({
      error: error.message || "AI request failed",
    });
  }
}
