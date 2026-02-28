const Groq = require("groq-sdk");
const Product = require("../models/Product"); // Assuming you have this model

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Helper to find products (RAG)
const findRelevantProducts = async (userMessage) => {
  try {
    const keywords = userMessage.split(' ').filter(word => word.length > 3);
    const query = keywords.length > 0 
      ? { $or: keywords.map(k => ({ name: { $regex: k, $options: 'i' } })) }
      : {};
    const products = await Product.find(query).limit(3);
    return products;
  } catch (error) { return []; }
};

const getChatResponse = async (req, res) => {
  try {
    const { message, history } = req.body;
    const products = await findRelevantProducts(message);
    
    const productContext = products.map(p => 
      `ID: ${p._id} | Name: ${p.name} | Price: ${p.price} ETB`
    ).join("\n");

    const messages = [
      {
        role: "system",
        content: `You are Shemsu AI, the official assistant for Shemsu Suk fashion store in Ethiopia. 
        Salam! Help users with clothes and orders.
        
        RULES:
        1. If mentioning a product, use this format: [Product Name](/shop?search=ProductName).
        2. If a user wants to buy something specifically mentioned in the context below, append this tag to the end: [ADD_TO_CART:ProductID].
        
        STORE DATA:
        ${productContext || "No specific products in stock for this search."}`
      },
      ...(history || []).map(msg => ({
        role: msg.role === "model" ? "assistant" : msg.role,
        content: msg.content
      })),
      { role: "user", content: message }
    ];

    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.6,
      max_tokens: 1024,
    });

    res.json({ text: chatCompletion.choices[0]?.message?.content || "" });
  } catch (error) {
    res.status(500).json({ text: "I'm having a connection glitch. Let's try again!" });
  }
};

module.exports = { getChatResponse };