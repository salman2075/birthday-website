"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Hand, Scissors, Square } from "lucide-react"

type Choice = "rock" | "paper" | "scissors" | null
type Result = "win" | "lose" | "draw" | null

interface RockPaperScissorsProps {
  onGameComplete: (result: Result) => void
  resetTrigger?: boolean
}

export default function RockPaperScissors({ onGameComplete, resetTrigger = false }: RockPaperScissorsProps) {
  const [playerChoice, setPlayerChoice] = useState<Choice>(null)
  const [computerChoice, setComputerChoice] = useState<Choice>(null)
  const [result, setResult] = useState<Result>(null)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [gameInProgress, setGameInProgress] = useState(false)

  // Reset game when resetTrigger changes
  useEffect(() => {
    if (resetTrigger) {
      resetGame()
    }
  }, [resetTrigger])

  const resetGame = () => {
    setPlayerChoice(null)
    setComputerChoice(null)
    setResult(null)
    setCountdown(null)
    setGameInProgress(false)
  }

  const handleChoice = (choice: Choice) => {
    if (gameInProgress) return

    setPlayerChoice(choice)
    setGameInProgress(true)
    setCountdown(3)
  }

  useEffect(() => {
    if (countdown === null) return

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 500)
      return () => clearTimeout(timer)
    } else {
      // Generate computer choice
      const choices: Choice[] = ["rock", "paper", "scissors"]
      const randomChoice = choices[Math.floor(Math.random() * choices.length)]
      setComputerChoice(randomChoice)

      // Determine result
      if (playerChoice === randomChoice) {
        setResult("draw")
      } else if (
        (playerChoice === "rock" && randomChoice === "scissors") ||
        (playerChoice === "paper" && randomChoice === "rock") ||
        (playerChoice === "scissors" && randomChoice === "paper")
      ) {
        setResult("win")
      } else {
        setResult("lose")
      }
    }
  }, [countdown, playerChoice])

  useEffect(() => {
    if (result) {
      onGameComplete(result)
    }
  }, [result, onGameComplete])

  const getChoiceIcon = (choice: Choice, size = 6) => {
    switch (choice) {
      case "rock":
        return <Square className={`h-${size} w-${size}`} />
      case "paper":
        return <Hand className={`h-${size} w-${size}`} />
      case "scissors":
        return <Scissors className={`h-${size} w-${size}`} />
      default:
        return null
    }
  }

  const getResultText = () => {
    switch (result) {
      case "win":
        return "You win!"
      case "lose":
        return "You lose!"
      case "draw":
        return "It's a draw!"
      default:
        return null
    }
  }

  return (
    <div className="flex flex-col items-center space-y-8 w-full max-w-md mx-auto">
      {/* Game area */}
      <div className="flex justify-between items-center w-full">
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">You</p>
          <div className="h-24 w-24 flex items-center justify-center bg-pink-100 rounded-lg">
            {playerChoice ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-pink-600">
                {getChoiceIcon(playerChoice, 12)}
              </motion.div>
            ) : (
              <span className="text-gray-400">?</span>
            )}
          </div>
        </div>

        <div className="text-center">
          {countdown !== null ? (
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="text-3xl font-bold text-purple-600"
            >
              {countdown > 0 ? countdown : "Go!"}
            </motion.div>
          ) : result ? (
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-xl font-bold"
              style={{
                color: result === "win" ? "#10b981" : result === "lose" ? "#ef4444" : "#6b7280",
              }}
            >
              {getResultText()}
            </motion.div>
          ) : (
            <span className="text-xl">vs</span>
          )}
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">Salman</p>
          <div className="h-24 w-24 flex items-center justify-center bg-purple-100 rounded-lg">
            {computerChoice ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-purple-600">
                {getChoiceIcon(computerChoice, 12)}
              </motion.div>
            ) : (
              <span className="text-gray-400">?</span>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4">
        <Button
          variant="outline"
          size="lg"
          onClick={() => handleChoice("rock")}
          disabled={gameInProgress}
          className={`border-2 ${playerChoice === "rock" ? "border-pink-500 bg-pink-50" : "border-gray-200"}`}
        >
          <Square className="h-6 w-6 mr-2" />
          Rock
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => handleChoice("paper")}
          disabled={gameInProgress}
          className={`border-2 ${playerChoice === "paper" ? "border-pink-500 bg-pink-50" : "border-gray-200"}`}
        >
          <Hand className="h-6 w-6 mr-2" />
          Paper
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => handleChoice("scissors")}
          disabled={gameInProgress}
          className={`border-2 ${playerChoice === "scissors" ? "border-pink-500 bg-pink-50" : "border-gray-200"}`}
        >
          <Scissors className="h-6 w-6 mr-2" />
          Scissors
        </Button>
      </div>

      {/* Reset button */}
      {result && (
        <Button variant="ghost" onClick={resetGame} className="text-gray-600 hover:text-gray-900">
          Play Again
        </Button>
      )}
    </div>
  )
}
