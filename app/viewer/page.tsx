"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Clock, Heart, RotateCcw } from "lucide-react"

export default function ViewerPage() {
  const router = useRouter()
  const [timeLeft, setTimeLeft] = useState(30)
  const [isExpired, setIsExpired] = useState(false)
  const [partnerName] = useState("Alex")

  useEffect(() => {
    if (timeLeft > 0 && !isExpired) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      setIsExpired(true)
    }
  }, [timeLeft, isExpired])

  const goBack = () => {
    router.push("/camera")
  }

  if (isExpired) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <Card className="glass w-full max-w-md p-8 text-center">
          <div className="space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
              <Clock className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Photo Expired</h2>
              <p className="text-white/70">The photo from {partnerName} has disappeared after 30 seconds.</p>
            </div>
            <Button
              onClick={goBack}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Take Another Photo
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={goBack} className="glass text-white hover:bg-white/20 rounded-full p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>

          {/* Timer */}
          <div className="glass px-4 py-2 rounded-full">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-white" />
              <span className="text-white font-mono font-bold">{timeLeft}s</span>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Display */}
      <div className="w-full h-full flex items-center justify-center">
        <div className="relative max-w-full max-h-full">
          <img
            src="/person-taking-selfie.png"
            alt="Received photo"
            className="max-w-full max-h-full object-contain rounded-lg"
          />

          {/* Overlay with sender info */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="glass p-3 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-white">
                  {partnerName[0]}
                </div>
                <div>
                  <p className="text-white font-medium">{partnerName}</p>
                  <p className="text-white/70 text-xs">Just now</p>
                </div>
                <div className="ml-auto">
                  <Heart className="w-5 h-5 text-red-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-linear"
          style={{ width: `${(timeLeft / 30) * 100}%` }}
        />
      </div>
    </div>
  )
}
