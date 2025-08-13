"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Cloud, Droplets, Wind, Thermometer, AlertTriangle } from "lucide-react"
import type { WeatherData } from "@/lib/weather-api"
import { getTranslation, type Language } from "@/lib/translations"

interface WeatherCardProps {
  weatherData: WeatherData
  language: Language
}

export function WeatherCard({ weatherData, language }: WeatherCardProps) {
  const t = getTranslation(language)

  const getConditionIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return "☀️"
      case "partly cloudy":
        return "⛅"
      case "cloudy":
        return "☁️"
      case "light rain":
        return "🌦️"
      case "heavy rain":
        return "🌧️"
      default:
        return "🌤️"
    }
  }

  const getAlertColor = (type: string) => {
    switch (type) {
      case "severe":
        return "destructive"
      case "warning":
        return "default"
      case "advisory":
        return "secondary"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-4">
      {/* Current Weather */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5" />
            {language === "hi" ? "मौसम की स्थिति" : "Current Weather"} - {weatherData.location}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl mb-1">{getConditionIcon(weatherData.condition)}</div>
              <div className="text-2xl font-bold">{weatherData.temperature}°C</div>
              <div className="text-sm text-muted-foreground">{weatherData.condition}</div>
            </div>

            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-500" />
              <div>
                <div className="font-medium">{weatherData.humidity}%</div>
                <div className="text-sm text-muted-foreground">{language === "hi" ? "नमी" : "Humidity"}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-gray-500" />
              <div>
                <div className="font-medium">{weatherData.windSpeed} km/h</div>
                <div className="text-sm text-muted-foreground">{language === "hi" ? "हवा की गति" : "Wind Speed"}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-orange-500" />
              <div>
                <div className="font-medium">{weatherData.rainfall}mm</div>
                <div className="text-sm text-muted-foreground">{language === "hi" ? "बारिश" : "Rainfall"}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weather Alerts */}
      {weatherData.alerts.length > 0 && (
        <div className="space-y-2">
          {weatherData.alerts.map((alert, index) => (
            <Alert key={index} variant={getAlertColor(alert.type) as any}>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <div className="flex items-center justify-between">
                  <span>{alert.message}</span>
                  <Badge variant="outline" className="ml-2">
                    {alert.type}
                  </Badge>
                </div>
              </AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {/* 7-Day Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>{language === "hi" ? "7 दिन का मौसम पूर्वानुमान" : "7-Day Forecast"}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
            {weatherData.forecast.map((day, index) => (
              <div key={index} className="text-center p-2 rounded-lg bg-muted/50">
                <div className="text-xs font-medium mb-1">
                  {new Date(day.date).toLocaleDateString("hi-IN", { weekday: "short" })}
                </div>
                <div className="text-lg mb-1">{getConditionIcon(day.condition)}</div>
                <div className="text-sm font-medium">
                  {day.maxTemp}°/{day.minTemp}°
                </div>
                <div className="text-xs text-muted-foreground">{day.rainfall}mm</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
