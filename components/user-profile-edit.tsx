"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { X, Plus, Save, User, Camera, Upload } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface UserProfileEditProps {
  language: Language
  farmerData: {
    name: string
    farmSize: number
    location: string
    crops: string[]
    totalEarnings: number
    consultations: number
    successRate: number
  }
  onSave: (data: any) => void
  onCancel: () => void
}

export function UserProfileEdit({ language, farmerData, onSave, onCancel }: UserProfileEditProps) {
  const t = getTranslation(language)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    name: farmerData.name,
    age: "",
    farmSize: farmerData.farmSize,
    location: farmerData.location,
    crops: [...farmerData.crops],
    phone: "",
    email: "",
    experience: "",
    specialization: "",
    profilePhoto: "",
  })
  const [newCrop, setNewCrop] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setFormData((prev) => ({
          ...prev,
          profilePhoto: e.target?.result as string,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddCrop = () => {
    if (newCrop.trim() && !formData.crops.includes(newCrop.trim())) {
      setFormData((prev) => ({
        ...prev,
        crops: [...prev.crops, newCrop.trim()],
      }))
      setNewCrop("")
    }
  }

  const handleRemoveCrop = (cropToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      crops: prev.crops.filter((crop) => crop !== cropToRemove),
    }))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = language === "hi" ? "नाम आवश्यक है" : "Name is required"
    }

    if (!formData.age.trim()) {
      newErrors.age = language === "hi" ? "उम्र आवश्यक है" : "Age is required"
    }

    if (!formData.farmSize || formData.farmSize <= 0) {
      newErrors.farmSize = language === "hi" ? "खेत का आकार आवश्यक है" : "Farm size is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = () => {
    if (validateForm()) {
      onSave(formData)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          {language === "hi" ? "प्रोफ़ाइल संपादित करें" : "Edit Profile"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col items-center gap-4 p-4 border-2 border-dashed border-slate-300 rounded-lg">
          <div className="relative">
            {formData.profilePhoto ? (
              <img
                src={formData.profilePhoto || "/placeholder.svg"}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center">
                <User className="w-12 h-12 text-slate-400" />
              </div>
            )}
            <Button
              type="button"
              size="sm"
              className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
              onClick={() => fileInputRef.current?.click()}
            >
              <Camera className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-slate-700">{language === "hi" ? "प्रोफ़ाइल फोटो" : "Profile Photo"}</p>
            <p className="text-xs text-slate-500">{language === "hi" ? "वैकल्पिक" : "Optional"}</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-2 bg-transparent"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-4 h-4 mr-2" />
              {language === "hi" ? "फोटो अपलोड करें" : "Upload Photo"}
            </Button>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name" className="flex items-center gap-1">
              {language === "hi" ? "नाम" : "Name"}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder={language === "hi" ? "अपना नाम दर्ज करें" : "Enter your name"}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor="age" className="flex items-center gap-1">
              {language === "hi" ? "उम्र" : "Age"}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              id="age"
              type="number"
              value={formData.age}
              onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
              placeholder={language === "hi" ? "अपनी उम्र दर्ज करें" : "Enter your age"}
              className={errors.age ? "border-red-500" : ""}
            />
            {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
          </div>
        </div>

        <div>
          <Label htmlFor="farmSize" className="flex items-center gap-1">
            {language === "hi" ? "खेत का आकार (एकड़)" : "Farm Size (acres)"}
            <span className="text-red-500">*</span>
          </Label>
          <Input
            id="farmSize"
            type="number"
            step="0.1"
            value={formData.farmSize}
            onChange={(e) => setFormData((prev) => ({ ...prev, farmSize: Number(e.target.value) }))}
            placeholder="0"
            className={errors.farmSize ? "border-red-500" : ""}
          />
          {errors.farmSize && <p className="text-red-500 text-xs mt-1">{errors.farmSize}</p>}
        </div>

        <div>
          <Label htmlFor="location">{language === "hi" ? "स्थान" : "Location"}</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
            placeholder={language === "hi" ? "अपना स्थान दर्ज करें" : "Enter your location"}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="phone">{language === "hi" ? "फोन नंबर" : "Phone Number"}</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder={language === "hi" ? "फोन नंबर दर्ज करें" : "Enter phone number"}
            />
          </div>

          <div>
            <Label htmlFor="email">{language === "hi" ? "ईमेल" : "Email"}</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              placeholder={language === "hi" ? "ईमेल दर्ज करें" : "Enter email"}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="experience">{language === "hi" ? "अनुभव (वर्ष)" : "Experience (years)"}</Label>
          <Input
            id="experience"
            value={formData.experience}
            onChange={(e) => setFormData((prev) => ({ ...prev, experience: e.target.value }))}
            placeholder={language === "hi" ? "कृषि अनुभव दर्ज करें" : "Enter farming experience"}
          />
        </div>

        <div>
          <Label htmlFor="specialization">{language === "hi" ? "विशेषज्ञता" : "Specialization"}</Label>
          <Textarea
            id="specialization"
            value={formData.specialization}
            onChange={(e) => setFormData((prev) => ({ ...prev, specialization: e.target.value }))}
            placeholder={language === "hi" ? "अपनी विशेषज्ञता का वर्णन करें" : "Describe your specialization"}
            rows={3}
          />
        </div>

        <div>
          <Label>{language === "hi" ? "फसलें" : "Crops"}</Label>
          <div className="flex gap-2 mb-2">
            <Input
              value={newCrop}
              onChange={(e) => setNewCrop(e.target.value)}
              placeholder={language === "hi" ? "नई फसल जोड़ें" : "Add new crop"}
              onKeyPress={(e) => e.key === "Enter" && handleAddCrop()}
            />
            <Button onClick={handleAddCrop} size="sm">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.crops.map((crop, index) => (
              <Badge key={index} variant="secondary" className="flex items-center gap-1">
                {crop}
                <button onClick={() => handleRemoveCrop(crop)} className="ml-1 hover:bg-red-100 rounded-full p-0.5">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button onClick={handleSave} className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            {language === "hi" ? "सहेजें" : "Save"}
          </Button>
          <Button onClick={onCancel} variant="outline" className="flex-1 bg-transparent">
            {language === "hi" ? "रद्द करें" : "Cancel"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
