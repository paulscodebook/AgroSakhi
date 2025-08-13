"use client"

import { useCallback, useEffect, useState, useRef } from "react"

interface SpeechRecognitionHook {
  isListening: boolean
  transcript: string
  startListening: (language?: string) => void
  stopListening: () => void
  resetTranscript: () => void
  isSupported: boolean
  error: string | null
}

const speechLanguageCodes: Record<string, string> = {
  hi: "hi-IN",
  en: "en-US",
  pa: "hi-IN", // Use Hindi for Punjabi as fallback
  gu: "hi-IN", // Use Hindi for Gujarati as fallback
  ta: "ta-IN",
  te: "te-IN",
  bn: "bn-IN",
  mr: "mr-IN",
}

export function useSpeechRecognition(): SpeechRecognitionHook {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)

  const isSupported =
    typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)

  useEffect(() => {
    if (!isSupported) return

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognitionInstance = new SpeechRecognition()

    recognitionInstance.continuous = false // Changed to false for better results
    recognitionInstance.interimResults = true
    recognitionInstance.maxAlternatives = 1

    recognitionInstance.onstart = () => {
      console.log("Speech recognition started")
      setIsListening(true)
      setError(null)
    }

    recognitionInstance.onresult = (event: any) => {
      let currentTranscript = ""

      for (let i = 0; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript
      }

      console.log("Speech result:", currentTranscript)
      setTranscript(currentTranscript)
    }

    recognitionInstance.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error)
      setError(`Speech recognition error: ${event.error}`)
      setIsListening(false)
    }

    recognitionInstance.onend = () => {
      console.log("Speech recognition ended")
      setIsListening(false)
    }

    recognitionRef.current = recognitionInstance

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [isSupported])

  const startListening = useCallback(
    (language = "hi") => {
      if (!recognitionRef.current || isListening) return

      try {
        setTranscript("")
        setError(null)

        const langCode = speechLanguageCodes[language] || "hi-IN"
        recognitionRef.current.lang = langCode

        console.log("Starting speech recognition with language:", langCode)
        recognitionRef.current.start()
      } catch (err) {
        console.error("Error starting speech recognition:", err)
        setError("Failed to start speech recognition")
      }
    },
    [isListening],
  )

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      console.log("Stopping speech recognition")
      recognitionRef.current.stop()
    }
  }, [isListening])

  const resetTranscript = useCallback(() => {
    setTranscript("")
    setError(null)
  }, [])

  return {
    isListening,
    transcript,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
    error,
  }
}
