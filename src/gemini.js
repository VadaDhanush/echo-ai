const API_KEY = "";

export const sendMessage = async (messages, systemPrompt) => {
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt || "You are EchoAI, a helpful and friendly AI assistant." },
          ...messages.map((msg) => ({
            role: msg.role === "model" ? "assistant" : "user",
            content: msg.text,
          })),
        ],
      }),
    }
  );

  const data = await response.json();
  return data.choices[0].message.content;
};