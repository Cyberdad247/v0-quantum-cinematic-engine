"use client"

import { motion } from "framer-motion"

export function HudFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="pt-4 pb-2 border-t border-border"
    >
      <p className="text-[10px] text-center text-muted-foreground tracking-[0.25em] uppercase">
        Made by Invisioned Marketing inc.
      </p>
    </motion.footer>
  )
}
