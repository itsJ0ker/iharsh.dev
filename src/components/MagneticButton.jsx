import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export function MagneticButton({ children, className = '', style = {}, onClick, ...props }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const { clientX, clientY } = e
    const { height, width, left, top } = ref.current.getBoundingClientRect()
    const middleX = clientX - (left + width / 2)
    const middleY = clientY - (top + height / 2)
    setPosition({ x: middleX * 0.35, y: middleY * 0.35 })
  }

  const reset = () => {
    setPosition({ x: 0, y: 0 })
  }

  const { x, y } = position

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 250, damping: 15, mass: 0.5 }}
      className={className}
      style={{ cursor: 'pointer', ...style }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  )
}
