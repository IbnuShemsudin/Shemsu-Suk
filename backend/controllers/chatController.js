const Groq = require("groq-sdk");

// Initialize Groq with your API key from .env
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const getChatResponse = async (req, res) => {
  try {
    const { message, history } = req.body;

    // 1. Build the messages array for Groq
    // Groq expects: [{ role: "system" | "user" | "assistant", content: "..." }]
    const messages = [
      {
        role: "system",
        content: "You are Shemsu AI, the official assistant for Shemsu Suk fashion store in Ethiopia. Use 'Salam' occasionally. Help users with clothes and orders."
      },
      // 2. Map history directly from the frontend
      // We assume the frontend is now sending { role, content }
      ...(history || []).map(msg => ({
        role: msg.role === "model" ? "assistant" : msg.role, // Groq uses 'assistant' not 'model'
        content: msg.content
      })),
      // 3. Add the latest user message
      { role: "user", content: message }
    ];

    // 4. Call Groq API
    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "";

    res.json({ text: responseText });

  } catch (error) {
    console.error("--- GROQ ERROR LOG ---");
    console.error(error.message);
    res.status(500).json({ text: "I'm having a connection glitch. Let's try again!" });
  }
};

module.exports = { getChatResponse };