"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Camera, X, Upload, RotateCcw } from "lucide-react"
import { getTranslation, type Language } from "@/lib/translations"

interface CameraCaptureProps {
  onImageCapture: (imageData: string, file: File) => void
  onClose: () => void
  language: Language
}

export function CameraCapture({ onImageCapture, onClose, language }: CameraCaptureProps) {
  const t = getTranslation(language)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const startCamera = useCallback(async () => {
    try {
      setIsLoading(true)
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, // Use back camera for crop photos
        audio: false,
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
      alert(language === "hi" ? "कैमरा एक्सेस नहीं मिल सका" : "Could not access camera")
    } finally {
      setIsLoading(false)
    }
  }, [language])

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }, [stream])

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext("2d")

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      if (context) {
        context.drawImage(video, 0, 0)
        const imageData = canvas.toDataURL("image/jpeg", 0.8)
        setCapturedImage(imageData)

        // Convert to file
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const file = new File([blob], `crop-image-${Date.now()}.jpg`, { type: "image/jpeg" })
              onImageCapture(imageData, file)
            }
          },
          "image/jpeg",
          0.8,
        )

        stopCamera()
      }
    }
  }, [onImageCapture, stopCamera])

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const imageData = e.target?.result as string
          setCapturedImage(imageData)
          onImageCapture(imageData, file)
        }
        reader.readAsDataURL(file)
      }
    },
    [onImageCapture],
  )

  const retakePhoto = useCallback(() => {
    setCapturedImage(null)
    startCamera()
  }, [startCamera])

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{language === "hi" ? "फसल की तस्वीर लें" : "Capture Crop Image"}</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {!capturedImage ? (
          <div className="space-y-4">
            {!stream ? (
              <div className="space-y-3">
                <Button onClick={startCamera} disabled={isLoading} className="w-full bg-green-600 hover:bg-green-700">
                  <Camera className="w-4 h-4 mr-2" />
                  {isLoading
                    ? language === "hi"
                      ? "कैमरा शुरू हो रहा है..."
                      : "Starting Camera..."
                    : language === "hi"
                      ? "कैमरा खोलें"
                      : "Open Camera"}
                </Button>

                <div className="text-center text-sm text-slate-500">{language === "hi" ? "या" : "or"}</div>

                <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  {language === "hi" ? "गैलरी से चुनें" : "Choose from Gallery"}
                </Button>

                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative bg-black rounded-lg overflow-hidden">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-64 object-cover" />
                </div>

                <div className="flex gap-2">
                  <Button onClick={capturePhoto} className="flex-1 bg-green-600 hover:bg-green-700">
                    <Camera className="w-4 h-4 mr-2" />
                    {language === "hi" ? "तस्वीर लें" : "Capture"}
                  </Button>
                  <Button variant="outline" onClick={stopCamera}>
                    {language === "hi" ? "रद्द करें" : "Cancel"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="relative bg-black rounded-lg overflow-hidden">
              <img src={capturedImage || "/placeholder.svg"} alt="Captured crop" className="w-full h-64 object-cover" />
            </div>

            <Button onClick={retakePhoto} variant="outline" className="w-full bg-transparent">
              <RotateCcw className="w-4 h-4 mr-2" />
              {language === "hi" ? "दोबारा लें" : "Retake"}
            </Button>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  )
}
