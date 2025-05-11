"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Cake, Heart, Stars } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function WelcomeSection() {
  const [currentDate, setCurrentDate] = useState<Date | null>(null)

  useEffect(() => {
    setCurrentDate(new Date()) // Set current date on client side
  }, [])

  // If currentDate hasn't been set yet (during SSR), render nothing or a loading state
  if (!currentDate) return null

  const birthDate = new Date("2025-11-12")
  const daysUntilBirthday = Math.ceil((birthDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-8 py-12">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.3,
        }}
        className="relative"
      >
        <div className="absolute -top-6 -right-6">
          <Stars className="h-12 w-12 text-yellow-400 animate-pulse" />
        </div>
        <Cake className="h-24 w-24 text-pink-500" />
        <div className="absolute -bottom-4 -left-6">
          <Heart className="h-10 w-10 text-red-400 animate-pulse" />
        </div>
      </motion.div>

      <motion.h1
        className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 text-transparent bg-clip-text"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        Happy Birthday Precious!
      </motion.h1>

      <p className="text-lg text-gray-600 italic">Okayy not today 😉</p>

      <motion.div
        className="space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p className="text-xl md:text-2xl text-gray-700">
          {daysUntilBirthday > 0
            ? `${daysUntilBirthday} days until your special day!`
            : daysUntilBirthday === 0
            ? "Today is your special day!"
            : "No matter what, you deserve the best birthday, my love."}
        </p>
        <p className="text-lg text-gray-600">Anyhow I've created something just for my Aailaa</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <Button
          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-6 rounded-full text-lg"
          onClick={() => {
            document.getElementById("wishes")?.scrollIntoView({ behavior: "smooth" })
          }}
        >
          Hope You like It!
        </Button>
      </motion.div>
    </div>
  )
}