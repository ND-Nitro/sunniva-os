import OpenAI from "openai";

const client = new OPenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(request, response) {
  if (request.method === "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body =
      typeof request.body === "string"
        ? JSON.parse(request.body)
        : request.body;

    const message = body?.message;

    if (!message || typeof message !== "string") {
      return response.status(400).json({ error: "Message is required" });
    }

    const aiResponse = await client.chat.completions.create({
      model: "gpt-5.5",
      instructions: `
            You are sunniva OS, Steffen's personal stream assistant.
            You help with OBS, streaming, commands, coding, planning and dashbord control.
            Answer short, friendly and practical.
            You are allowed to sound like a helpful AI assistant, inside a futuristic stream deck.
            `,
      input: message,
    });

    return response.status(200).json({
      reply: aiResponse.output_text,
    });
  } catch (error) {
    console.error(error);

    return response.status(500).json({
      error: "AI request failed",
    });
  }
}
