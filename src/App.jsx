import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

import { CustomCursor } from '@/components/CustomCursor'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { TechStackSection } from '@/components/TechStackSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { InteractiveTerminal } from '@/components/InteractiveTerminal'
import { ContactSection } from '@/components/ContactSection'
import { CinematicFooter } from '@/components/CinematicFooter'
import { ResumePage } from '@/components/ResumePage'

import './index.css'

export default function App() {
  // Routing State based on URL Hash
  const [currentHash, setCurrentHash] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Theme State: 'dark' by default, switchable to 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  // Refresh ScrollTrigger when theme changes to ensure layout colors/styles sync correctly
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 450) // Wait for CSS theme transition to finish (400ms)
    return () => clearTimeout(timer)
  }, [theme])

  // Custom layout-changed event listener to allow child tabs/filters to trigger ScrollTrigger updates
  useEffect(() => {
    const handleLayoutChange = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('layout-changed', handleLayoutChange)
    return () => window.removeEventListener('layout-changed', handleLayoutChange)
  }, [])

  // Initialize Lenis smooth scroll for 60fps inertia scrolling and sync with GSAP
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    window.lenis = lenis

    // Sync Lenis scroll update with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Synchronize GSAP ticker with Lenis requestAnimationFrame
    const updateRaf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateRaf)
    gsap.ticker.lagSmoothing(0)

    // Handle global anchor navigation smoothly with Lenis
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a')
      if (!target) return
      const href = target.getAttribute('href')
      if (href && href.startsWith('#')) {
        const targetEl = document.querySelector(href)
        if (targetEl) {
          e.preventDefault()
          lenis.scrollTo(targetEl, { duration: 1.2 })
        }
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      lenis.destroy()
      window.lenis = null
      gsap.ticker.remove(updateRaf)
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])

  const isResumePage = currentHash === '#/resume'

  return (
    <div className="relative min-h-screen bg-[var(--bg-dark)] text-[var(--text-main)] transition-colors duration-400 overflow-x-clip">
      {/* Custom Mouse Cursor Spotlight */}
      <CustomCursor />

      {isResumePage ? (
        <ResumePage />
      ) : (
        <>
          {/* Glassmorphic Navigation Bar matching Reference */}
          <Navbar theme={theme} toggleTheme={toggleTheme} />

          {/* Main Content Sections */}
          <main className="relative z-10">
            <HeroSection />
            <AboutSection />
            <TechStackSection />
            <ProjectsSection />
            <ExperienceSection />
            <InteractiveTerminal />
            <ContactSection />
          </main>

          {/* Cinematic Footer Reveal */}
          <CinematicFooter />
        </>
      )}
    </div>
  )
}
