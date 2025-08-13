export interface WeatherData {
  location: string
  temperature: number
  humidity: number
  rainfall: number
  windSpeed: number
  condition: string
  forecast: DailyForecast[]
  alerts: WeatherAlert[]
}

export interface DailyForecast {
  date: string
  minTemp: number
  maxTemp: number
  condition: string
  rainfall: number
  humidity: number
}

export interface WeatherAlert {
  type: "warning" | "advisory" | "severe"
  message: string
  validUntil: string
}

export interface CropData {
  name: string
  season: string
  sowingTime: string
  harvestTime: string
  waterRequirement: string
  soilType: string[]
  diseases: string[]
  pests: string[]
  marketPrice: number
  recommendations: string[]
}

// Mock weather data for demonstration (in production, use real APIs)
export async function getWeatherData(location: string): Promise<WeatherData> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock data based on Indian agricultural regions
  const mockData: WeatherData = {
    location: location,
    temperature: Math.floor(Math.random() * 15) + 25, // 25-40°C
    humidity: Math.floor(Math.random() * 30) + 60, // 60-90%
    rainfall: Math.floor(Math.random() * 50), // 0-50mm
    windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
    condition: ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Heavy Rain"][Math.floor(Math.random() * 5)],
    forecast: generateForecast(),
    alerts: generateAlerts(),
  }

  return mockData
}

function generateForecast(): DailyForecast[] {
  const forecast: DailyForecast[] = []
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Heavy Rain"]

  for (let i = 1; i <= 7; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)

    forecast.push({
      date: date.toISOString().split("T")[0],
      minTemp: Math.floor(Math.random() * 10) + 20,
      maxTemp: Math.floor(Math.random() * 15) + 30,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      rainfall: Math.floor(Math.random() * 30),
      humidity: Math.floor(Math.random() * 20) + 65,
    })
  }

  return forecast
}

function generateAlerts(): WeatherAlert[] {
  const alerts: WeatherAlert[] = []
  const alertTypes = [
    {
      type: "warning" as const,
      message: "Heavy rainfall expected in the next 48 hours. Protect crops from waterlogging.",
      validUntil: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    },
    {
      type: "advisory" as const,
      message: "High humidity levels may increase fungal disease risk. Monitor crops closely.",
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    },
  ]

  // Randomly include alerts
  if (Math.random() > 0.5) {
    alerts.push(alertTypes[Math.floor(Math.random() * alertTypes.length)])
  }

  return alerts
}

export async function getCropData(cropName: string): Promise<CropData | null> {
  await new Promise((resolve) => setTimeout(resolve, 800))

  const cropDatabase: Record<string, CropData> = {
    rice: {
      name: "Rice",
      season: "Kharif",
      sowingTime: "June - July",
      harvestTime: "October - November",
      waterRequirement: "High (1500-2000mm)",
      soilType: ["Clay", "Loamy"],
      diseases: ["Blast", "Brown Spot", "Sheath Blight"],
      pests: ["Stem Borer", "Brown Plant Hopper"],
      marketPrice: 2100, // per quintal
      recommendations: [
        "Maintain water level 2-5cm in field",
        "Apply nitrogen in 3 splits",
        "Monitor for pest attacks during flowering",
      ],
    },
    wheat: {
      name: "Wheat",
      season: "Rabi",
      sowingTime: "November - December",
      harvestTime: "March - April",
      waterRequirement: "Medium (450-650mm)",
      soilType: ["Loamy", "Clay Loam"],
      diseases: ["Rust", "Smut", "Bunt"],
      pests: ["Aphids", "Termites"],
      marketPrice: 2015,
      recommendations: [
        "Sow when soil temperature is 18-22°C",
        "Apply phosphorus at sowing time",
        "Irrigate at crown root initiation stage",
      ],
    },
    cotton: {
      name: "Cotton",
      season: "Kharif",
      sowingTime: "April - June",
      harvestTime: "October - January",
      waterRequirement: "Medium (700-1300mm)",
      soilType: ["Black Cotton", "Alluvial"],
      diseases: ["Wilt", "Boll Rot"],
      pests: ["Bollworm", "Whitefly", "Aphids"],
      marketPrice: 5500,
      recommendations: [
        "Maintain plant spacing 45x30cm",
        "Apply potash during flowering",
        "Regular monitoring for pink bollworm",
      ],
    },
    sugarcane: {
      name: "Sugarcane",
      season: "Year-round",
      sowingTime: "February - March, October - November",
      harvestTime: "12-18 months after planting",
      waterRequirement: "High (1800-2500mm)",
      soilType: ["Loamy", "Clay Loam"],
      diseases: ["Red Rot", "Smut", "Wilt"],
      pests: ["Shoot Borer", "Root Borer"],
      marketPrice: 280, // per ton
      recommendations: [
        "Plant healthy seed cane",
        "Maintain furrow irrigation",
        "Apply organic manure before planting",
      ],
    },
  }

  return cropDatabase[cropName.toLowerCase()] || null
}

export function getSeasonalCrops(month: number): string[] {
  const kharifCrops = ["rice", "cotton", "sugarcane", "maize", "soybean"]
  const rabiCrops = ["wheat", "barley", "peas", "gram", "mustard"]
  const zaidCrops = ["watermelon", "cucumber", "fodder crops"]

  if (month >= 6 && month <= 9) {
    return kharifCrops
  } else if (month >= 11 || month <= 3) {
    return rabiCrops
  } else {
    return zaidCrops
  }
}
