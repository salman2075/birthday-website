"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

export default function BirthdayWishesSection() {
  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-2"
      >
        <Sparkles className="h-6 w-6 text-yellow-500" />
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Birthday Wishes</h2>
        <Sparkles className="h-6 w-6 text-yellow-500" />
      </motion.div>

      <Card className="w-full max-w-2xl bg-white/80 backdrop-blur-sm border-pink-200 shadow-lg">
        <CardContent className="p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6 text-gray-700"
          >
            <p className="text-lg italic text-center text-pink-600">
  "The countdown begins… six months to the most magical day — the day the world was blessed with you."
</p>

<div className="space-y-4">
  <p><span className="font-script text-xl text-pink-600">Helloo Precious,</span>

  </p>

  <p>
    Today is May 12th — exactly six months before your birthday. And even though it’s not the actual day, my heart
    couldn’t wait that long to tell you how special November 12th is to me. Because that’s the day you came into this
    world… and eventually, into mine.
  </p>

  <p>
    Aaliaa, loving you feels like discovering a new color — something you didn’t know existed, but now can’t imagine
    life without. There’s something about you — the way you laugh, the way your eyes light up when you’re excited, the
    way your presence fills every empty space inside me — that just makes everything better.
  </p>

  <p>
    I think about all the versions of me that existed before I met you, and none of them compare to who I am now.
    Because now, I carry you with me in everything — in how I smile at strangers, how I notice the little things, how I
    love softer, stronger, more bravely.
  </p>

  <p>
    This page, this surprise, this little effort — it’s just a tiny reflection of what you mean to me. You’re my muse,
    my home, my calm and my chaos. I could spend lifetimes thanking the universe for you and it still wouldn’t be
    enough.
  </p>

  <p>
    So, here’s to an early birthday wish — may your 12th November be filled with warmth, magic, and everything your
    beautiful heart desires. But more than that, may every single day between now and then remind you just how loved
    you are.
  </p>

  <p>
    Thank you for existing. Thank you for being exactly who you are. And thank you, Aaliaa, for being in my life.
  </p>

  <p className="text-right">
    Forever yours,
    <br />
    <span className="font-script text-xl text-pink-600">Boatlight</span>
  </p>
</div>

          </motion.div>
        </CardContent>
      </Card>
    </div>
  )
}
