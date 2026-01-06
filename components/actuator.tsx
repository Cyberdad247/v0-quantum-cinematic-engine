"use client"

import { motion } from "framer-motion"
import { Zap } from "lucide-react"

interface ActuatorProps {
  onActuate: () => Promise<void>
  isActuating: boolean
}

export function Actuator({ onActuate, isActuating }: ActuatorProps) {
  return (
    <section className="space-y-3 mt-auto">
      <h2 className="text-xs tracking-[0.3em] text-muted-foreground uppercase px-1 text-center">ACTUATOR</h2>

      <motion.button
        type="button"
        disabled={isActuating}
        onClick={onActuate}
        whileHover={{ scale: isActuating ? 1 : 1.02 }}
        whileTap={{ scale: isActuating ? 1 : 0.98 }}
        className={`
          relative w-full py-5 rounded-lg
          font-bold text-sm tracking-[0.2em]
          transition-all duration-300
          border-2
          ${
            isActuating
              ? "bg-accent/20 border-accent text-accent cursor-wait"
              : "bg-primary/10 border-primary text-primary hover:bg-primary/20"
          }
        `}
        style={{
          boxShadow: isActuating
            ? "0 0 30px rgba(139, 92, 246, 0.4), inset 0 0 20px rgba(139, 92, 246, 0.1)"
            : "0 0 30px rgba(212, 175, 55, 0.3), inset 0 0 20px rgba(212, 175, 55, 0.1)",
        }}
      >
        <span className="flex items-center justify-center gap-3">
          <Zap className={`w-5 h-5 ${isActuating ? "animate-pulse" : ""}`} />
          {isActuating ? "ACTUATING..." : "ACTUATE_SINGULARITY"}
        </span>

        {/* Pulsing ring effect */}
        {!isActuating && (
          <motion.div
            className="absolute inset-0 rounded-lg border-2 border-primary"
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          />
        )}
      </motion.button>
    </section>
  )
}
