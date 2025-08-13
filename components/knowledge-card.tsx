"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Sprout, Bug, Shield, Droplets, Calendar, DollarSign, AlertTriangle, Lightbulb, FileText } from "lucide-react"
import type { Language } from "@/lib/translations"

interface KnowledgeCardProps {
  data: any
  type: "crop" | "disease" | "pest" | "soil" | "scheme"
  language: Language
}

export function KnowledgeCard({ data, type, language }: KnowledgeCardProps) {
  const isHindi = language === "hi"

  if (type === "crop") {
    return (
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sprout className="w-5 h-5" />
            {data.name} ({data.scientificName})<Badge variant="outline">{data.category}</Badge>
            <Badge variant="secondary">{data.season}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="cultivation" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="cultivation">{isHindi ? "खेती" : "Cultivation"}</TabsTrigger>
              <TabsTrigger value="irrigation">{isHindi ? "सिंचाई" : "Irrigation"}</TabsTrigger>
              <TabsTrigger value="fertilizer">{isHindi ? "उर्वरक" : "Fertilizer"}</TabsTrigger>
              <TabsTrigger value="protection">{isHindi ? "सुरक्षा" : "Protection"}</TabsTrigger>
              <TabsTrigger value="market">{isHindi ? "बाजार" : "Market"}</TabsTrigger>
            </TabsList>

            <TabsContent value="cultivation" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">{isHindi ? "बुआई की जानकारी:" : "Sowing Information:"}</h4>
                  <ul className="text-sm space-y-1">
                    <li>
                      <strong>{isHindi ? "बीज दर:" : "Seed Rate:"}</strong> {data.cultivation.seedRate}
                    </li>
                    <li>
                      <strong>{isHindi ? "दूरी:" : "Spacing:"}</strong> {data.cultivation.spacing}
                    </li>
                    <li>
                      <strong>{isHindi ? "गहराई:" : "Depth:"}</strong> {data.cultivation.depth}
                    </li>
                    <li>
                      <strong>{isHindi ? "समय:" : "Time:"}</strong> {data.cultivation.sowingTime}
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{isHindi ? "मिट्टी की आवश्यकता:" : "Soil Requirements:"}</h4>
                  <ul className="text-sm space-y-1">
                    <li>
                      <strong>{isHindi ? "प्रकार:" : "Type:"}</strong> {data.soilRequirements.type.join(", ")}
                    </li>
                    <li>
                      <strong>pH:</strong> {data.soilRequirements.ph}
                    </li>
                    <li>
                      <strong>{isHindi ? "जल निकास:" : "Drainage:"}</strong> {data.soilRequirements.drainage}
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="irrigation" className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span className="font-medium">
                  {isHindi ? "पानी की आवश्यकता:" : "Water Requirement:"} {data.irrigation.requirement}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">{isHindi ? "महत्वपूर्ण अवस्थाएं:" : "Critical Stages:"}</h4>
                  <ul className="text-sm space-y-1">
                    {data.irrigation.criticalStages.map((stage: string, index: number) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        {stage}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{isHindi ? "सिंचाई की विधि:" : "Irrigation Methods:"}</h4>
                  <div className="flex flex-wrap gap-2">
                    {data.irrigation.method.map((method: string, index: number) => (
                      <Badge key={index} variant="outline">
                        {method}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="fertilizer" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">{isHindi ? "मुख्य पोषक तत्व:" : "Major Nutrients:"}</h4>
                  <ul className="text-sm space-y-1">
                    <li>
                      <strong>{isHindi ? "नाइट्रोजन:" : "Nitrogen:"}</strong> {data.fertilizer.nitrogen}
                    </li>
                    <li>
                      <strong>{isHindi ? "फास्फोरस:" : "Phosphorus:"}</strong> {data.fertilizer.phosphorus}
                    </li>
                    <li>
                      <strong>{isHindi ? "पोटाश:" : "Potassium:"}</strong> {data.fertilizer.potassium}
                    </li>
                    <li>
                      <strong>{isHindi ? "जैविक खाद:" : "Organic:"}</strong> {data.fertilizer.organic}
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">{isHindi ? "सूक्ष्म पोषक तत्व:" : "Micronutrients:"}</h4>
                  <div className="flex flex-wrap gap-2">
                    {data.fertilizer.micronutrients.map((nutrient: string, index: number) => (
                      <Badge key={index} variant="secondary">
                        {nutrient}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="protection" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-red-500" />
                    {isHindi ? "मुख्य रोग:" : "Major Diseases:"}
                  </h4>
                  <div className="space-y-2">
                    {data.diseases.map((disease: any, index: number) => (
                      <Alert key={index} variant={disease.severity === "high" ? "destructive" : "default"}>
                        <AlertTriangle className="h-4 w-4" />
                        <AlertDescription>
                          <strong>{disease.name}</strong>
                          <p className="text-xs mt-1">{disease.symptoms.join(", ")}</p>
                        </AlertDescription>
                      </Alert>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Bug className="w-4 h-4 text-orange-500" />
                    {isHindi ? "मुख्य कीट:" : "Major Pests:"}
                  </h4>
                  <div className="space-y-2">
                    {data.pests.map((pest: any, index: number) => (
                      <Alert key={index}>
                        <Bug className="h-4 w-4" />
                        <AlertDescription>
                          <strong>{pest.name}</strong>
                          <p className="text-xs mt-1">{pest.description}</p>
                        </AlertDescription>
                      </Alert>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="market" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-600">₹{data.marketInfo.averagePrice}</div>
                    <div className="text-sm text-muted-foreground">
                      {isHindi ? "औसत भाव/क्विंटल" : "Average Price/Quintal"}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-sm font-medium">{data.marketInfo.demandSeason.join(", ")}</div>
                    <div className="text-sm text-muted-foreground">{isHindi ? "मांग का मौसम" : "Demand Season"}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <FileText className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <div className="text-sm font-medium">{data.marketInfo.storageLife}</div>
                    <div className="text-sm text-muted-foreground">{isHindi ? "भंडारण अवधि" : "Storage Life"}</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          <Separator className="my-4" />

          <div>
            <h4 className="font-medium mb-2 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              {isHindi ? "उपयोगी सुझाव:" : "Useful Tips:"}
            </h4>
            <ul className="text-sm space-y-1">
              {data.tips.map((tip: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (type === "disease") {
    return (
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-500" />
            {data.name}
            <Badge variant="destructive">{data.severity}</Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            {isHindi ? "फसल:" : "Crop:"} {data.cropName}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">{isHindi ? "लक्षण:" : "Symptoms:"}</h4>
            <ul className="text-sm space-y-1">
              {data.symptoms.map((symptom: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  {symptom}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-2">{isHindi ? "रोकथाम:" : "Prevention:"}</h4>
            <ul className="text-sm space-y-1">
              {data.prevention.map((prev: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  {prev}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-2">{isHindi ? "उपचार:" : "Treatment:"}</h4>
            <div className="flex flex-wrap gap-2">
              {data.treatment.map((treatment: string, index: number) => (
                <Badge key={index} variant="outline">
                  {treatment}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (type === "scheme") {
    return (
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-500" />
            {data.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{data.description}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">{isHindi ? "पात्रता:" : "Eligibility:"}</h4>
              <ul className="text-sm space-y-1">
                {data.eligibility.map((criteria: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    {criteria}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-2">{isHindi ? "लाभ:" : "Benefits:"}</h4>
              <ul className="text-sm space-y-1">
                {data.benefits.map((benefit: string, index: number) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">{isHindi ? "आवेदन प्रक्रिया:" : "Application Process:"}</h4>
            <ol className="text-sm space-y-1">
              {data.applicationProcess.map((step: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mt-0.5">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="font-medium mb-2">{isHindi ? "संपर्क जानकारी:" : "Contact Information:"}</h4>
            <p className="text-sm bg-muted p-2 rounded">{data.contactInfo}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return null
}
