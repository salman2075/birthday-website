"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ImageIcon, X } from "lucide-react"

export default function PhotoGallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const photos = [
    {
      src: "/icons/Usss.JPEG?height=300&width=400",
      caption: "The most favourite photo of uss, where we both are laughing genuinely and actually sooo soo happy to see each other, also the meeting was unexpected and i am glad that we went there and clicked photos together!!",
    },
    {
      src: "/icons/FirstSelfie.jpg?height=300&width=400",
      caption: "You cannot forget this selfiee the first ever selfie together, the awkward selfie, taken nervously shyaaaaa....",
    },
    {
      src: "/icons/Shss.jpg?height=300&width=400",
      caption: "Justttt USS Shsssss.. ing each other",
    },
    {
      src: "/icons/FirstDinnerDate.JPG?height=300&width=400",
      caption: "This Day my favourite day! First ever dinner date the proper date! The unexpected dinner the location of the dinner and the last ke 10 minutesss justttt sooo PERFECTTT because of Youu!!!",
    },
    {
      src: "/icons/Handsign.JPEG?height=300&width=400",
      caption: "The Waigani day where i gave you last ever handwritten greeting card and we signed on it and on each other's hands this is core memory of mine, whenever i sign the nikahhnama this is the moment i will go back too shyaaa....",
    },
    {
      src: "/icons/hands.JPG?height=300&width=400",
      caption: "Clearly my hand is biggerrr than yours so me big you smoll. This Day was the day you gave me flower nayyy you put flower behing my ear it was so lovely of youu. just like thisin this photo 'TAKE MY HAND WE'LL BE FINE. PROMISE I WON'T LET YOU DOWNN!!!!! '",
    },
  ]

  return (
    <div className="flex flex-col items-center space-y-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-2"
      >
        <ImageIcon className="h-6 w-6 text-blue-500" />
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Photo Memories</h2>
        <ImageIcon className="h-6 w-6 text-blue-500" />
      </motion.div>

      <Card className="w-full max-w-4xl bg-white/80 backdrop-blur-sm border-blue-200 shadow-lg">
        <CardContent className="p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-center text-gray-700">
              Some of my favorite memories with you. Click on any photo to enlarge.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((photo, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer overflow-hidden rounded-lg shadow-md"
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={photo.src || "/placeholder.svg"}
                    alt={`Memory ${index + 1}`}
                    className="w-full h-48 object-cover"
                  />
                </motion.div>
              ))}
            </div>

            {/* Lightbox */}
            {selectedImage !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                onClick={() => setSelectedImage(null)}
              >
                <div
                  className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
                    onClick={() => setSelectedImage(null)}
                  >
                    <X className="h-6 w-6" />
                  </button>

                  <img
                    src={photos[selectedImage].src || "/placeholder.svg"}
                    alt={`Memory ${selectedImage + 1}`}
                    className="w-full h-auto max-h-[70vh] object-contain"
                  />

                  <div className="p-4 bg-white">
                    <p className="text-gray-700">{photos[selectedImage].caption}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}
