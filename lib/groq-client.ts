const GROQ_API_KEY = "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"
const GROQ_API_URL = "https://api.groq.com/openai/v1"

export async function generateDeploymentInsight(deploymentData: string): Promise<string> {
  try {
    const response = await fetch(`${GROQ_API_URL}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "mixtral-8x7b-32768",
        messages: [
          {
            role: "system",
            content:
              "You are an expert DevOps analyst. Analyze deployment data and provide concise, actionable insights.",
          },
          {
            role: "user",
            content: `Analyze this deployment data and provide insights:\n${deploymentData}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
  } catch (error) {
    console.error("Error calling Groq API:", error)
    throw error
  }
}
