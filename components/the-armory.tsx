"use client"

import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Layers, Loader2, Check, Clock, AlertTriangle } from "lucide-react"
import type { ShardState } from "@/app/page"

const stateConfig: Record<ShardState, { color: string; icon: React.ReactNode; glow: string }> = {
  WAITING: {
    color: "text-muted-foreground",
    icon: <Clock className="w-4 h-4" />,
    glow: "shadow-none",
  },
  MINING_PIXELS: {
    color: "text-accent",
    icon: <Loader2 className="w-4 h-4 animate-spin" />,
    glow: "shadow-[0_0_15px_rgba(139,92,246,0.5)]",
  },
  STABILIZING: {
    color: "text-yellow-400",
    icon: <Layers className="w-4 h-4 animate-pulse" />,
    glow: "shadow-[0_0_15px_rgba(250,204,21,0.5)]",
  },
  ANCHORED: {
    color: "text-primary",
    icon: <Check className="w-4 h-4" />,
    glow: "shadow-[0_0_15px_rgba(212,175,55,0.5)]",
  },
  ERROR: {
    color: "text-red-500",
    icon: <AlertTriangle className="w-4 h-4" />,
    glow: "shadow-[0_0_15px_rgba(239,68,68,0.5)]",
  },
}

interface TheArmoryProps {
  shards: ShardState[]
}

export function TheArmory({ shards }: TheArmoryProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-xs tracking-[0.3em] text-muted-foreground uppercase px-1">THE_ARMORY</h2>
      <div className="grid grid-cols-2 gap-3">
        <AnimatePresence mode="popLayout">
          {shards.map((shardState, index) => {
            const config = stateConfig[shardState]
            const shardId = index + 1
            return (
              <motion.div
                key={shardId}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`
                  relative p-4 rounded-lg
                  bg-card backdrop-blur-xl
                  border border-border
                  ${config.glow}
                  transition-all duration-300
                `}
              >
                <div className="flex flex-col items-start gap-2">
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] text-muted-foreground tracking-wider">
                      SHARD_{String(shardId).padStart(2, "0")}
                    </span>
                    <span className={config.color}>{config.icon}</span>
                  </div>
                  <span className={`text-[10px] tracking-wider font-bold ${config.color}`}>{shardState}</span>
                </div>

                {/* Glowing border effect for active states */}
                {shardState !== "WAITING" && (
                  <motion.div
                    className="absolute inset-0 rounded-lg pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      background: `linear-gradient(135deg, transparent 40%, ${
                        shardState === "ANCHORED"
                          ? "rgba(212, 175, 55, 0.1)"
                          : shardState === "MINING_PIXELS"
                            ? "rgba(139, 92, 246, 0.1)"
                            : shardState === "ERROR"
                              ? "rgba(239, 68, 68, 0.1)"
                              : "rgba(250, 204, 21, 0.1)"
                      } 100%)`,
                    }}
                  />
                )}
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </section>
  )
}
