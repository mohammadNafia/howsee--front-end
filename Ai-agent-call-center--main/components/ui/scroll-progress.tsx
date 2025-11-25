"use client"

import { motion, useScroll, useSpring } from "framer-motion"

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })

  return (
    <motion.div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-transparent">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-amber-400"
        style={{ scaleX: progress }}
      />
    </motion.div>
  )
}
