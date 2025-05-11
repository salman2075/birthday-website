"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import WelcomeSection from "@/components/welcome-section"
import InteractiveCake from "@/components/interactive-cake" // Import the new component
import BirthdayWishesSection from "@/components/birthday-wishes-section"
import LunchOptionsSection from "@/components/lunch-options-section"
import FeedingAnimationSection from "@/components/feeding-animation-section"
import HangoutSelectionSection from "@/components/hangout-selection-section"
import PhotoGallerySection from "@/components/photo-gallery-section"
import ClosingLetterSection from "@/components/closing-letter-section"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [activeSection, setActiveSection] = useState(0)
  const [lunchChoice, setLunchChoice] = useState<string | null>(null)
  const [hangoutChoice, setHangoutChoice] = useState<string | null>(null)

  // Load saved choices from localStorage on initial render
  useEffect(() => {
    const savedLunchChoice = localStorage.getItem("lunchChoice")
    const savedHangoutChoice = localStorage.getItem("hangoutChoice")

    if (savedLunchChoice) setLunchChoice(savedLunchChoice)
    if (savedHangoutChoice) setHangoutChoice(savedHangoutChoice)
  }, [])

  // Save choices to localStorage when they change
  useEffect(() => {
    if (lunchChoice) localStorage.setItem("lunchChoice", lunchChoice)
    if (hangoutChoice) localStorage.setItem("hangoutChoice", hangoutChoice)
  }, [lunchChoice, hangoutChoice])

  const sections = [
    { id: "welcome", component: <WelcomeSection /> },
    { id: "cake", component: <InteractiveCake /> }, // Add the new cake section
    { id: "wishes", component: <BirthdayWishesSection /> },
    {
      id: "lunch",
      component: <LunchOptionsSection onChoiceSelected={setLunchChoice} selectedChoice={lunchChoice} />,
    },
    { id: "feeding", component: <FeedingAnimationSection /> },
    {
      id: "hangout",
      component: <HangoutSelectionSection onChoiceSelected={setHangoutChoice} selectedChoice={hangoutChoice} />,
    },
    { id: "gallery", component: <PhotoGallerySection /> },
    { id: "closing", component: <ClosingLetterSection /> },
  ]

  const scrollToNextSection = () => {
    if (activeSection < sections.length - 1) {
      setActiveSection(activeSection + 1)
      document.getElementById(sections[activeSection + 1].id)?.scrollIntoView({
        behavior: "smooth",
      })
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative ${
            index === activeSection ? "z-10" : "z-0"
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-4xl mx-auto"
          >
            {section.component}
          </motion.div>

          {index < sections.length - 1 && (
            <motion.div
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setActiveSection(index + 1)
                  document.getElementById(sections[index + 1].id)?.scrollIntoView({
                    behavior: "smooth",
                  })
                }}
                className="rounded-full bg-white/80 backdrop-blur-sm hover:bg-white/90 animate-bounce"
              >
                <ChevronDown className="h-6 w-6 text-pink-500" />
                <span className="sr-only">Scroll to next section</span>
              </Button>
            </motion.div>
          )}
        </section>
      ))}
    </main>
  )
}
