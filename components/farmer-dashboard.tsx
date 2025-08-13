"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"
import { TrendingUp, Leaf, DollarSign, Calendar, Award, Shield, Edit } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"
import { UserProfileEdit } from "./user-profile-edit"
import { useState } from "react"

interface FarmerDashboardProps {
  language: Language
  farmerData: {
    name: string
    farmSize: number
    location: string
    crops: string[]
    totalEarnings: number
    consultations: number
    successRate: number
    profilePhoto?: string
  }
}

export function FarmerDashboard({ language, farmerData }: FarmerDashboardProps) {
  const t = getTranslation(language)
  const [isEditing, setIsEditing] = useState(false)
  const [currentFarmerData, setCurrentFarmerData] = useState(farmerData)

  const handleSaveProfile = (newData: any) => {
    setCurrentFarmerData((prev) => ({
      ...prev,
      ...newData,
    }))
    setIsEditing(false)
  }

  const cropYieldData = [
    { month: language === "hi" ? "जन" : "Jan", yield: 45, income: 12000 },
    { month: language === "hi" ? "फर" : "Feb", yield: 52, income: 15000 },
    { month: language === "hi" ? "मार" : "Mar", yield: 48, income: 13500 },
    { month: language === "hi" ? "अप्र" : "Apr", yield: 61, income: 18000 },
    { month: language === "hi" ? "मई" : "May", yield: 55, income: 16500 },
    { month: language === "hi" ? "जून" : "Jun", yield: 67, income: 20000 },
  ]

  const recentActivities = [
    {
      date: "2024-01-15",
      activity: language === "hi" ? "धान की बीमारी की पहचान" : "Rice disease identification",
      result: language === "hi" ? "सफल उपचार" : "Successful treatment",
      impact: "+15%",
    },
    {
      date: "2024-01-12",
      activity: language === "hi" ? "मौसम आधारित सलाह" : "Weather-based advice",
      result: language === "hi" ? "समय पर बुआई" : "Timely sowing",
      impact: "+8%",
    },
    {
      date: "2024-01-10",
      activity: language === "hi" ? "मिट्टी परीक्षण सुझाव" : "Soil testing suggestion",
      result: language === "hi" ? "उर्वरक अनुकूलन" : "Fertilizer optimization",
      impact: "+12%",
    },
  ]

  if (isEditing) {
    return (
      <UserProfileEdit
        language={language}
        farmerData={currentFarmerData}
        onSave={handleSaveProfile}
        onCancel={() => setIsEditing(false)}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Farmer Profile Header */}
      <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center overflow-hidden border-2 border-white/30">
                {currentFarmerData.profilePhoto ? (
                  <img
                    src={currentFarmerData.profilePhoto || "/placeholder.svg"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-2xl font-bold text-white">{currentFarmerData.name.charAt(0).toUpperCase()}</div>
                )}
              </div>
              <div>
                <h2 className="text-2xl font-bold">{currentFarmerData.name}</h2>
                <p className="text-green-100">{currentFarmerData.location}</p>
                <div className="flex items-center gap-4 mt-2">
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    {currentFarmerData.farmSize} {language === "hi" ? "एकड़" : "acres"}
                  </Badge>
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    {currentFarmerData.crops.length} {language === "hi" ? "फसलें" : "crops"}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">₹{currentFarmerData.totalEarnings.toLocaleString()}</div>
              <p className="text-green-100">{language === "hi" ? "कुल आय" : "Total Earnings"}</p>
              <Button
                onClick={() => setIsEditing(true)}
                variant="secondary"
                size="sm"
                className="mt-2 bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                <Edit className="w-4 h-4 mr-2" />
                {language === "hi" ? "संपादित करें" : "Edit"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Leaf className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">{language === "hi" ? "सफलता दर" : "Success Rate"}</p>
                <p className="text-2xl font-bold text-green-600">{currentFarmerData.successRate}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">{language === "hi" ? "परामर्श" : "Consultations"}</p>
                <p className="text-2xl font-bold text-blue-600">{currentFarmerData.consultations}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Award className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">{language === "hi" ? "ब्लॉकचेन स्कोर" : "Blockchain Score"}</p>
                <p className="text-2xl font-bold text-yellow-600">A+</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Dashboard Tabs */}
      <Tabs defaultValue="analytics" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="analytics">{language === "hi" ? "विश्लेषण" : "Analytics"}</TabsTrigger>
          <TabsTrigger value="history">{language === "hi" ? "इतिहास" : "History"}</TabsTrigger>
          <TabsTrigger value="blockchain">{language === "hi" ? "ब्लॉकचेन" : "Blockchain"}</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  {language === "hi" ? "फसल उत्पादन" : "Crop Yield"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={cropYieldData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="yield" fill="#16a34a" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  {language === "hi" ? "आय रुझान" : "Income Trend"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={cropYieldData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="income" stroke="#2563eb" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{language === "hi" ? "हाल की गतिविधियां" : "Recent Activities"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium">{activity.activity}</p>
                      <p className="text-sm text-slate-600">{activity.result}</p>
                      <p className="text-xs text-slate-500">{activity.date}</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {activity.impact}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blockchain" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                {language === "hi" ? "ब्लॉकचेन सत्यापन" : "Blockchain Verification"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="font-medium text-green-800">
                    {language === "hi" ? "डेटा सत्यापित" : "Data Verified"}
                  </span>
                </div>
                <p className="text-sm text-green-700">
                  {language === "hi"
                    ? "आपके सभी कृषि रिकॉर्ड ब्लॉकचेन पर सुरक्षित रूप से संग्रहीत हैं"
                    : "All your agricultural records are securely stored on blockchain"}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span>{language === "hi" ? "फसल डेटा" : "Crop Data"}</span>
                  <Badge className="bg-green-100 text-green-700">{language === "hi" ? "सत्यापित" : "Verified"}</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span>{language === "hi" ? "मौसम रिकॉर्ड" : "Weather Records"}</span>
                  <Badge className="bg-green-100 text-green-700">{language === "hi" ? "सत्यापित" : "Verified"}</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span>{language === "hi" ? "परामर्श इतिहास" : "Consultation History"}</span>
                  <Badge className="bg-green-100 text-green-700">{language === "hi" ? "सत्यापित" : "Verified"}</Badge>
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                {language === "hi" ? "ब्लॉकचेन रिपोर्ट डाउनलोड करें" : "Download Blockchain Report"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
