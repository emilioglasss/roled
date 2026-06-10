'use client'
import { motion } from 'framer-motion'

const blobs = [
  { left: '10%',  top: '20%',  size: 700, delay: 0,   duration: 20, color: 'rgba(201,169,110,0.07)' },
  { left: '65%',  top: '55%',  size: 600, delay: 3,   duration: 25, color: 'rgba(160,130,80,0.05)'  },
  { left: '45%',  top: '8%',   size: 800, delay: 6,   duration: 30, color: 'rgba(201,169,110,0.04)' },
  { left: '80%',  top: '15%',  size: 450, delay: 1.5, duration: 22, color: 'rgba(180,150,100,0.06)' },
  { left: '15%',  top: '75%',  size: 550, delay: 4,   duration: 28, color: 'rgba(201,169,110,0.05)' },
  { left: '55%',  top: '80%',  size: 500, delay: 2,   duration: 18, color: 'rgba(140,110,70,0.04)'  },
]

export default function AnimatedLiquidBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: blob.left,
            top: blob.top,
            width: blob.size,
            height: blob.size,
            background: blob.color,
            filter: 'blur(90px)',
            transform: 'translate(-50%, -50%)',
            willChange: 'transform',
          }}
          animate={{
            x: [0, 60, -80, 50, -30, 0],
            y: [0, -70, 50, -40, 60, 0],
            scale: [1, 1.1, 0.92, 1.08, 0.95, 1],
          }}
          transition={{
            duration: blob.duration,
            delay: blob.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(201,169,110,0.04) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}
