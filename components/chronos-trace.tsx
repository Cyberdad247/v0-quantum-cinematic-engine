"use client"

import { motion } from "framer-motion"

interface ChronosTraceProps {
  progress: number
}

export function ChronosTrace({ progress }: ChronosTraceProps) {
  const completedShards = Math.round((progress / 100) * 8)

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xs tracking-[0.3em] text-muted-foreground uppercase">CHRONOS_TRACE</h2>
        <span className="text-xs text-primary font-bold">{completedShards}/8</span>
      </div>

      <div className="relative h-2 rounded-full bg-muted overflow-hidden border border-border">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            background: "linear-gradient(90deg, #D4AF37 0%, #f5d76e 50%, #D4AF37 100%)",
            boxShadow: "0 0 20px rgba(212, 175, 55, 0.6), 0 0 40px rgba(212, 175, 55, 0.3)",
          }}
        />

        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-y-0 w-20 rounded-full"
          initial={{ left: "-20%" }}
          animate={{ left: "120%" }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
          }}
        />
      </div>
    </section>
  )
}
