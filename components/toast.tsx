"use client"

import { useState, useEffect } from "react"
import { X, Check, AlertCircle, Info } from "lucide-react"

interface ToastProps {
  message: string
  type?: "success" | "error" | "info"
  duration?: number
  onClose: () => void
}

export function Toast({ message, type = "info", duration = 3000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300) // Wait for animation to complete
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const icons = {
    success: Check,
    error: AlertCircle,
    info: Info,
  }

  const colors = {
    success: "from-green-500 to-green-600",
    error: "from-red-500 to-red-600",
    info: "from-primary to-secondary",
  }

  const Icon = icons[type]

  return (
    <div
      className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
        isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
      }`}
    >
      <div className={`glass p-4 rounded-lg shadow-lg max-w-sm bg-gradient-to-r ${colors[type]}`}>
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5 text-white flex-shrink-0" />
          <p className="text-white text-sm font-medium flex-1">{message}</p>
          <button
            onClick={() => {
              setIsVisible(false)
              setTimeout(onClose, 300)
            }}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
