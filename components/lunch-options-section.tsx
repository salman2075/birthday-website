"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Utensils, Trophy } from "lucide-react"
import RockPaperScissors from "./rock-paper-scissors"
import { Button } from "@/components/ui/button"

interface LunchOptionsProps {
  onChoiceSelected: (choice: string) => void
  selectedChoice: string | null
}

export default function LunchOptionsSection({ onChoiceSelected, selectedChoice }: LunchOptionsProps) {
  const [gameResult, setGameResult] = useState<"win" | "lose" | "draw" | null>(null)
  const [resetGame, setResetGame] = useState(false)

  const lunchOptions = [
    {
      name: "Vivek Hotel",
      description: "Fresh and authentic Japanese cuisine",
      image: "/icons/Vivek.png?height=200&width=300",
    },
    {
      name: "Waingankar Dignin",
      description: "A charming café with delicious pastries and coffee",
      image: "/icons/Waingankar.png?height=200&width=300",
    },
   
  ]

  const handleGameComplete = (result: "win" | "lose" | "draw" | null) => {
    setGameResult(result)

    if (result === "win") {
      onChoiceSelected(lunchOptions[0].name)
    } else if (result === "lose") {
      onChoiceSelected(lunchOptions[1].name)
    }
  }

  const handleReset = () => {
    setGameResult(null)
    onChoiceSelected("")
    setResetGame(!resetGame)
  }

  return (
    <div className="flex flex-col items-center space-y-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-2"
      >
        <Utensils className="h-6 w-6 text-pink-500" />
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Lunch Options</h2>
        <Utensils className="h-6 w-6 text-pink-500" />
      </motion.div>

      <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-sm border-pink-200 shadow-lg">
        <CardContent className="p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-center text-gray-700">
              Let's decide where to have lunch for your birthday! We'll play Rock-Paper-Scissors to choose.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lunchOptions.map((option, index) => (
                <div
                  key={option.name}
                  className={`relative rounded-lg overflow-hidden border-2 ${
                    selectedChoice === option.name ? "border-green-500 bg-green-50" : "border-gray-200"
                  }`}
                >
                  <img
                    src={option.image || "/placeholder.svg"}
                    alt={option.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{option.name}</h3>
                    <p className="text-gray-600 text-sm">{option.description}</p>
                  </div>

                  {selectedChoice === option.name && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                      <Trophy className="h-5 w-5" />
                    </div>
                  )}

                  <div className="absolute top-0 left-0 bg-gray-800 text-white px-2 py-1 text-xs">
                    {index === 0 ? "If you win" : "If you lose"}
                  </div>
                </div>
              ))}
            </div>

            {selectedChoice ? (
              <div className="text-center space-y-4">
                <div className="bg-green-100 text-green-800 p-4 rounded-lg">
                  <p className="font-medium">
                    You've selected: <span className="font-bold">{selectedChoice}</span>
                  </p>
                  <p className="text-sm mt-2">We'll go here for your birthday lunch!</p>
                </div>
                <Button variant="outline" onClick={handleReset} className="text-gray-600">
                  Change Selection
                </Button>
              </div>
            ) : (
              <div className="bg-pink-50 p-4 rounded-lg">
                <p className="text-center text-gray-700 mb-4">Play Rock-Paper-Scissors to decide!</p>
                <RockPaperScissors onGameComplete={handleGameComplete} resetTrigger={resetGame} />
              </div>
            )}
          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}
