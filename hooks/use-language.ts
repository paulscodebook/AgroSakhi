"use client"

import { useState, useEffect } from "react"
import { type Language, detectLanguage } from "@/lib/translations"

export function useLanguage() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>("en")

  useEffect(() => {
    // Load saved language preference
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("agri-advisor-language") as Language
      if (saved && ["hi", "en", "pa", "gu", "ta", "te", "bn", "mr"].includes(saved)) {
        setCurrentLanguage(saved)
      } else {
        // Try to detect browser language
        const browserLang = navigator.language.toLowerCase()
        if (browserLang.startsWith("hi")) setCurrentLanguage("hi")
        else if (browserLang.startsWith("pa")) setCurrentLanguage("pa")
        else if (browserLang.startsWith("gu")) setCurrentLanguage("gu")
        else if (browserLang.startsWith("ta")) setCurrentLanguage("ta")
        else if (browserLang.startsWith("te")) setCurrentLanguage("te")
        else if (browserLang.startsWith("bn")) setCurrentLanguage("bn")
        else if (browserLang.startsWith("mr")) setCurrentLanguage("mr")
        else setCurrentLanguage("en")
      }
    }
  }, [])

  const changeLanguage = (language: Language) => {
    setCurrentLanguage(language)
    if (typeof window !== "undefined") {
      localStorage.setItem("agri-advisor-language", language)
    }
  }

  const autoDetectLanguage = (text: string) => {
    const detected = detectLanguage(text)
    if (detected !== currentLanguage) {
      // Optionally auto-switch or suggest language change
      return detected
    }
    return currentLanguage
  }

  return {
    currentLanguage,
    changeLanguage,
    autoDetectLanguage,
  }
}
