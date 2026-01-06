"use client"

import { motion } from "framer-motion"
import { Hexagon } from "lucide-react"

export function HudHeader() {
  return (
    <header className="flex items-center justify-between px-4 py-3 rounded-lg bg-card backdrop-blur-xl border border-border">
      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Hexagon className="w-6 h-6 text-primary" fill="rgba(212, 175, 55, 0.2)" />
        <span className="text-sm font-bold tracking-widest text-primary">EXCALIBUR_RESONANCE</span>
      </motion.div>

      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <span className="text-xs text-muted-foreground">Edge_Timing:</span>
        <span className="text-xs text-green-400 pulse-glow font-bold">12ms</span>
      </motion.div>
    </header>
  )
}
