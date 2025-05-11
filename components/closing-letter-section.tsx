"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"
import confetti from "canvas-confetti"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export default function ClosingLetterSection() {
  const [confettiTriggered, setConfettiTriggered] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!confettiTriggered) {
        triggerConfetti()
        setConfettiTriggered(true)
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [confettiTriggered])

  const triggerConfetti = () => {
    const duration = 3 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)

      // since particles fall down, start a bit higher than random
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
        <Heart className="h-6 w-6 text-red-500" />
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Final Wishes</h2>
        <Heart className="h-6 w-6 text-red-500" />
      </motion.div>

      <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-sm border-red-200 shadow-lg">
        <CardContent className="p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6 text-gray-700"
          >
            <p className="text-lg italic text-center text-red-600">
              "May your birthday be as special as you are to me."
            </p>

            <div className="space-y-4">
            <span className="font-script text-xl text-red-600">Aaliaa Wadkar</span>

  <p>
    As our little digital adventure wraps up, I just need you to know—every bit of joy you bring into my life can’t fit in any page, no matter how many lines. Your laugh, your “shyaaaa,” the way you light up even the glitched-out corners of this site… it all means the world to me.
  </p>

  <p>
    I hope this slightly broken, slightly silly webpage made you smile. Every click, every Rock-Paper-Scissors game, every confetti blast I set up was built for you—because your birthday plans? That’s us deciding where to celebrate, in our own crazy, perfect way.
  </p>

  <p>
    Six months from now, on November 12th, I want to see your eyes light up exactly like this. But until then, I’ll be counting down every day, thinking of how lucky I am to share every little thing with you—even a goofy online surprise.
  </p>

  <p>
    May this coming year wrap you in all the happiness you deserve. May your dreams feel a little closer, your heart a little lighter, and may you always remember how deeply you’re loved—by me, always me.
  </p>

  <p>
    So tell me… did this broken little world make you smile? Did it make you happy? Because mine has been dancing since I started building it for you.
  </p>

  <p>
    Happy early birthday, my universe (my everything). I can’t wait to celebrate you—in person, with real confetti and maybe a accidental birthday kiss.
  </p>

  <p className="text-right">
    Always choosing you,  
    <br />
    <span className="font-script text-xl text-red-600">Salman Mhaskar</span>
  </p>
</div>

            <div className="flex justify-center pt-4">
              <Button
                onClick={triggerConfetti}
                className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white px-8 py-2 rounded-full"
              >
                Celebrate Again!
              </Button>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}
