import { useEffect, useState } from 'react'
import { motion, useSpring, useMotionTemplate } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const cursorX = useSpring(-100, { stiffness: 400, damping: 28 })
  const cursorY = useSpring(-100, { stiffness: 400, damping: 28 })

  const ringX = useSpring(-100, { stiffness: 150, damping: 20 })
  const ringY = useSpring(-100, { stiffness: 150, damping: 20 })

  const spotlightBg = useMotionTemplate`radial-gradient(650px circle at ${ringX}px ${ringY}px, rgba(139, 92, 246, 0.07), rgba(6, 182, 212, 0.03) 40%, transparent 75%)`

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const fineQuery = window.matchMedia('(pointer: fine) and (hover: hover)')
    setIsFinePointer(fineQuery.matches)

    const onChange = (e) => setIsFinePointer(e.matches)
    fineQuery.addEventListener('change', onChange)
    return () => fineQuery.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || !isFinePointer) return

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      ringX.set(e.clientX)
      ringY.set(e.clientY)
      setIsVisible(true)
    }

    const handleMouseOver = (e) => {
      const target = e.target
      if (target instanceof Element && target.closest('button, a, input, textarea, [role="tab"]')) {
        setIsHovered(true)
      } else {
        setIsHovered(false)
      }
    }

    const handleMouseLeave = () => setIsVisible(false)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [cursorX, cursorY, ringX, ringY, prefersReducedMotion, isFinePointer])

  if (prefersReducedMotion || !isFinePointer || !isVisible) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
        style={{ background: spotlightBg }}
      />

      <motion.div
        aria-hidden="true"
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

      <motion.div
        aria-hidden="true"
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
