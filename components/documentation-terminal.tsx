"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"

interface DocumentationTerminalProps {
  onClose: () => void
}

export default function DocumentationTerminal({ onClose }: DocumentationTerminalProps) {
  const [currentSection, setCurrentSection] = useState("overview")

  const sections = {
    overview: {
      title: "SHIVA Language Model Overview",
      content: `
SHIVA (Synthetic Heuristic Intelligence for Virtual Arcade) is a specialized language model 
designed for creating nostalgic arcade games with retro aesthetics and classic gameplay mechanics.

Key Features:
• Procedural game generation with 80s/90s arcade styling
• Built-in sprite and sound synthesis
• Classic arcade physics engine
• Retro color palette optimization
• Nostalgic gameplay pattern library

Version: 2.1.4
Status: ACTIVE
Memory: 512MB allocated
Cores: 4 processing units
`,
    },
    syntax: {
      title: "SHIVA Syntax Reference",
      content: `
Basic Game Structure:
GAME "Space Defender" {
  SCREEN 320x240 PALETTE retro_blue
  PLAYER ship AT 160,200 SPRITE player_ship
  ENEMIES invaders GRID 8x5 SPRITE alien_basic
  
  ON_START {
    PLAY_MUSIC arcade_theme LOOP
    SET_LIVES 3
  }
  
  ON_UPDATE {
    MOVE_PLAYER keyboard_input
    UPDATE_BULLETS
    CHECK_COLLISIONS
  }
}

Sprite Definition:
SPRITE player_ship {
  SIZE 16x16
  COLORS blue, cyan, white
  ANIMATION idle FRAMES 2 SPEED 0.5
  HITBOX 12x12 OFFSET 2,2
}

Sound Commands:
SOUND laser_shot FREQUENCY 440 DURATION 0.1 WAVE square
PLAY_SOUND laser_shot VOLUME 0.8
`,
    },
    examples: {
      title: "Game Examples",
      content: `
1. CLASSIC SPACE INVADERS
GAME "Retro Invaders" {
  SCREEN 320x240 PALETTE neon_green
  PLAYER defender CONTROLS arrow_keys
  ENEMIES invaders FORMATION classic_grid
  POWERUPS shield_repair, rapid_fire
}

2. ASTEROID FIELD
GAME "Asteroid Belt" {
  SCREEN 256x256 PALETTE amber_glow
  PLAYER ship PHYSICS momentum
  OBSTACLES asteroids SPAWN_RATE 0.3
  EFFECTS particle_trails, screen_shake
}

3. MAZE RUNNER
GAME "Neon Maze" {
  SCREEN 240x240 PALETTE cyber_pink
  PLAYER dot SPEED 2
  MAZE procedural SIZE 15x15
  COLLECTIBLES pellets, power_dots
  ENEMIES ghosts AI chase_pattern
}

4. BREAKOUT CLONE
GAME "Block Breaker" {
  SCREEN 320x200 PALETTE retro_rainbow
  PLAYER paddle CONTROLS mouse_x
  BALL physics BOUNCE_FACTOR 1.1
  BLOCKS grid DESTRUCTIBLE true
}
`,
    },
    api: {
      title: "SHIVA API Reference",
      content: `
Core Functions:
• CREATE_GAME(name, config) - Initialize new game instance
• SET_SCREEN(width, height, palette) - Configure display
• ADD_SPRITE(name, properties) - Define game sprites
• BIND_CONTROLS(input_type, actions) - Map user input
• START_GAME_LOOP() - Begin game execution

Graphics API:
• DRAW_SPRITE(sprite, x, y, frame) - Render sprite at position
• DRAW_TEXT(text, x, y, font, color) - Display text
• SET_PALETTE(colors[]) - Define color scheme
• APPLY_FILTER(effect) - Add visual effects

Audio API:
• LOAD_SOUND(file, format) - Import audio asset
• GENERATE_TONE(frequency, duration, wave) - Create synthetic sound
• PLAY_MUSIC(track, loop, volume) - Background music
• TRIGGER_SFX(sound, volume, pitch) - Sound effects

Physics API:
• SET_GRAVITY(force) - Define gravitational pull
• ADD_COLLISION(object1, object2, callback) - Collision detection
• APPLY_VELOCITY(object, x_vel, y_vel) - Object movement
• BOUNCE(object, surface, elasticity) - Bounce mechanics
`,
    },
    tutorials: {
      title: "Getting Started Tutorials",
      content: `
TUTORIAL 1: Your First Game
Step 1: Initialize SHIVA environment
  > INIT_SHIVA
  > SET_WORKSPACE "my_first_game"

Step 2: Create basic game structure
  > NEW_GAME "Pong Clone"
  > SET_SCREEN 320x240 PALETTE classic_green

Step 3: Add game objects
  > ADD_PADDLE left_paddle AT 20,120
  > ADD_PADDLE right_paddle AT 300,120
  > ADD_BALL game_ball AT 160,120

Step 4: Define game logic
  > ON_BALL_COLLISION paddle REFLECT_ANGLE
  > ON_BALL_EXIT_SCREEN RESET_POSITION

Step 5: Test and run
  > COMPILE_GAME
  > RUN_GAME

TUTORIAL 2: Adding Retro Effects
• SCANLINES - Add CRT monitor effect
• PHOSPHOR_GLOW - Simulate old monitor phosphor
• PIXEL_PERFECT - Ensure crisp pixel art
• COLOR_BLEED - Vintage color bleeding effect

TUTORIAL 3: Sound Design
• Use SQUARE waves for classic arcade sounds
• SAWTOOTH waves for bass and drones
• NOISE for explosions and impacts
• Layer multiple tones for rich audio
`,
    },
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-6xl h-[80vh] bg-black border-2 border-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.5)] rounded-lg overflow-hidden">
        {/* Terminal Header */}
        <div className="bg-gray-900 border-b border-blue-400 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-4 text-blue-400 font-mono text-sm">SHIVA Documentation Terminal v2.1.4</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-blue-400 hover:text-blue-300 hover:bg-blue-400/10 p-1 h-6 w-6"
          >
            ✕
          </Button>
        </div>

        <div className="flex h-full">
          {/* Sidebar Navigation */}
          <div className="w-64 bg-gray-900 border-r border-blue-400 p-4">
            <h3 className="text-blue-400 font-mono text-sm mb-4 uppercase tracking-wide">Documentation</h3>
            <nav className="space-y-2">
              {Object.entries(sections).map(([key, section]) => (
                <button
                  key={key}
                  onClick={() => setCurrentSection(key)}
                  className={`w-full text-left px-3 py-2 rounded font-mono text-sm transition-colors ${
                    currentSection === key
                      ? "bg-blue-400/20 text-blue-300 border border-blue-400/50"
                      : "text-gray-400 hover:text-blue-400 hover:bg-blue-400/10"
                  }`}
                >
                  {section.title.split(" ")[0]}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-black p-6 overflow-y-auto">
            <div className="font-mono text-green-400">
              <div className="mb-4">
                <span className="text-blue-400">SHIVA@terminal:~$</span>
                <span className="text-yellow-400 ml-2">cat {currentSection}.md</span>
              </div>

              <h2 className="text-xl text-blue-400 mb-4 border-b border-blue-400/30 pb-2">
                {sections[currentSection as keyof typeof sections].title}
              </h2>

              <pre className="text-green-400 whitespace-pre-wrap leading-relaxed text-sm">
                {sections[currentSection as keyof typeof sections].content}
              </pre>

              <div className="mt-6 text-blue-400">
                <span className="animate-pulse">█</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
