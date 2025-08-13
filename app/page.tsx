"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wifi, WifiOff, MapPin, Clock, BookOpen, Camera, BarChart3, Users, Mic, Volume2 } from "lucide-react"
import { LanguageSelector } from "@/components/language-selector"
import { WeatherCard } from "@/components/weather-card"
import { CropInfoCard } from "@/components/crop-info-card"
import { KnowledgeCard } from "@/components/knowledge-card"
import { CameraCapture } from "@/components/camera-capture"
import { FarmerDashboard } from "@/components/farmer-dashboard"
import { FarmerCommunity } from "@/components/farmer-community"
import { useLanguage } from "@/hooks/use-language"
import { useOffline } from "@/hooks/use-offline"
import { useSpeechRecognition } from "@/hooks/use-speech-recognition"
import { useLocation } from "@/hooks/use-location"
import { getTranslation, type Language } from "@/lib/translations"
import { offlineStorage } from "@/lib/offline-storage"
import { getOfflineResponse } from "@/lib/offline-responses"
import { searchKnowledgeBase, getSeasonalRecommendations } from "@/lib/knowledge-base"
import { cropDiseaseDetector, type DiseaseDetectionResult } from "@/lib/disease-detection"
import { agroBlockchain } from "@/lib/blockchain"
import type { WeatherData, CropData } from "@/lib/weather-api"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
  language: Language
  weatherData?: WeatherData
  cropData?: CropData
  knowledgeData?: any[]
  diseaseData?: DiseaseDetectionResult
  imageData?: string
  isOffline?: boolean
}

