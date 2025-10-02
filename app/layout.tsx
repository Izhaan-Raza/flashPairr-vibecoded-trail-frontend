import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "FlashPair - Ephemeral Photo Sharing",
  description: "Share moments that disappear - Connect, capture, and share photos that vanish after 30 seconds",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="antialiased">
      <body className="font-sans">
        <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-purple-950/20">
          {children}
        </div>
      </body>
    </html>
  )
}
