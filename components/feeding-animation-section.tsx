"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Utensils, Cake,  IceCream, Croissant } from "lucide-react"

export default function FeedingAnimationSection() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedFood, setSelectedFood] = useState<string | null>(null)
  const [mouthOpen, setMouthOpen] = useState(false)
  const [feedCount, setFeedCount] = useState(0)
  const animationRef = useRef<NodeJS.Timeout | null>(null)

  const foods = [ 
    { name: "cake", icon: <Cake className="h-8 w-8" /> },
    { name: "momo", icon: <Croissant className="h-8 w-8" /> },
    { name: "ice cream", icon: <IceCream className="h-8 w-8" /> },
  ]

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current)
      }
    }
  }, [])

  const startFeeding = (food: string) => {
    if (isAnimating) return

    setSelectedFood(food)
    setIsAnimating(true)

    // Animation sequence
    setTimeout(() => setMouthOpen(true), 500)

    animationRef.current = setTimeout(() => {
      setMouthOpen(false)
      setFeedCount((prev) => prev + 1)

      animationRef.current = setTimeout(() => {
        setIsAnimating(false)
        setSelectedFood(null)
      }, 500)
    }, 1500)
  }

  const getFoodEmoji = (food: string) => {
    switch (food) {
      case "cake":
        return "🍰"
      case "momo":
        return "🥟"
      case "ice cream":
        return "🍦"
      default:
        return "🍽️"
    }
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
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Feeding Time</h2>
        <Utensils className="h-6 w-6 text-pink-500" />
      </motion.div>

      <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-sm border-pink-200 shadow-lg">
        <CardContent className="p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6 text-center"
          >
            <p className="text-gray-700">
              It's not a birthday without feeding you some treats! Click on a food to feed.
            </p>

            <div className="flex flex-col items-center justify-center space-y-8">
              {/* Face animation */}
              <div className="relative w-48 h-48 bg-yellow-200 rounded-full flex items-center justify-center">
                {/* Eyes */}
                <div className="absolute top-1/3 left-1/4 w-6 h-6 bg-gray-800 rounded-full"></div>
                <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-gray-800 rounded-full"></div>

                {/* Mouth */}
                <motion.div
                  className="absolute top-32 left-1/2 transform -translate-x-1/2"
                  animate={{
                    height: mouthOpen ? 16 : 4,
                    width: mouthOpen ? 24 : 16,
                    borderRadius: mouthOpen ? "50% / 100%" : "100px",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`w-full h-full bg-red-400 ${mouthOpen ? "rounded-b-full" : "rounded-full"}`}></div>
                  {mouthOpen && <div className="w-full h-1/2 bg-red-600 rounded-b-full absolute bottom-0"></div>}
                </motion.div>

                {/* Food animation */}
                {isAnimating && selectedFood && (
                  <motion.div
                    className="absolute text-4xl"
                    initial={{ bottom: -60, left: "50%", x: "-50%" }}
                    animate={{
                      bottom: mouthOpen ? 40 : -60,
                      opacity: mouthOpen ? 0 : 1,
                    }}
                    transition={{ duration: 1 }}
                  >
                    {getFoodEmoji(selectedFood)}
                  </motion.div>
                )}
              </div>

              {/* Food selection */}
              <div className="grid grid-cols-3 gap-4">
                {foods.map((food) => (
                  <Button
                    key={food.name}
                    variant="outline"
                    size="lg"
                    onClick={() => startFeeding(food.name)}
                    disabled={isAnimating}
                    className="flex flex-col items-center p-4 h-auto border-2 hover:bg-pink-50 hover:border-pink-300"
                  >
                    <div className="text-pink-600 mb-2">{food.icon}</div>
                    <span className="capitalize">{food.name}</span>
                  </Button>
                ))}
              </div>

              {/* Feed counter */}
              {feedCount > 0 && (
                <div className="mt-4 text-gray-700">
                  <p>
                    You've fed {feedCount} treat{feedCount !== 1 ? "s" : ""}!
                  </p>
                  {feedCount >= 5 && <p className="text-pink-600 font-medium mt-2">So full and happy now! 😊</p>}
                </div>
              )}
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}