export default function AgroSakhiPage() {
  const { currentLanguage, changeLanguage, autoDetectLanguage } = useLanguage()
  const { isOnline, pendingSync, addToOfflineQueue } = useOffline()
  const location = useLocation()
  const t = getTranslation(currentLanguage)

  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [currentTab, setCurrentTab] = useState("chat")
  const [isProcessingImage, setIsProcessingImage] = useState(false)
  const [showTextInput, setShowTextInput] = useState(false)
  const [voicePrompts, setVoicePrompts] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)
  const lastLanguageRef = useRef(currentLanguage)
  const hasInitializedMessages = useRef(false)

  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    resetTranscript,
    isSupported: speechSupported,
    error: speechError,
  } = useSpeechRecognition()

  const userLocation = location.loading
    ? currentLanguage === "hi"
      ? "स्थान खोजा जा रहा है..."
      : "Finding location..."
    : location.error
      ? "Delhi"
      : location.displayName || location.city || `${location.latitude.toFixed(2)}, ${location.longitude.toFixed(2)}`

  const farmerData = {
    name: currentLanguage === "hi" ? "राम कुमार" : "Ram Kumar",
    farmSize: 5.5,
    location: userLocation,
    crops: ["Rice", "Wheat", "Cotton"],
    totalEarnings: 125000,
    consultations: 47,
    successRate: 89,
    experience: 8,
    reputation: 650,
    verified: true,
  }

  useEffect(() => {
    // One-time initialization
    if (!isInitialized) {
      // Register service worker
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            console.log("SW registered:", registration)
          })
          .catch((error) => {
            console.log("SW registration failed:", error)
          })
      }

      loadOfflineMessages()
      setIsInitialized(true)
    }
  }, [isInitialized])

  useEffect(() => {
    if (isInitialized && (!hasInitializedMessages.current || lastLanguageRef.current !== currentLanguage)) {
      const currentMonth = new Date().getMonth() + 1
      const seasonalRec = getSeasonalRecommendations(currentMonth)

      setMessages([
        {
          id: "1",
          content:
            currentLanguage === "hi"
              ? "नमस्कार! मैं अग्रोसखी हूं, आपका AI कृषि सलाहकार। मैं आपकी खेती में मदद करने के लिए यहां हूँ।"
              : "Hello! I'm AgroSakhi, your AI agricultural advisor. I'm here to help you with your farming needs.",
          sender: "ai",
          timestamp: new Date(),
          language: currentLanguage,
        },
        {
          id: "2",
          content:
            currentLanguage === "hi"
              ? `इस महीने ${seasonalRec.season} सीजन है। मुख्य गतिविधियां: ${seasonalRec.activities.slice(0, 2).join(", ")}`
              : `This month is ${seasonalRec.season} season. Main activities: ${seasonalRec.activities.slice(0, 2).join(", ")}`,
          sender: "ai",
          timestamp: new Date(),
          language: currentLanguage,
        },
      ])

      hasInitializedMessages.current = true
      lastLanguageRef.current = currentLanguage
    }
  }, [isInitialized, currentLanguage])

  const loadOfflineMessages = useCallback(async () => {
    try {
      const offlineMessages = await offlineStorage.getMessages()
      if (offlineMessages.length > 0) {
        const convertedMessages: Message[] = offlineMessages.map((msg) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }))
        setMessages((prev) => [...prev, ...convertedMessages])
      }
    } catch (error) {
      console.error("Failed to load offline messages:", error)
    }
  }, [])

  const quickQuestions = [
    { key: "weather", category: "weather" },
    { key: "crops", category: "crops" },
    { key: "disease", category: "disease" },
    { key: "finance", category: "finance" },
    { key: "pests", category: "pests" },
    { key: "soil", category: "soil" },
  ]

  const getQuickQuestionText = (key: string) => {
    switch (key) {
      case "weather":
        return currentLanguage === "hi" ? "मौसम अपडेट" : "Weather Updates"
      case "crops":
        return currentLanguage === "hi" ? "फसल सलाह" : "Crop Advice"
      case "disease":
        return currentLanguage === "hi" ? "बीमारी पहचान" : "Disease Detection"
      case "finance":
        return currentLanguage === "hi" ? "वित्तीय सहायता" : "Financial Help"
      case "pests":
        return currentLanguage === "hi" ? "कीट नियंत्रण" : "Pest Control"
      case "soil":
        return currentLanguage === "hi" ? "मिट्टी स्वास्थ्य" : "Soil Health"
      default:
        return ""
    }
  }

  const handleImageCapture = async (imageData: string, file: File) => {
    setShowCamera(false)
    setIsProcessingImage(true)

    const userMessage: Message = {
      id: Date.now().toString(),
      content: currentLanguage === "hi" ? "फसल की तस्वीर भेजी गई" : "Crop image uploaded",
      sender: "user",
      timestamp: new Date(),
      language: currentLanguage,
      imageData: imageData,
    }

    setMessages((prev) => [...prev, userMessage])

    try {
      // Detect disease from image
      const diseaseResult = await cropDiseaseDetector.detectDisease(imageData, "rice")

      // Record on blockchain
      await agroBlockchain.addRecord("farmer_001", "disease_detection", {
        imageHash: imageData.substring(0, 50),
        result: diseaseResult,
        timestamp: Date.now(),
      })

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content:
          currentLanguage === "hi"
            ? `मैंने आपकी फसल की तस्वीर का विश्लेषण किया है। ${diseaseResult.confidence > 0.8 ? "उच्च" : "मध्यम"} विश्वसनीयता के साथ ${diseaseResult.disease} की पहचान की गई है।`
            : `I've analyzed your crop image. Detected ${diseaseResult.disease} with ${diseaseResult.confidence > 0.8 ? "high" : "medium"} confidence.`,
        sender: "ai",
        timestamp: new Date(),
        language: currentLanguage,
        diseaseData: diseaseResult,
      }

      setMessages((prev) => [...prev, aiResponse])
    } catch (error) {
      console.error("Disease detection failed:", error)
    } finally {
      setIsProcessingImage(false)
    }
  }

  const fetchWeatherData = async (location: string): Promise<WeatherData | null> => {
    try {
      // Try to get cached data first
      const cachedData = await offlineStorage.getCachedWeatherData(location)
      if (cachedData) {
        return cachedData
      }

      if (!isOnline) {
        return null
      }

      const response = await fetch(`/api/weather?location=${encodeURIComponent(location)}`)
      if (response.ok) {
        const data = await response.json()
        // Cache the data
        await offlineStorage.cacheWeatherData(location, data)
        return data
      }
    } catch (error) {
      console.error("Failed to fetch weather data:", error)
      // Add to offline queue for retry
      await addToOfflineQueue({
        type: "weather_request",
        location: location,
      })
    }
    return null
  }

  const fetchCropData = async (cropName: string): Promise<CropData | null> => {
    try {
      // Try to get cached data first
      const cachedData = await offlineStorage.getCachedCropData(cropName)
      if (cachedData) {
        return cachedData
      }

      if (!isOnline) {
        return null
      }

      const response = await fetch(`/api/crops?crop=${encodeURIComponent(cropName)}`)
      if (response.ok) {
        const data = await response.json()
        // Cache the data
        await offlineStorage.cacheCropData(cropName, data)
        return data
      }
    } catch (error) {
      console.error("Failed to fetch crop data:", error)
    }
    return null
  }

  const fetchRealWorldData = async (query: string, type: string, location?: string): Promise<string | null> => {
    try {
      if (!isOnline) return null

      const response = await fetch("/api/perplexity", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type,
          query,
          location: location || userLocation,
          crop: extractCropFromQuery(query),
          symptoms: extractSymptomsFromQuery(query),
        }),
      })

      if (response.ok) {
        const data = await response.json()
        return data.success ? data.data : null
      }
    } catch (error) {
      console.error("Failed to fetch real-world data:", error)
    }
    return null
  }

  const extractCropFromQuery = (query: string): string => {
    const crops = ["rice", "wheat", "cotton", "sugarcane", "धान", "गेहूं", "कपास", "गन्ना"]
    const found = crops.find((crop) => query.toLowerCase().includes(crop.toLowerCase()))
    return found || ""
  }

  const extractSymptomsFromQuery = (query: string): string => {
    const symptoms = ["yellow", "brown", "spots", "wilting", "पीला", "भूरा", "धब्बे", "मुरझाना"]
    const foundSymptoms = symptoms.filter((symptom) => query.toLowerCase().includes(symptom.toLowerCase()))
    return foundSymptoms.join(", ")
  }

  const speakMessage = (content: string) => {
    if ("speechSynthesis" in window) {
      // Stop any ongoing speech
      speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(content)
      utterance.lang = currentLanguage === "hi" ? "hi-IN" : "en-US"
      utterance.rate = 0.9
      utterance.pitch = 1
      speechSynthesis.speak(utterance)
    }
  }

  const handleSendMessage = useCallback(async () => {
    if (!inputValue.trim() && !transcript) return

    // Voice feedback for message sent
    if (voicePrompts && "speechSynthesis" in window) {
      const message = currentLanguage === "hi" ? "संदेश भेजा गया" : "Message sent"
      const utterance = new SpeechSynthesisUtterance(message)
      utterance.lang = currentLanguage === "hi" ? "hi-IN" : "en-US"
      speechSynthesis.speak(utterance)
    }

    // Stop listening if currently active
    if (isListening) {
      stopListening()
    }

    const detectedLang = autoDetectLanguage(inputValue || transcript)
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue || transcript,
      sender: "user",
      timestamp: new Date(),
      language: detectedLang,
    }

    setMessages((prev) => [...prev, userMessage])

    // Save message to offline storage
    await offlineStorage.saveMessage({
      ...userMessage,
      synced: isOnline,
    })

    const query = (inputValue || transcript).toLowerCase()
    setInputValue("")
    resetTranscript() // Clear speech transcript
    setIsTyping(true)

    // Enhanced response handling with real-world data
    setTimeout(async () => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: "",
        sender: "ai",
        timestamp: new Date(),
        language: currentLanguage,
        isOffline: !isOnline,
      }

      let useRealWorldData = false

      const needsRealTimeData =
        query.includes("current") ||
        query.includes("latest") ||
        query.includes("today") ||
        query.includes("price") ||
        query.includes("market") ||
        query.includes("news") ||
        query.includes("वर्तमान") ||
        query.includes("आज") ||
        query.includes("कीमत") ||
        query.includes("बाजार")

      // Try to get real-world data first if online and needed
      if (isOnline && needsRealTimeData) {
        let realWorldResponse = null

        if (query.includes("price") || query.includes("market") || query.includes("कीमत") || query.includes("बाजार")) {
          realWorldResponse = await fetchRealWorldData(query, "market_prices", userLocation)
          useRealWorldData = true
        } else if (query.includes("weather") || query.includes("मौसम")) {
          realWorldResponse = await fetchRealWorldData(query, "weather_insights", userLocation)
          useRealWorldData = true
        } else if (query.includes("disease") || query.includes("बीमारी") || query.includes("रोग")) {
          realWorldResponse = await fetchRealWorldData(query, "disease_info", userLocation)
          useRealWorldData = true
        } else if (query.includes("seasonal") || query.includes("season") || query.includes("मौसमी")) {
          realWorldResponse = await fetchRealWorldData(query, "seasonal_advice", userLocation)
          useRealWorldData = true
        } else {
          realWorldResponse = await fetchRealWorldData(query, "general", userLocation)
          useRealWorldData = true
        }

        if (realWorldResponse) {
          aiResponse.content = realWorldResponse
          aiResponse.isOffline = false
        }
      }

      // Fallback to existing logic if no real-world data
      if (!aiResponse.content) {
        // Search knowledge base first
        const knowledgeResults = searchKnowledgeBase(query, currentLanguage)

        if (knowledgeResults.length > 0) {
          aiResponse.knowledgeData = knowledgeResults

          // Generate contextual response based on knowledge type
          const topResult = knowledgeResults[0]
          if (topResult.type === "crop") {
            aiResponse.content =
              currentLanguage === "hi"
                ? `${topResult.data.name} - ${topResult.data.season} की फसल है।`
                : `${topResult.data.name} - ${topResult.data.season} crop.`
          } else if (topResult.type === "disease") {
            aiResponse.content =
              currentLanguage === "hi"
                ? `${topResult.data.name} रोग - ${topResult.data.cropName} में होता है।`
                : `${topResult.data.name} disease in ${topResult.data.cropName}.`
          } else if (topResult.type === "scheme") {
            aiResponse.content =
              currentLanguage === "hi"
                ? `${topResult.data.name} योजना की जानकारी।`
                : `${topResult.data.name} scheme info.`
          }
        }

        // Try offline response if no knowledge base results
        if (!aiResponse.content && !isOnline) {
          const offlineResponse = getOfflineResponse(query, currentLanguage)
          if (offlineResponse) {
            aiResponse.content = offlineResponse
          } else {
            aiResponse.content =
              currentLanguage === "hi" ? "इंटरनेट नहीं है। कनेक्शन आने पर मदद करूंगा।" : "No internet. Will help when connected."
          }
        }

        // Online responses with API data fetching (existing weather/crop logic)
        if (isOnline && !aiResponse.content) {
          if (query.includes("weather") || query.includes("मौसम") || query.includes("हवामान")) {
            const weatherData = await fetchWeatherData(userLocation)
            if (weatherData) {
              aiResponse.weatherData = weatherData
              aiResponse.content =
                currentLanguage === "hi"
                  ? `${userLocation} - ${weatherData.temperature}°C, ${weatherData.condition}`
                  : `${userLocation} - ${weatherData.temperature}°C, ${weatherData.condition}`
            }
          } else if (query.includes("rice") || query.includes("धान") || query.includes("चावल")) {
            const cropData = await fetchCropData("rice")
            if (cropData) {
              aiResponse.cropData = cropData
              aiResponse.content =
                currentLanguage === "hi"
                  ? `धान - खरीफ फसल, ${cropData.sowingTime} में बोएं।`
                  : `Rice - Kharif crop, sow in ${cropData.sowingTime}.`
            }
          } else if (query.includes("wheat") || query.includes("गेहूं")) {
            const cropData = await fetchCropData("wheat")
            if (cropData) {
              aiResponse.cropData = cropData
              aiResponse.content =
                currentLanguage === "hi"
                  ? `गेहूं - रबी फसल, ${cropData.sowingTime} में बोएं।`
                  : `Wheat - Rabi crop, sow in ${cropData.sowingTime}.`
            }
          }

          // Default response if no specific data found
          const responses = {
            hi: "समझ गया। बेहतर सलाह तैयार कर रहा हूं।",
            en: "Got it. Preparing better advice.",
            pa: "ਸਮਝ ਗਿਆ। ਬਿਹਤਰ ਸਲਾਹ ਤਿਆਰ ਕਰ ਰਿਹਾ ਹਾਂ।",
            gu: "સમજાયું. વધુ સારી સલાહ તૈયાર કરી રહ્યો છું.",
            ta: "புரிந்தது. சிறந்த ஆலோசனை தயாரிக்கிறேன்.",
            te: "అర్థమైంది. మంచి సలహా తయారు చేస్తున్నాను.",
            bn: "বুঝেছি। ভাল পরামর্শ তৈরি করছি।",
            mr: "समजले. चांगला सल्ला तयार करत आहे।",
          }
          aiResponse.content = responses[currentLanguage] || responses.en
        }
      }

      // Save AI response to offline storage
      await offlineStorage.saveMessage({
        ...aiResponse,
        synced: isOnline,
      })

      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 2000)
  }, [
    inputValue,
    currentLanguage,
    isOnline,
    userLocation,
    voicePrompts,
    isListening,
    stopListening,
    resetTranscript,
    autoDetectLanguage,
    transcript,
  ])

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening()
      resetTranscript() // Clear transcription when stopping recording (red button clicked)
      if (voicePrompts && "speechSynthesis" in window) {
        const message = currentLanguage === "hi" ? "रिकॉर्डिंग बंद" : "Recording stopped"
        const utterance = new SpeechSynthesisUtterance(message)
        utterance.lang = currentLanguage === "hi" ? "hi-IN" : "en-US"
        speechSynthesis.speak(utterance)
      }
    } else {
      // Request microphone permission first
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ audio: true })
          .then(() => {
            resetTranscript()
            setInputValue("") // Clear input when starting new recording
            console.log("Starting speech recognition with language:", currentLanguage)

            if (voicePrompts && "speechSynthesis" in window) {
              const message = currentLanguage === "hi" ? "बोलिए, मैं सुन रहा हूं" : "Speak now, I'm listening"
              const utterance = new SpeechSynthesisUtterance(message)
              utterance.lang = currentLanguage === "hi" ? "hi-IN" : "en-US"

              utterance.onend = () => {
                // Delay speech recognition start to ensure announcement is complete
                setTimeout(() => {
                  startListening(currentLanguage)
                }, 500)
              }

              speechSynthesis.speak(utterance)
            } else {
              // If no voice prompts, start immediately
              startListening(currentLanguage)
            }
          })
          .catch((err) => {
            console.error("Microphone permission denied:", err)
            if (voicePrompts && "speechSynthesis" in window) {
              const message = currentLanguage === "hi" ? "माइक्रोफोन की अनुमति दें" : "Please allow microphone access"
              const utterance = new SpeechSynthesisUtterance(message)
              utterance.lang = currentLanguage === "hi" ? "hi-IN" : "en-US"
              speechSynthesis.speak(utterance)
            }
          })
      } else {
        resetTranscript()
        setInputValue("")
        console.log("Starting speech recognition with language:", currentLanguage)
        startListening(currentLanguage)
      }
    }
  }

  const handleQuickQuestion = async (questionKey: string) => {
    if (questionKey === "weather") {
      setInputValue(currentLanguage === "hi" ? "मौसम की जानकारी दें" : "Show weather information")
      setTimeout(() => {
        handleSendMessage()
      }, 100)
    } else if (questionKey === "crops") {
      setInputValue(currentLanguage === "hi" ? "धान की खेती के बारे में बताएं" : "Tell me about rice cultivation")
      setTimeout(() => {
        handleSendMessage()
      }, 100)
    } else if (questionKey === "disease") {
      setShowCamera(true)
    } else {
      setInputValue(getQuickQuestionText(questionKey))
      setTimeout(() => {
        handleSendMessage()
      }, 100)
    }
  }

  const handleCameraInput = () => {
    if (!isOnline) {
      alert(currentLanguage === "hi" ? "कैमरा के लिए इंटरनेट कनेक्शन आवश्यक है" : "Internet connection required for camera")
      return
    }
    setCurrentTab("camera")
  }

  useEffect(() => {
    // Don't automatically set transcript to input value
    // if (transcript.trim()) {
    //   setInputValue(transcript)
    // }
  }, [transcript])

  useEffect(() => {
    if (typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      const langMap = {
        hi: "hi-IN",
        en: "en-US",
        pa: "pa-IN",
        gu: "gu-IN",
        ta: "ta-IN",
        te: "te-IN",
        bn: "bn-IN",
        mr: "mr-IN",
      }

      // Only log when language changes for speech recognition
      if (lastLanguageRef.current !== currentLanguage) {
        console.log(`Speech recognition language updated to: ${langMap[currentLanguage] || "hi-IN"}`)
      }
    }
  }, [currentLanguage])

  useEffect(() => {
    if (transcript.trim()) {
      console.log("Transcript updated:", transcript, "Language:", currentLanguage)
    }
  }, [transcript, currentLanguage])

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* ... existing header code ... */}
      <header className="bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg">
        <div className="p-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-xl">🌾</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">AgroSakhi</h1>
                <p className="text-green-100 text-sm">
                  {currentLanguage === "hi" ? "आपका AI कृषि सलाहकार" : "Your AI Agricultural Advisor"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                disabled={location.loading}
                title={location.error ? location.error : "Current location"}
              >
                <MapPin className={`w-4 h-4 mr-1 ${location.loading ? "animate-pulse" : ""}`} />
                <span className="hidden sm:inline text-xs max-w-24 truncate">
                  {location.loading
                    ? currentLanguage === "hi"
                      ? "खोज रहे हैं..."
                      : "Finding..."
                    : location.city || userLocation}
                </span>
              </Button>

              <LanguageSelector currentLanguage={currentLanguage} onLanguageChange={changeLanguage} />

              <div className="flex items-center gap-1">
                {isOnline ? <Wifi className="w-4 h-4 text-green-300" /> : <WifiOff className="w-4 h-4 text-red-300" />}
                <span className="text-xs hidden sm:inline">{isOnline ? "Online" : "Offline"}</span>
              </div>

              {pendingSync > 0 && (
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-yellow-300" />
                  <span className="text-xs">{pendingSync}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20">
          <div className="max-w-4xl mx-auto">
            <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-transparent border-none h-12">
                <TabsTrigger
                  value="chat"
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  {currentLanguage === "hi" ? "चैट" : "Chat"}
                </TabsTrigger>
                <TabsTrigger
                  value="community"
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white"
                >
                  <Users className="w-4 h-4 mr-2" />
                  {currentLanguage === "hi" ? "समुदाय" : "Community"}
                </TabsTrigger>
                <TabsTrigger
                  value="dashboard"
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  {currentLanguage === "hi" ? "डैशबोर्ड" : "Dashboard"}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </header>

      {/* ... existing tabs content ... */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="h-full">
          <TabsContent value="chat" className="h-full m-0 flex flex-col">
            {/* ... existing quick questions and messages display ... */}
            <div className="p-4 bg-white border-b">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-sm font-medium text-slate-600 mb-3">
                  {currentLanguage === "hi" ? "त्वरित प्रश्न" : "Quick Questions"}
                </h2>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (question.key === "disease") {
                          setShowCamera(true)
                        } else {
                          const questionText =
                            {
                              weather: currentLanguage === "hi" ? "मौसम की जानकारी दें" : "Show weather information",
                              crops:
                                currentLanguage === "hi" ? "धान की खेती के बारे में बताएं" : "Tell me about rice cultivation",
                              finance: currentLanguage === "hi" ? "वित्तीय सहायता चाहिए" : "Need financial help",
                              pests: currentLanguage === "hi" ? "कीट नियंत्रण की जानकारी" : "Pest control information",
                              soil: currentLanguage === "hi" ? "मिट्टी की जांच कैसे करें" : "How to test soil health",
                            }[question.key] || ""
                          setInputValue(questionText)
                          // Automatically send the message
                          setTimeout(() => {
                            handleSendMessage()
                          }, 100)
                        }
                      }}
                      className="whitespace-nowrap flex-shrink-0 border-green-200 text-green-700 hover:bg-green-50"
                    >
                      {question.key === "disease" && <Camera className="w-4 h-4 mr-1" />}
                      {getQuickQuestionText(question.key)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="space-y-3">
                  <div className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                    <Card
                      className={`max-w-xs sm:max-w-md ${
                        message.sender === "user"
                          ? "bg-green-600 text-white border-green-600"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <CardContent className="p-3">
                        {message.imageData && (
                          <div className="mb-2">
                            <img
                              src={message.imageData || "/placeholder.svg"}
                              alt="Crop"
                              className="w-full h-32 object-cover rounded"
                            />
                          </div>
                        )}
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <div
                          className={`flex items-center justify-between mt-2 text-xs ${message.sender === "user" ? "text-green-100" : "text-slate-500"}`}
                        >
                          <div className="flex items-center gap-2">
                            <span>
                              {message.timestamp.toLocaleTimeString("hi-IN", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                            {message.sender === "ai" && message.content && (
                              <button
                                onClick={() => speakMessage(message.content)}
                                className="p-1 hover:bg-slate-100 rounded transition-colors"
                                title={currentLanguage === "hi" ? "सुनें" : "Listen"}
                              >
                                <Volume2 className="w-3 h-3 text-slate-600 hover:text-slate-800" />
                              </button>
                            )}
                          </div>
                          {message.isOffline && (
                            <Badge variant="secondary" className="text-xs">
                              {currentLanguage === "hi" ? "ऑफलाइन" : "Offline"}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {message.diseaseData && (
                    <div className="flex justify-start">
                      <Card className="max-w-2xl border-orange-200">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="p-2 bg-orange-100 rounded-lg">
                              <Camera className="w-5 h-5 text-orange-600" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-orange-800">
                                {currentLanguage === "hi" ? "बीमारी की पहचान" : "Disease Detection"}
                              </h3>
                              <p className="text-sm text-orange-600">
                                {Math.round(message.diseaseData.confidence * 100)}%{" "}
                                {currentLanguage === "hi" ? "विश्वसनीयता" : "Confidence"}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <h4 className="font-medium text-slate-800 mb-1">
                                {currentLanguage === "hi" ? "पहचानी गई बीमारी:" : "Detected Disease:"}
                              </h4>
                              <p className="text-slate-600">{message.diseaseData.disease}</p>
                              <Badge
                                variant={
                                  message.diseaseData.severity === "high"
                                    ? "destructive"
                                    : message.diseaseData.severity === "medium"
                                      ? "default"
                                      : "secondary"
                                }
                                className="mt-1"
                              >
                                {message.diseaseData.severity === "high"
                                  ? currentLanguage === "hi"
                                    ? "गंभीर"
                                    : "High"
                                  : message.diseaseData.severity === "medium"
                                    ? currentLanguage === "hi"
                                      ? "मध्यम"
                                      : "Medium"
                                    : currentLanguage === "hi"
                                      ? "कम"
                                      : "Low"}{" "}
                                {currentLanguage === "hi" ? "गंभीरता" : "Severity"}
                              </Badge>
                            </div>

                            <div>
                              <h4 className="font-medium text-slate-800 mb-1">
                                {currentLanguage === "hi" ? "उपचार:" : "Treatment:"}
                              </h4>
                              <ul className="text-sm text-slate-600 space-y-1">
                                {message.diseaseData.treatment.map((treatment, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-green-600 mt-1">•</span>
                                    {treatment}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-medium text-slate-800 mb-1">
                                {currentLanguage === "hi" ? "रोकथाम:" : "Prevention:"}
                              </h4>
                              <ul className="text-sm text-slate-600 space-y-1">
                                {message.diseaseData.prevention.map((prevention, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-blue-600 mt-1">•</span>
                                    {prevention}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {message.knowledgeData && message.knowledgeData.length > 0 && (
                    <div className="flex justify-start">
                      <div className="max-w-4xl space-y-3">
                        {message.knowledgeData.map((knowledge, index) => (
                          <KnowledgeCard
                            key={index}
                            data={knowledge.data}
                            type={knowledge.type}
                            language={currentLanguage}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {message.weatherData && (
                    <div className="flex justify-start">
                      <div className="max-w-2xl">
                        <WeatherCard weatherData={message.weatherData} language={currentLanguage} />
                      </div>
                    </div>
                  )}

                  {message.cropData && (
                    <div className="flex justify-start">
                      <div className="max-w-2xl">
                        <CropInfoCard cropData={message.cropData} language={currentLanguage} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Transcription display below chat messages as temporary muted chat box */}
            {transcript && (
              <div className="flex justify-end">
                <Card className="max-w-xs sm:max-w-md bg-gray-50 border-gray-200 border-dashed opacity-75">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Mic className="w-3 h-3 text-gray-500" />
                      <span className="text-xs font-medium text-gray-600">
                        {currentLanguage === "hi" ? "सुना जा रहा है..." : "Listening..."}
                      </span>
                      <span className="text-xs text-gray-400 ml-auto">
                        {currentLanguage === "hi" ? "हिंदी" : currentLanguage.toUpperCase()}
                      </span>
                    </div>
                    <p
                      className="text-gray-700 text-sm leading-relaxed italic"
                      dir={currentLanguage === "hi" ? "ltr" : "ltr"}
                    >
                      {transcript}
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="border-t bg-white p-6">
              <div className="max-w-4xl mx-auto">
                {/* Apple-Inspired Voice-First Interface */}
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    {currentLanguage === "hi" ? "अपना सवाल बोलें या फोटो लें" : "Speak Your Question or Take Photo"}
                  </h3>
                  <p className="text-sm text-slate-600 mb-6">
                    {currentLanguage === "hi"
                      ? "माइक दबाकर बोलें या कैमरा से फसल की तस्वीर लें"
                      : "Press mic to speak or use camera to capture crop photos"}
                  </p>

                  {/* Apple-style Camera Interface */}
                  <div className="flex items-center justify-center gap-8 mb-6">
                    {/* Camera Button (Left) */}
                    <div className="flex flex-col items-center">
                      <Button
                        onClick={() => setShowCamera(true)}
                        disabled={!isOnline}
                        className={`w-16 h-16 rounded-full border-4 transition-all duration-200 ${
                          !isOnline
                            ? "bg-gray-300 border-gray-400 cursor-not-allowed"
                            : "bg-white border-gray-300 hover:border-green-500 hover:bg-green-50 active:scale-95"
                        }`}
                        variant="ghost"
                      >
                        <Camera className={`w-8 h-8 ${!isOnline ? "text-gray-500" : "text-gray-700"}`} />
                      </Button>
                      <span className="text-xs text-slate-600 mt-2">
                        {currentLanguage === "hi" ? "कैमरा" : "Camera"}
                      </span>
                      {!isOnline && (
                        <span className="text-xs text-red-500 mt-1">
                          {currentLanguage === "hi" ? "ऑफलाइन" : "Offline"}
                        </span>
                      )}
                    </div>

                    {/* Main Voice Button (Center) */}
                    <div className="flex flex-col items-center">
                      <Button
                        onClick={handleVoiceToggle}
                        disabled={!speechSupported}
                        className={`w-20 h-20 rounded-full border-4 transition-all duration-500 ease-in-out transform ${
                          isListening
                            ? "bg-red-500 border-red-600 hover:bg-red-600 animate-pulse scale-105"
                            : !speechSupported
                              ? "bg-gray-300 border-gray-400 cursor-not-allowed"
                              : "bg-green-500 border-green-600 hover:bg-green-600 active:scale-95 hover:scale-105"
                        }`}
                        variant="ghost"
                      >
                        <div
                          className={`w-10 h-10 rounded-full bg-white flex items-center justify-center transition-all duration-500 ease-in-out`}
                        >
                          <div
                            className={`w-6 h-6 rounded-full transition-all duration-500 ease-in-out ${
                              isListening ? "bg-red-500 animate-pulse" : "bg-green-500"
                            }`}
                          />
                        </div>
                      </Button>
                      <span
                        className={`text-sm font-medium mt-2 transition-colors duration-300 ${
                          isListening ? "text-red-600" : "text-slate-700"
                        }`}
                      >
                        {isListening
                          ? currentLanguage === "hi"
                            ? "सुन रहा है..."
                            : "Listening..."
                          : currentLanguage === "hi"
                            ? "बोलें"
                            : "Speak"}
                      </span>
                      {!speechSupported && (
                        <span className="text-xs text-red-500 mt-1">
                          {currentLanguage === "hi" ? "समर्थित नहीं" : "Not supported"}
                        </span>
                      )}
                    </div>

                    {/* Send Button (Right) */}
                    <div className="flex flex-col items-center">
                      <Button
                        onClick={() => {
                          if (transcript && !inputValue.trim()) {
                            setInputValue(transcript)
                            resetTranscript()
                            setTimeout(() => handleSendMessage(), 100)
                          } else {
                            handleSendMessage()
                          }
                        }}
                        disabled={(!inputValue.trim() && !transcript) || isTyping}
                        className={`w-16 h-16 rounded-full border-4 transition-all duration-200 ${
                          (!inputValue.trim() && !transcript) || isTyping
                            ? "bg-gray-300 border-gray-400 cursor-not-allowed"
                            : transcript && !inputValue.trim()
                              ? "bg-blue-500 border-blue-600 hover:bg-blue-600 active:scale-95 shadow-lg shadow-blue-400/50 animate-pulse"
                              : "bg-blue-500 border-blue-600 hover:bg-blue-600 active:scale-95"
                        }`}
                        variant="ghost"
                      >
                        <div className="text-white text-2xl">→</div>
                      </Button>
                      <span className="text-xs text-slate-600 mt-2">{currentLanguage === "hi" ? "भेजें" : "Send"}</span>
                    </div>
                  </div>

                  {/* Voice Recording Status */}
                  {isListening && (
                    <div className="mb-4 flex flex-col items-center gap-2">
                      <div className="flex items-center gap-2 text-red-600">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-lg font-medium">
                          {currentLanguage === "hi" ? "सुन रहा है..." : "Listening..."}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">
                        {currentLanguage === "hi" ? `हिंदी में बोलें` : `Speaking in ${currentLanguage.toUpperCase()}`}
                      </div>
                    </div>
                  )}

                  {/* Keyboard Toggle */}
                  {!showTextInput && (
                    <div className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowTextInput(true)}
                        className="text-sm text-blue-600 hover:text-blue-800 underline"
                      >
                        {currentLanguage === "hi" ? "कीबोर्ड का उपयोग करें" : "Use keyboard"}
                      </Button>
                    </div>
                  )}

                  {/* Text Input (Secondary Option) */}
                  {showTextInput && (
                    <div className="mt-4 p-4 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
                      <div className="flex items-end gap-3">
                        <div className="flex-1">
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            {currentLanguage === "hi" ? "या यहाँ टाइप करें:" : "Or type here:"}
                          </label>
                          <textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault()
                                handleSendMessage()
                              }
                            }}
                            placeholder={
                              currentLanguage === "hi" ? "अपना सवाल यहाँ लिखें..." : "Type your question here..."
                            }
                            className="w-full p-4 border-2 border-slate-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                            rows={2}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ... existing community and dashboard tabs ... */}
          <TabsContent value="community" className="h-full m-0 overflow-y-auto p-4">
            <div className="max-w-4xl mx-auto">
              <FarmerCommunity language={currentLanguage} currentFarmer={farmerData} />
            </div>
          </TabsContent>

          <TabsContent value="dashboard" className="h-full m-0 overflow-y-auto p-4">
            <div className="max-w-6xl mx-auto">
              <FarmerDashboard language={currentLanguage} farmerData={farmerData} />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {showCamera && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <CameraCapture
            onImageCapture={handleImageCapture}
            onClose={() => setShowCamera(false)}
            language={currentLanguage}
          />
        </div>
      )}

      {/* Speech Recognition Error Display */}
      {speechError && (
        <span className="text-xs text-red-500 mt-1 max-w-20 text-center">
          {speechError.includes("not-allowed")
            ? currentLanguage === "hi"
              ? "माइक अनुमति दें"
              : "Allow mic access"
            : currentLanguage === "hi"
              ? "त्रुटि"
              : "Error"}
        </span>
      )}
    </div>
  )
}
