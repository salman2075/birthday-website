"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cake, Sparkles, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import confetti from "canvas-confetti"

export default function InteractiveCake() {
  const [candles, setCandles] = useState([true, true, true]) // true = lit, false = blown out
  const [allBlown, setAllBlown] = useState(false)
  const [wish, setWish] = useState("")
  const [wishMade, setWishMade] = useState(false)
  const [currentCake, setCurrentCake] = useState(0) // Index of selected cake color

  // Fixed cake colors that don't use dynamic class names
  const cakeColors = [
    { name: "Pink", cake: "bg-pink-300", frosting: "bg-pink-200" },
    { name: "Chocolate", cake: "bg-amber-700", frosting: "bg-amber-500" },
    { name: "Vanilla", cake: "bg-yellow-200", frosting: "bg-yellow-100" },
    { name: "Blue", cake: "bg-blue-300", frosting: "bg-blue-200" },
    { name: "Purple", cake: "bg-purple-300", frosting: "bg-purple-200" },
  ]

  // Check if all candles are blown out
  useEffect(() => {
    if (candles.every((candle) => !candle) && !allBlown) {
      setAllBlown(true)
      triggerConfetti()
    }
  }, [candles, allBlown])

  const blowCandle = (index) => {
    if (candles[index]) {
      const newCandles = [...candles]
      newCandles[index] = false
      setCandles(newCandles)
    }
  }

  const resetCandles = () => {
    setCandles([true, true, true])
    setAllBlown(false)
    setWishMade(false)
    setWish("")
  }

  const makeWish = () => {
    if (wish.trim()) {
      setWishMade(true)
      triggerConfetti()
    }
  }

  const triggerConfetti = () => {
    const duration = 2 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    }, 250)
  }

  return (
    <div className="flex flex-col items-center space-y-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-2"
      >
        <Cake className="h-6 w-6 text-pink-500" />
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Birthday Cake</h2>
        <Cake className="h-6 w-6 text-pink-500" />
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
              {!allBlown
                ? "Tap each candle to blow it out and make a wish!"
                : !wishMade
                  ? "All candles blown out! Make a wish..."
                  : "Your wish has been made! May it come true."}
            </p>

            {/* Cake customization */}
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {cakeColors.map((color, index) => (
                <Button
                  key={color.name}
                  variant="outline"
                  size="sm"
                  className={`${color.cake} border-${color.frosting.replace("bg-", "")} h-8 w-8 p-0 rounded-full ${
                    currentCake === index ? "ring-2 ring-offset-2 ring-gray-800" : ""
                  }`}
                  onClick={() => setCurrentCake(index)}
                >
                  <span className="sr-only">{color.name}</span>
                </Button>
              ))}
            </div>

            {/* Cake display */}
            <div className="relative w-64 h-64 mx-auto">
              {/* Cake plate */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-56 h-4 bg-gray-200 rounded-full"></div>

              {/* Cake layers */}
              <div
                className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 w-48 h-24 ${cakeColors[currentCake].cake} rounded-b-lg`}
              ></div>
              <div
                className={`absolute bottom-28 left-1/2 transform -translate-x-1/2 w-52 h-6 ${cakeColors[currentCake].frosting} rounded-t-lg`}
              ></div>

              {/* Cake decorations */}
              <div className={`absolute bottom-16 left-1/4 w-2 h-2 ${cakeColors[currentCake].frosting} rounded-full`}></div>
              <div className={`absolute bottom-12 left-1/3 w-2 h-2 ${cakeColors[currentCake].frosting} rounded-full`}></div>
              <div className={`absolute bottom-14 left-1/2 w-2 h-2 ${cakeColors[currentCake].frosting} rounded-full`}></div>
              <div className={`absolute bottom-16 left-2/3 w-2 h-2 ${cakeColors[currentCake].frosting} rounded-full`}></div>
              <div className={`absolute bottom-12 left-3/4 w-2 h-2 ${cakeColors[currentCake].frosting} rounded-full`}></div>

              {/* Candles - positioned on the frosting layer */}
              {[0, 1, 2].map((index) => (
                <div
                  key={index}
                  className="absolute cursor-pointer"
                  style={{
                    bottom: "128px", // Positioned at the frosting layer
                    left: `${index === 0 ? "30%" : index === 1 ? "50%" : "70%"}`,
                    transform: "translateX(-50%)",
                  }}
                  onClick={() => blowCandle(index)}
                >
                  {/* Candle stick */}
                  <div className="w-3 h-16 bg-blue-400 rounded-sm mx-auto"></div>

                  {/* Candle flame - fixed to point upward */}
                  <AnimatePresence>
                    {candles[index] && (
                      <motion.div
                        initial={{
                           scale: 0,
                           y: -45, 
                        }}
                        animate={{
                          scale: [1, 1.1, 1, 1.1, 1],
                        }}
                        exit={{
                          scale: 0,
                          opacity: 0,
                          y: -10,
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          repeatType: "reverse",
                        }}
                        className="relative w-6 h-10 mx-auto -mt-10"
                      >
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-6 bg-yellow-400 rounded-t-full"></div>
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-4 bg-orange-500 rounded-t-full"></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Wish input */}
            <AnimatePresence>
              {allBlown && !wishMade && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col space-y-4 items-center"
                >
                  <div className="flex w-full max-w-md items-center space-x-2">
                    <Input
                      type="text"
                      placeholder="Type your wish here..."
                      value={wish}
                      onChange={(e) => setWish(e.target.value)}
                      className="border-pink-300 focus:border-pink-500"
                    />
                    <Button onClick={makeWish} disabled={!wish.trim()} className="bg-pink-500 hover:bg-pink-600">
                      <Send className="h-4 w-4 mr-2" />
                      Wish
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 italic">Don't worry, your wish will be kept secret!</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Wish made confirmation */}
            <AnimatePresence>
              {wishMade && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-pink-100 p-4 rounded-lg"
                >
                  <Sparkles className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                  <p className="text-pink-800 font-medium">Your wish has been sent to the universe!</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Reset button */}
            {(allBlown || wishMade) && (
              <Button
                variant="outline"
                onClick={resetCandles}
                className="mt-4 border-pink-300 text-pink-700 hover:bg-pink-50"
              >
                Light Candles Again
              </Button>
            )}
          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}