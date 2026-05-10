"use client"

import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

export function LoadingState({ message = "Scanning Bangalore for developer events..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="relative h-24 w-24">
        {/* Outer glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-full bg-cyan-500/20 blur-xl"
        />
        
        {/* Spinning border */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full border-t-2 border-r-2 border-cyan-500"
        />

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
        </div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 space-y-2"
      >
        <p className="text-xl font-medium text-white">{message}</p>
        <p className="text-sm text-zinc-500">This might take a moment as we scrape live data.</p>
      </motion.div>

      {/* Progress bar simulation */}
      <div className="mt-8 h-1 w-64 overflow-hidden rounded-full bg-zinc-800">
        <motion.div
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full w-1/2 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
        />
      </div>
    </div>
  )
}
