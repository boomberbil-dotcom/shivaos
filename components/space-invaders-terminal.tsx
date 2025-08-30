"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface Position {
  x: number
  y: number
}

interface Invader extends Position {
  id: number
}

interface Bullet extends Position {
  id: number
}

type GameState = "startup" | "menu" | "playing"

export default function SpaceInvadersTerminal({ onClose }: { onClose: () => void }) {
  const [gameState, setGameState] = useState<GameState>("startup")
  const [startupProgress, setStartupProgress] = useState(0)
  const [startupText, setStartupText] = useState("")

  const [player, setPlayer] = useState<Position>({ x: 400, y: 550 })
  const [invaders, setInvaders] = useState<Invader[]>([])
  const [bullets, setBullets] = useState<Bullet[]>([])
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [keys, setKeys] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (gameState !== "startup") return

    const startupMessages = [
      "SHIVA ARCADE SYSTEM INITIALIZING...",
      "Loading neural pathways...",
      "Calibrating quantum processors...",
      "Establishing retro-gaming protocols...",
      "Synchronizing nostalgic algorithms...",
      "Activating arcade matrix...",
      "Loading game library...",
      "System ready. Welcome to SHIVA ARCADE.",
    ]

    let messageIndex = 0
    let progress = 0

    const startupInterval = setInterval(() => {
      progress += 1
      setStartupProgress(progress)

      if (progress % 13 === 0 && messageIndex < startupMessages.length) {
        setStartupText(startupMessages[messageIndex])
        messageIndex++
      }

      if (progress >= 100) {
        clearInterval(startupInterval)
        setGameState("menu")
      }
    }, 100)

    return () => clearInterval(startupInterval)
  }, [gameState])

  // Initialize invaders
  useEffect(() => {
    if (gameState !== "playing") return

    const initialInvaders: Invader[] = []
    let id = 0
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 8; col++) {
        initialInvaders.push({
          id: id++,
          x: 100 + col * 80,
          y: 100 + row * 60,
        })
      }
    }
    setInvaders(initialInvaders)
  }, [gameState])

  // Handle keyboard input
  useEffect(() => {
    if (gameState !== "playing") return

    const handleKeyDown = (e: KeyboardEvent) => {
      setKeys((prev) => new Set(prev).add(e.key))
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeys((prev) => {
        const newKeys = new Set(prev)
        newKeys.delete(e.key)
        return newKeys
      })
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [gameState])

  // Game loop
  useEffect(() => {
    if (gameState !== "playing" || gameOver || gameWon) return

    const gameLoop = setInterval(() => {
      // Move player
      setPlayer((prev) => {
        let newX = prev.x
        if (keys.has("ArrowLeft") && newX > 20) newX -= 5
        if (keys.has("ArrowRight") && newX < 780) newX += 5
        return { ...prev, x: newX }
      })

      // Shoot bullets
      if (keys.has(" ")) {
        setBullets((prev) => {
          const lastBullet = prev[prev.length - 1]
          if (!lastBullet || Date.now() - Number.parseInt(lastBullet.id.toString()) > 300) {
            return [...prev, { id: Date.now(), x: player.x + 15, y: player.y }]
          }
          return prev
        })
      }

      // Move bullets
      setBullets((prev) => prev.map((bullet) => ({ ...bullet, y: bullet.y - 8 })).filter((bullet) => bullet.y > 0))

      // Move invaders
      setInvaders((prev) => prev.map((invader) => ({ ...invader, y: invader.y + 0.5 })))

      // Check collisions
      setBullets((prevBullets) => {
        setInvaders((prevInvaders) => {
          const newInvaders = [...prevInvaders]
          const newBullets = [...prevBullets]

          for (let i = newBullets.length - 1; i >= 0; i--) {
            for (let j = newInvaders.length - 1; j >= 0; j--) {
              const bullet = newBullets[i]
              const invader = newInvaders[j]

              if (
                bullet &&
                invader &&
                bullet.x < invader.x + 40 &&
                bullet.x + 5 > invader.x &&
                bullet.y < invader.y + 30 &&
                bullet.y + 10 > invader.y
              ) {
                newInvaders.splice(j, 1)
                newBullets.splice(i, 1)
                setScore((prev) => prev + 10)
                break
              }
            }
          }

          if (newInvaders.length === 0) {
            setGameWon(true)
          }

          return newInvaders
        })
        return prevBullets.filter(
          (_, i) =>
            !prevBullets.some(
              (bullet, bulletIndex) =>
                bulletIndex !== i &&
                invaders.some(
                  (invader) =>
                    bullet.x < invader.x + 40 &&
                    bullet.x + 5 > invader.x &&
                    bullet.y < invader.y + 30 &&
                    bullet.y + 10 > invader.y,
                ),
            ),
        )
      })

      // Check game over
      setInvaders((prev) => {
        if (prev.some((invader) => invader.y > 500)) {
          setGameOver(true)
        }
        return prev
      })
    }, 50)

    return () => clearInterval(gameLoop)
  }, [keys, player.x, gameOver, gameWon, invaders, gameState])

  const handleGameSelect = (game: string) => {
    if (game === "Space Invaders") {
      setGameState("playing")
      setScore(0)
      setGameOver(false)
      setGameWon(false)
    }
  }

  const games = [
    { name: "Space Invaders", available: true },
    { name: "Pac-Man", available: false },
    { name: "Asteroids", available: false },
    { name: "Centipede", available: false },
    { name: "Frogger", available: false },
    { name: "Galaga", available: false },
    { name: "Donkey Kong", available: false },
    { name: "Breakout", available: false },
    { name: "Missile Command", available: false },
  ]

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
      <div className="bg-black border-2 border-blue-400 rounded-lg p-6 w-full max-w-4xl h-[700px] relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between mb-4 border-b border-blue-400 pb-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-blue-400 font-mono ml-4">SHIVA Arcade Terminal v1.0</span>
          </div>
          <div className="flex items-center space-x-4">
            {gameState === "playing" && <div className="text-blue-400 font-mono">Score: {score}</div>}
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-blue-400 hover:text-blue-300 hover:bg-blue-400/10 p-1 h-auto"
            >
              ✕
            </Button>
          </div>
        </div>

        {gameState === "startup" && (
          <div className="flex flex-col items-center justify-center h-[600px] space-y-8">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-blue-400 mb-8 drop-shadow-[0_0_20px_rgba(59,130,246,0.8)]">
                SHIVA
              </h1>
              <h2 className="text-2xl text-blue-300 mb-12">ARCADE SYSTEM</h2>

              {/* Progress bar */}
              <div className="w-96 h-4 bg-gray-800 border border-blue-400 rounded mb-6">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded transition-all duration-100"
                  style={{ width: `${(startupProgress / 100) * 100}%` }}
                ></div>
              </div>

              {/* Startup messages */}
              <div className="h-8">
                <p className="text-blue-400 font-mono text-lg animate-pulse">{startupText}</p>
              </div>
            </div>
          </div>
        )}

        {gameState === "menu" && (
          <div className="h-[600px] p-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-blue-400 mb-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">
                ARCADE GAME LIBRARY
              </h1>
              <p className="text-blue-300 font-mono">Select a game to play</p>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
              {games.map((game, index) => (
                <button
                  key={index}
                  onClick={() => handleGameSelect(game.name)}
                  disabled={!game.available}
                  className={`
                    p-6 border-2 rounded-lg font-mono text-lg transition-all duration-200
                    ${
                      game.available
                        ? "border-blue-400 text-blue-400 hover:bg-blue-400/10 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] cursor-pointer"
                        : "border-gray-600 text-gray-600 cursor-not-allowed opacity-50"
                    }
                  `}
                >
                  <div className="mb-2">{game.available ? "🎮" : "🔒"}</div>
                  {game.name}
                  {!game.available && <div className="text-xs mt-2 text-gray-500">COMING SOON</div>}
                </button>
              ))}
            </div>
          </div>
        )}

        {gameState === "playing" && (
          <>
            {/* Game Area */}
            <div className="relative w-full h-[600px] bg-black border border-blue-400/30">
              {/* Player */}
              <div
                className="absolute w-8 h-6 bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                style={{ left: player.x, top: player.y }}
              >
                <div className="w-full h-full bg-blue-400 clip-path-[polygon(50%_0%,0%_100%,100%_100%)]"></div>
              </div>

              {/* Invaders */}
              {invaders.map((invader) => (
                <div key={invader.id} className="absolute" style={{ left: invader.x, top: invader.y }}>
                  <img
                    src="/invader-sprite.png"
                    alt="Space Invader"
                    className="w-10 h-8 brightness-0 saturate-100"
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(42%) sepia(93%) saturate(1352%) hue-rotate(204deg) brightness(119%) contrast(119%) drop-shadow(0 0 8px rgba(59,130,246,0.6))",
                    }}
                  />
                </div>
              ))}

              {/* Bullets */}
              {bullets.map((bullet) => (
                <div
                  key={bullet.id}
                  className="absolute w-1 h-4 bg-blue-400 shadow-[0_0_6px_rgba(59,130,246,1)]"
                  style={{ left: bullet.x, top: bullet.y }}
                ></div>
              ))}

              {/* Game Over/Won Overlay */}
              {(gameOver || gameWon) && (
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                  <div className="text-center">
                    <h2 className="text-4xl font-bold text-blue-400 mb-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">
                      {gameWon ? "LEVEL COMPLETE!" : "GAME OVER"}
                    </h2>
                    <p className="text-blue-400 mb-6 font-mono">Final Score: {score}</p>
                    <div className="space-x-4">
                      <Button
                        onClick={() => setGameState("menu")}
                        className="bg-blue-600 hover:bg-blue-700 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                      >
                        Back to Menu
                      </Button>
                      <Button
                        onClick={onClose}
                        variant="outline"
                        className="border-blue-400 text-blue-400 hover:bg-blue-400/10 bg-transparent"
                      >
                        Exit SHIVA
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="mt-4 text-blue-400 font-mono text-sm text-center">
              Use ← → arrows to move, SPACE to shoot | ESC to exit
            </div>
          </>
        )}
      </div>
    </div>
  )
}
