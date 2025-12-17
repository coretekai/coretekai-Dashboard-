export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    const apiKey = process.env.GROQ_API_KEY

    if (!apiKey) {
      return Response.json({ error: "API key not configured" }, { status: 500 })
    }

    const lastMessage = messages[messages.length - 1]?.content || ""

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "mixtral-8x7b-32768",
        messages: [
          {
            role: "system",
            content:
              "You are CoreTekAI, an expert DevOps AI assistant. Provide concise, helpful answers about deployment automation, CI/CD pipelines, monitoring, and cloud infrastructure.",
          },
          { role: "user", content: lastMessage },
        ],
        max_tokens: 500,
      }),
    })

    const data = await response.json()
    const aiResponse = data.choices?.[0]?.message?.content || "Unable to process request"

    return Response.json({ response: aiResponse })
  } catch (error) {
    console.log("[v0] API error:", error)
    return Response.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
