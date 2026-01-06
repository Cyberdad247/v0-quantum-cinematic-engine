"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Upload, Music, X } from "lucide-react"

export function TheInjector() {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile?.type.startsWith("audio/")) {
      setFile(droppedFile)
    }
  }, [])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile?.type.startsWith("audio/")) {
      setFile(selectedFile)
    }
  }, [])

  return (
    <section className="space-y-3">
      <h2 className="text-xs tracking-[0.3em] text-muted-foreground uppercase px-1">THE_INJECTOR</h2>

      <motion.label
        htmlFor="audio-upload"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        animate={{
          borderColor: isDragging ? "#D4AF37" : "rgba(212, 175, 55, 0.2)",
          boxShadow: isDragging
            ? "0 0 30px rgba(212, 175, 55, 0.4), inset 0 0 30px rgba(212, 175, 55, 0.1)"
            : "0 0 10px rgba(212, 175, 55, 0.1)",
        }}
        className={`
          relative flex flex-col items-center justify-center gap-3
          h-32 rounded-lg cursor-pointer
          bg-card backdrop-blur-xl
          border-2 border-dashed border-border
          transition-all duration-300
        `}
      >
        <input id="audio-upload" type="file" accept="audio/*" onChange={handleFileChange} className="sr-only" />

        {file ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-2"
          >
            <Music className="w-8 h-8 text-primary" />
            <span className="text-xs text-foreground truncate max-w-[200px]">{file.name}</span>
            <button
              onClick={(e) => {
                e.preventDefault()
                setFile(null)
              }}
              className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              REMOVE
            </button>
          </motion.div>
        ) : (
          <>
            <motion.div animate={{ y: isDragging ? -5 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
              <Upload className={`w-8 h-8 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
            </motion.div>
            <div className="text-center">
              <span className={`text-xs ${isDragging ? "text-primary" : "text-muted-foreground"}`}>
                DROP_AUDIO_FILE
              </span>
              <span className="block text-[10px] text-muted-foreground mt-1">or tap to browse</span>
            </div>
          </>
        )}

        {/* Animated corners */}
        <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-primary/50" />
        <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-primary/50" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-primary/50" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-primary/50" />
      </motion.label>
    </section>
  )
}
