"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface SwipeableInputButtonProps {
  onVoiceInput: () => void
  onCameraInput: () => void
  isListening: boolean
  isOnline: boolean
  speechSupported: boolean
  currentLanguage: string
}

export function SwipeableInputButton({
  onVoiceInput,
  onCameraInput,
  isListening,
  isOnline,
  speechSupported,
  currentLanguage,
}: SwipeableInputButtonProps) {
  const [mode, setMode] = useState<"mic" | "camera">("mic")
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const startX = useRef(0)

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX
    setIsDragging(true)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    const currentX = e.touches[0].clientX
    const diff = currentX - startX.current
    setDragOffset(Math.max(-50, Math.min(50, diff)))
  }

  const handleTouchEnd = () => {
    if (Math.abs(dragOffset) > 25) {
      if (dragOffset > 0) {
        setMode("camera")
      } else {
        setMode("mic")
      }
    }
    setIsDragging(false)
    setDragOffset(0)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    startX.current = e.clientX
    setIsDragging(true)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return
    const diff = e.clientX - startX.current
    setDragOffset(Math.max(-50, Math.min(50, diff)))
  }

  const handleMouseUp = () => {
    if (Math.abs(dragOffset) > 25) {
      if (dragOffset > 0) {
        setMode("camera")
      } else {
        setMode("mic")
      }
    }
    setIsDragging(false)
    setDragOffset(0)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [isDragging])

  const handleClick = () => {
    if (mode === "mic") {
      onVoiceInput()
    } else {
      onCameraInput()
    }
  }

  const getModeColor = () => {
    if (mode === "mic") {
      return isListening
        ? "bg-red-500 hover:bg-red-600 animate-pulse shadow-lg scale-110"
        : "bg-green-600 hover:bg-green-700 shadow-md hover:scale-105"
    } else {
      return !isOnline ? "bg-slate-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-md hover:scale-105"
    }
  }

  const getModeIcon = () => {
    if (mode === "mic") {
      return isListening ? "🔴" : "🎤"
    } else {
      return "📷"
    }
  }

  const getModeLabel = () => {
    if (mode === "mic") {
      return currentLanguage === "hi" ? "बोलें" : "Speak"
    } else {
      return currentLanguage === "hi" ? "फोटो" : "Photo"
    }
  }

  const getTitle = () => {
    if (mode === "mic") {
      return currentLanguage === "hi"
        ? isListening
          ? "रिकॉर्डिंग बंद करें"
          : "वॉयस इनपुट शुरू करें"
        : isListening
          ? "Stop recording"
          : "Start voice input"
    } else {
      return currentLanguage === "hi"
        ? !isOnline
          ? "कैमरा के लिए इंटरनेट कनेक्शन आवश्यक है"
          : "फसल की तस्वीर लें"
        : !isOnline
          ? "Internet connection required for camera"
          : "Take crop photo"
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <Button
          ref={buttonRef}
          type="button"
          size="lg"
          onClick={handleClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          disabled={mode === "mic" ? !speechSupported : !isOnline}
          className={`w-24 h-24 rounded-full text-2xl transition-all duration-300 ${getModeColor()} text-white select-none`}
          style={{
            transform: `translateX(${dragOffset}px)`,
          }}
          title={getTitle()}
        >
          {getModeIcon()}
        </Button>

        {/* Mode indicators */}
        <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center">
          <div className={`w-3 h-3 rounded-full ${mode === "mic" ? "bg-green-500" : "bg-gray-300"}`} />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center">
          <div className={`w-3 h-3 rounded-full ${mode === "camera" ? "bg-blue-500" : "bg-gray-300"}`} />
        </div>
      </div>

      <p className="text-xs text-slate-600 mt-2 font-medium">{getModeLabel()}</p>

      {mode === "camera" && !isOnline && (
        <p className="text-xs text-red-500 mt-1">{currentLanguage === "hi" ? "ऑफलाइन" : "Offline"}</p>
      )}

      <div className="flex items-center gap-1 mt-2">
        <div className="text-xs text-slate-400">{currentLanguage === "hi" ? "स्वाइप करें" : "Swipe"}</div>
        <div className="text-xs text-slate-400">←→</div>
      </div>
    </div>
  )
}
