import { type NextRequest, NextResponse } from "next/server"
import {
  queryPerplexity,
  getRealTimeMarketPrices,
  getCurrentWeatherInsights,
  getCropDiseaseInfo,
  getSeasonalFarmingAdvice,
} from "@/lib/perplexity-api"

export async function POST(request: NextRequest) {
  try {
    const { type, query, crop, location, symptoms } = await request.json()

    let result: string

    switch (type) {
      case "general":
        result = await queryPerplexity({ query, location })
        break
      case "market_prices":
        result = await getRealTimeMarketPrices(crop, location)
        break
      case "weather_insights":
        result = await getCurrentWeatherInsights(location)
        break
      case "disease_info":
        result = await getCropDiseaseInfo(crop, symptoms)
        break
      case "seasonal_advice":
        result = await getSeasonalFarmingAdvice(location)
        break
      default:
        result = await queryPerplexity({ query, location })
    }

    return NextResponse.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Perplexity API route error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch real-world information",
        fallback: true,
      },
      { status: 500 },
    )
  }
}
