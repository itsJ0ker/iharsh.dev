import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Spring physics for smooth trailing cursor ring
  const cursorX = useSpring(0, { stiffness: 400, damping: 28 })
  const cursorY = useSpring(0, { stiffness: 400, damping: 28 })

  const ringX = useSpring(0, { stiffness: 150, damping: 20 })
  const ringY = useSpring(0, { stiffness: 150, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      cursorX.set(clientX)
      cursorY.set(clientY)
      ringX.set(clientX)
      ringY.set(clientY)

      if (!isVisible) setIsVisible(true)
    }

    const handleMouseOver = (e) => {
      const target = e.target
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList?.contains('interactive') ||
        target.classList?.contains('glass-card') ||
        target.classList?.contains('glass-pill')
      ) {
        setIsHovered(true)
      } else {
        setIsHovered(false)
      }
    }

    const handleMouseLeave = () => setIsVisible(false)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [cursorX, cursorY, ringX, ringY, isVisible])

  if (!isVisible) return null

  return (
    <>
      {/* Background Radial Mouse Spotlight */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${ringX.get()}px ${ringY.get()}px, rgba(139, 92, 246, 0.07), rgba(6, 182, 212, 0.03) 40%, transparent 75%)`,
        }}
      />

      {/* Trailing Outer Ring */}
      <motion.div
        className="pointer-events-none fixed z-50 rounded-full border border-purple-400/40 backdrop-blur-[2px]"
        style={{
          left: ringX,
          top: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovered ? 44 : 26,
          height: isHovered ? 44 : 26,
          backgroundColor: isHovered ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
          borderColor: isHovered ? 'rgba(6, 182, 212, 0.7)' : 'rgba(139, 92, 246, 0.4)',
          boxShadow: isHovered ? '0 0 25px rgba(6, 182, 212, 0.4)' : 'none',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />

      {/* Center Precision Dot */}
      <motion.div
        className="pointer-events-none fixed z-50 rounded-full bg-cyan-400"
        style={{
          left: cursorX,
          top: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovered ? 6 : 4,
          height: isHovered ? 6 : 4,
          boxShadow: '0 0 10px rgba(6, 182, 212, 0.9)',
        }}
      />
    </>
  )
}
