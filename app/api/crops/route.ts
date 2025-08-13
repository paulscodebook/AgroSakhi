import { type NextRequest, NextResponse } from "next/server"
import { getCropData, getSeasonalCrops } from "@/lib/weather-api"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const cropName = searchParams.get("crop")
    const seasonal = searchParams.get("seasonal")

    if (seasonal) {
      const currentMonth = new Date().getMonth() + 1
      const crops = getSeasonalCrops(currentMonth)
      return NextResponse.json({ crops })
    }

    if (!cropName) {
      return NextResponse.json({ error: "Crop name parameter is required" }, { status: 400 })
    }

    const cropData = await getCropData(cropName)

    if (!cropData) {
      return NextResponse.json({ error: "Crop data not found" }, { status: 404 })
    }

    return NextResponse.json(cropData)
  } catch (error) {
    console.error("Crops API error:", error)
    return NextResponse.json({ error: "Failed to fetch crop data" }, { status: 500 })
  }
}
