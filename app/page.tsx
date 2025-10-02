"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function HomePage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="glass w-full max-w-md p-8 text-center space-y-8">
        <div className="space-y-4">
          <div className="float">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl font-bold text-white">
              FP
            </div>
          </div>
          <h1 className="text-4xl font-bold gradient-text">FlashPair</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Share moments that disappear. Connect with someone special and exchange photos that vanish after 30 seconds.
          </p>
        </div>

        <div className="space-y-4">
          <Button
            onClick={() => router.push("/auth/login")}
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 pulse-glow"
          >
            Get Started
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/auth/register")}
            className="w-full h-12 text-lg border-primary/30 hover:bg-primary/10"
          >
            Create Account
          </Button>
        </div>

        <div className="text-sm text-muted-foreground">Ephemeral • Private • Secure</div>
      </Card>
    </div>
  )
}
