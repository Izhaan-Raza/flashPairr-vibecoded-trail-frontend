"use client"

import { useState, useCallback } from "react"

interface ToastOptions {
  message: string
  type?: "success" | "error" | "info"
  duration?: number
}

interface ToastState extends ToastOptions {
  id: string
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastState[]>([])

  const showToast = useCallback((options: ToastOptions) => {
    const id = Math.random().toString(36).substr(2, 9)
    const toast: ToastState = {
      id,
      ...options,
    }

    setToasts((prev) => [...prev, toast])
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  return {
    toasts,
    showToast,
    removeToast,
  }
}
