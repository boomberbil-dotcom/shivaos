"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { useState } from "react"
import SpaceInvadersTerminal from "@/components/space-invaders-terminal"
import DocumentationTerminal from "@/components/documentation-terminal"

export default function HomePage() {
  const [showTerminal, setShowTerminal] = useState(false)
  const [showDocumentation, setShowDocumentation] = useState(false)

  const handleStartSession = () => {
    setShowTerminal(true)
  }

  const handleDocumentation = () => {
    setShowDocumentation(true)
  }

  const handleCopyContract = async () => {
    try {
      await navigator.clipboard.writeText("Contract: To Be Announced")
      // Could add a toast notification here if needed
    } catch (err) {
      console.error("Failed to copy contract:", err)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0"
        onLoadStart={() => console.log("[v0] Video loading started")}
        onCanPlay={() => console.log("[v0] Video can play")}
        onError={(e) => console.log("[v0] Video error:", e)}
      >
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a1%20Website-w4Taz5nicSKbEWt73gFoOLojqlZWy0.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="fixed inset-0 bg-black/40 z-10"></div>

      {/* Gaming OS Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border gaming-border">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full gaming-border gaming-glow overflow-hidden bg-card">
                <Image
                  src="/shivapfp.png"
                  alt="SHIVA Character"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
            <span className="font-bold text-xl text-balance">SHIVA</span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Button variant="ghost" className="gaming-hover text-muted-foreground hover:text-foreground">
              Home
            </Button>
            <Button
              variant="ghost"
              className="gaming-hover text-muted-foreground hover:text-foreground"
              onClick={handleDocumentation}
            >
              Documentation
            </Button>
            <Button variant="ghost" className="gaming-hover text-muted-foreground hover:text-foreground">
              Community
            </Button>
          </div>

          <Button className="gaming-hover gaming-glow" onClick={handleStartSession}>
            Start Session
          </Button>
        </div>
      </nav>

      {/* Main Gaming OS Interface */}
      <main className="pt-20 px-6 flex flex-col justify-end min-h-screen relative z-20 pb-8">
        <div className="text-center mb-12 max-w-4xl mx-auto">
          <h1 className="font-bold mb-4 text-balance text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.6)] hover:drop-shadow-[0_0_25px_rgba(59,130,246,0.9)] transition-all duration-500 text-9xl">
            SHIVA
          </h1>
          <p className="text-xl text-muted-foreground mb-2 text-balance">Shiva Language Model</p>
          <Badge variant="secondary" className="gaming-border gaming-glow">
            Gaming OS Interface
          </Badge>

          <div className="mt-4">
            <Button
              variant="outline"
              size="sm"
              className="gaming-hover gaming-border bg-transparent border-blue-400/50 text-blue-400 hover:bg-blue-600/20 hover:text-blue-300 shadow-[0_0_10px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] text-sm"
              onClick={handleCopyContract}
            >
              Contract: To Be Announced
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="gaming-hover gaming-glow bg-blue-600 hover:bg-blue-500 text-white border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)]"
            onClick={handleStartSession}
          >
            Initialize SHIVA
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gaming-hover gaming-border bg-transparent border-blue-400 text-blue-400 hover:bg-blue-600/20 hover:text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
            onClick={handleDocumentation}
          >
            View Documentation
          </Button>
        </div>
      </main>

      {showTerminal && <SpaceInvadersTerminal onClose={() => setShowTerminal(false)} />}
      {showDocumentation && <DocumentationTerminal onClose={() => setShowDocumentation(false)} />}
    </div>
  )
}
