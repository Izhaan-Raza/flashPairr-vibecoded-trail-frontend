"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toast } from "@/components/toast"
import { useToast } from "@/hooks/use-toast"
import { Copy, RefreshCw, Users, Zap } from "lucide-react"

export default function PairPage() {
  const router = useRouter()
  const { toasts, showToast, removeToast } = useToast()
  const [pairCode, setPairCode] = useState("847291")
  const [inputCode, setInputCode] = useState("")
  const [isPaired, setIsPaired] = useState(false)

  const generateNewCode = () => {
    const newCode = Math.floor(100000 + Math.random() * 900000).toString()
    setPairCode(newCode)
    showToast({ message: "New pairing code generated!", type: "success" })
  }

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(pairCode)
      showToast({ message: "Code copied to clipboard!", type: "success" })
    } catch (error) {
      showToast({ message: "Failed to copy code", type: "error" })
    }
  }

  const handlePair = () => {
    if (inputCode.length === 6) {
      setIsPaired(true)
      showToast({ message: "Successfully paired!", type: "success" })
      setTimeout(() => {
        router.push("/camera")
      }, 1500)
    } else {
      showToast({ message: "Please enter a valid 6-digit code", type: "error" })
    }
  }

  if (isPaired) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="glass w-full max-w-md p-8 text-center">
          <div className="space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
              <Users className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Connected!</h2>
              <p className="text-muted-foreground">You're now paired and ready to share moments</p>
            </div>
            <div className="animate-pulse">
              <Zap className="w-8 h-8 mx-auto text-primary" />
            </div>
          </div>
        </Card>

        {/* Toast notifications */}
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="glass">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl gradient-text">Pair with Someone</CardTitle>
            <CardDescription className="text-muted-foreground">
              Share your code or enter theirs to connect
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="share" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted/20">
                <TabsTrigger value="share" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                  Share Code
                </TabsTrigger>
                <TabsTrigger value="enter" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                  Enter Code
                </TabsTrigger>
              </TabsList>

              <TabsContent value="share" className="space-y-6 mt-6">
                <div className="text-center space-y-4">
                  <p className="text-sm text-muted-foreground">Your pairing code:</p>
                  <div className="relative">
                    <div className="text-4xl font-mono font-bold text-center p-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg border border-primary/30">
                      {pairCode}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={copyCode}
                      variant="outline"
                      className="flex-1 border-primary/30 hover:bg-primary/10 bg-transparent"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button
                      onClick={generateNewCode}
                      variant="outline"
                      className="flex-1 border-primary/30 hover:bg-primary/10 bg-transparent"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      New Code
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="enter" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground text-center">Enter their 6-digit code:</p>
                  <Input
                    type="text"
                    placeholder="000000"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="text-center text-2xl font-mono h-16 bg-input border-border focus:border-primary"
                    maxLength={6}
                  />
                  <Button
                    onClick={handlePair}
                    disabled={inputCode.length !== 6}
                    className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                  >
                    Connect
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Toast notifications */}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}
