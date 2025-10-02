"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Camera, RotateCcw, Send, X, Wifi } from "lucide-react"

export default function CameraPage() {
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(true)
  const [partnerName] = useState("Alex") // Mock partner name

  useEffect(() => {
    startCamera()
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [stream])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
    }
  }

  const capturePhoto = () => {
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
      }
    }
  }

  const sendPhoto = () => {
    if (capturedImage) {
      // Simulate sending photo
      router.push("/viewer")
    }
  }

  const retakePhoto = () => {
    setCapturedImage(null)
  }

  const disconnect = () => {
    router.push("/pair")
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Status Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 glass px-3 py-2 rounded-full">
            <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-400" : "bg-red-400"}`} />
            <span className="text-white text-sm font-medium">
              {isConnected ? `Connected to ${partnerName}` : "Disconnected"}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={disconnect}
            className="glass text-white hover:bg-white/20 rounded-full p-2"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Camera View */}
      <div className="relative w-full h-full">
        {!capturedImage ? (
          <>
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-black">
            <img
              src={capturedImage || "/placeholder.svg"}
              alt="Captured"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        )}

        {/* Camera Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center justify-center gap-8">
            {!capturedImage ? (
              <>
                <div className="w-16 h-16" /> {/* Spacer */}
                <Button
                  onClick={capturePhoto}
                  className="w-20 h-20 rounded-full bg-white hover:bg-gray-200 p-0 pulse-glow"
                >
                  <div className="w-16 h-16 rounded-full border-4 border-black flex items-center justify-center">
                    <Camera className="w-8 h-8 text-black" />
                  </div>
                </Button>
                <div className="w-16 h-16" /> {/* Spacer */}
              </>
            ) : (
              <>
                <Button onClick={retakePhoto} className="w-16 h-16 rounded-full glass text-white hover:bg-white/20">
                  <RotateCcw className="w-6 h-6" />
                </Button>
                <Button
                  onClick={sendPhoto}
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 pulse-glow"
                >
                  <Send className="w-8 h-8 text-white" />
                </Button>
                <div className="w-16 h-16" /> {/* Spacer */}
              </>
            )}
          </div>

          {/* Instructions */}
          <div className="text-center mt-4">
            <p className="text-white/80 text-sm">
              {!capturedImage ? "Tap the camera button to capture a moment" : "Send your photo or retake it"}
            </p>
          </div>
        </div>
      </div>

      {/* Connection Status Card */}
      {!isConnected && (
        <div className="absolute inset-x-4 top-1/2 transform -translate-y-1/2 z-30">
          <Card className="glass p-6 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-red-500/20 flex items-center justify-center">
                <Wifi className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Connection Lost</h3>
                <p className="text-white/70 text-sm">
                  You've been disconnected from {partnerName}. Reconnect to continue sharing.
                </p>
              </div>
              <Button
                onClick={() => router.push("/pair")}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                Reconnect
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
