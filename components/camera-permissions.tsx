"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, AlertCircle } from "lucide-react"

interface CameraPermissionsProps {
  onPermissionGranted: () => void
}

export function CameraPermissions({ onPermissionGranted }: CameraPermissionsProps) {
  const [permissionState, setPermissionState] = useState<"prompt" | "granted" | "denied">("prompt")

  useEffect(() => {
    checkPermissions()
  }, [])

  const checkPermissions = async () => {
    try {
      const result = await navigator.permissions.query({ name: "camera" as PermissionName })
      setPermissionState(result.state as "prompt" | "granted" | "denied")

      if (result.state === "granted") {
        onPermissionGranted()
      }
    } catch (error) {
      console.error("Error checking camera permissions:", error)
    }
  }

  const requestPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      stream.getTracks().forEach((track) => track.stop()) // Stop the stream immediately
      setPermissionState("granted")
      onPermissionGranted()
    } catch (error) {
      console.error("Camera permission denied:", error)
      setPermissionState("denied")
    }
  }

  if (permissionState === "granted") {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black">
      <Card className="glass w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
            {permissionState === "denied" ? (
              <AlertCircle className="w-8 h-8 text-white" />
            ) : (
              <Camera className="w-8 h-8 text-white" />
            )}
          </div>
          <CardTitle className="text-xl text-white">
            {permissionState === "denied" ? "Camera Access Denied" : "Camera Permission Required"}
          </CardTitle>
          <CardDescription className="text-white/70">
            {permissionState === "denied"
              ? "Please enable camera access in your browser settings to use FlashPair."
              : "FlashPair needs access to your camera to capture and share photos."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {permissionState === "denied" ? (
            <div className="space-y-4">
              <p className="text-sm text-white/60 text-center">
                To enable camera access:
                <br />
                1. Click the camera icon in your address bar
                <br />
                2. Select "Allow" for camera permissions
                <br />
                3. Refresh this page
              </p>
              <Button
                onClick={() => window.location.reload()}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              >
                Refresh Page
              </Button>
            </div>
          ) : (
            <Button
              onClick={requestPermission}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
            >
              Allow Camera Access
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
