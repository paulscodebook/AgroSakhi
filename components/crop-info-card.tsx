"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Sprout, Calendar, Droplets, DollarSign } from "lucide-react"
import type { CropData } from "@/lib/weather-api"
import type { Language } from "@/lib/translations"

interface CropInfoCardProps {
  cropData: CropData
  language: Language
}

export function CropInfoCard({ cropData, language }: CropInfoCardProps) {
  const getSeasonBadgeColor = (season: string) => {
    switch (season.toLowerCase()) {
      case "kharif":
        return "bg-green-100 text-green-800"
      case "rabi":
        return "bg-blue-100 text-blue-800"
      case "zaid":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sprout className="w-5 h-5" />
          {cropData.name} {language === "hi" ? "की जानकारी" : "Information"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">{language === "hi" ? "मौसम:" : "Season:"}</span>
              <Badge className={getSeasonBadgeColor(cropData.season)}>{cropData.season}</Badge>
            </div>

            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4" />
              <span className="font-medium">{language === "hi" ? "पानी की आवश्यकता:" : "Water Requirement:"}</span>
              <span className="text-sm">{cropData.waterRequirement}</span>
            </div>

            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span className="font-medium">{language === "hi" ? "बाजार भाव:" : "Market Price:"}</span>
              <span className="text-sm font-bold text-green-600">
                ₹{cropData.marketPrice}/{language === "hi" ? "क्विंटल" : "quintal"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <span className="font-medium">{language === "hi" ? "बुआई का समय:" : "Sowing Time:"}</span>
              <p className="text-sm text-muted-foreground">{cropData.sowingTime}</p>
            </div>

            <div>
              <span className="font-medium">{language === "hi" ? "कटाई का समय:" : "Harvest Time:"}</span>
              <p className="text-sm text-muted-foreground">{cropData.harvestTime}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Soil Types */}
        <div>
          <h4 className="font-medium mb-2">{language === "hi" ? "उपयुक्त मिट्टी:" : "Suitable Soil Types:"}</h4>
          <div className="flex flex-wrap gap-2">
            {cropData.soilType.map((soil, index) => (
              <Badge key={index} variant="outline">
                {soil}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Diseases & Pests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium mb-2">{language === "hi" ? "मुख्य रोग:" : "Common Diseases:"}</h4>
            <div className="flex flex-wrap gap-2">
              {cropData.diseases.map((disease, index) => (
                <Badge key={index} variant="destructive" className="text-xs">
                  {disease}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">{language === "hi" ? "मुख्य कीट:" : "Common Pests:"}</h4>
            <div className="flex flex-wrap gap-2">
              {cropData.pests.map((pest, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {pest}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <Separator />

        {/* Recommendations */}
        <div>
          <h4 className="font-medium mb-2">{language === "hi" ? "सिफारिशें:" : "Recommendations:"}</h4>
          <ul className="space-y-1">
            {cropData.recommendations.map((rec, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
