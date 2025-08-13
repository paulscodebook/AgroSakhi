interface PerplexityResponse {
  choices: Array<{
    message: {
      content: string
    }
  }>
}

interface PerplexityQuery {
  query: string
  context?: string
  location?: string
}

export async function queryPerplexity({ query, context, location }: PerplexityQuery): Promise<string> {
  try {
    const enhancedQuery = `${query}${location ? ` in ${location}` : ""}${context ? `. Context: ${context}` : ""}. Please provide accurate, current information relevant to Indian agriculture.`

    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "sonar",
        messages: [
          {
            role: "system",
            content:
              "You are an expert agricultural advisor for Indian farmers. Provide accurate, practical, and current information about farming, crops, weather, market prices, and agricultural techniques. Always include specific data when available.",
          },
          {
            role: "user",
            content: enhancedQuery,
          },
        ],
        max_tokens: 1000,
        temperature: 0.2,
        top_p: 0.9,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Perplexity API error: ${response.status} - ${errorText}`)
      throw new Error(`Perplexity API error: ${response.status}`)
    }

    const data: PerplexityResponse = await response.json()
    return data.choices[0]?.message?.content || "No information available"
  } catch (error) {
    console.error("Perplexity API error:", error)
    throw error
  }
}

export async function getRealTimeMarketPrices(crop: string, location?: string): Promise<string> {
  return queryPerplexity({
    query: `Current market prices for ${crop} crop`,
    context: "Include wholesale and retail prices, recent price trends, and market analysis",
    location,
  })
}

export async function getCurrentWeatherInsights(location: string): Promise<string> {
  return queryPerplexity({
    query: `Current weather conditions and agricultural impact`,
    context: "Include temperature, rainfall, humidity, and farming recommendations based on current weather",
    location,
  })
}

export async function getCropDiseaseInfo(cropName: string, symptoms: string): Promise<string> {
  return queryPerplexity({
    query: `${cropName} crop disease with symptoms: ${symptoms}`,
    context:
      "Include disease identification, treatment methods, prevention strategies, and recommended pesticides available in India",
  })
}

export async function getSeasonalFarmingAdvice(location: string): Promise<string> {
  return queryPerplexity({
    query: `Current seasonal farming advice and crop recommendations`,
    context: "Include what crops to plant now, seasonal farming activities, and weather-based recommendations",
    location,
  })
}
