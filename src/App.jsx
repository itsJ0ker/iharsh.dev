import { useEffect, useState, useCallback } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import { CustomCursor } from '@/components/CustomCursor'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { TechStackSection } from '@/components/TechStackSection'
import { AboutSection } from '@/components/AboutSection'
import { InteractiveTerminal } from '@/components/InteractiveTerminal'
import { ContactSection } from '@/components/ContactSection'
import { CinematicFooter } from '@/components/CinematicFooter'
import { ResumePage } from '@/components/ResumePage'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { getSectionId, isRouteHash, parseRoute } from '@/lib/routing'

import './index.css'

const HEADER_OFFSET = -80

export default function App() {
  const prefersReducedMotion = useReducedMotion()

  // Routing State based on URL Hash ('/' or '/resume')
  const [route, setRoute] = useState(() => parseRoute(window.location.hash))

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseRoute(window.location.hash)
      setRoute(nextRoute)

      // If hash is a section anchor on home route, scroll safely to it
      const sectionId = getSectionId(window.location.hash)
      if (nextRoute === '/' && sectionId) {
        requestAnimationFrame(() => {
          const el = document.getElementById(sectionId)
          if (!el) return
          if (window.lenis && !prefersReducedMotion) {
            window.lenis.scrollTo(el, { offset: HEADER_OFFSET, duration: 0.9 })
          } else {
            const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET
            window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? 'auto' : 'smooth' })
          }
        })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [prefersReducedMotion])

  // Theme State: 'dark' by default, switchable to 'light'
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage errors (e.g., private browsing)
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  // Refresh ScrollTrigger when theme changes to ensure layout stays synced
  useEffect(() => {
    if (prefersReducedMotion) return
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 350)
    return () => clearTimeout(timer)
  }, [theme, prefersReducedMotion])

  // Custom layout-changed event listener to allow child tabs/filters to trigger ScrollTrigger updates
  useEffect(() => {
    if (prefersReducedMotion) return
    const handleLayoutChange = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('layout-changed', handleLayoutChange)
    return () => window.removeEventListener('layout-changed', handleLayoutChange)
  }, [prefersReducedMotion])

  // Initialize Lenis smooth scroll only when reduced motion is NOT requested
  useEffect(() => {
    const scrollToSection = (targetEl) => {
      if (window.lenis && !prefersReducedMotion) {
        window.lenis.scrollTo(targetEl, { offset: HEADER_OFFSET, duration: 1.0 })
      } else {
        const top = targetEl.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET
        window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? 'auto' : 'smooth' })
      }
    }

    // Safe global anchor handler: strictly separates route hashes (#/, #/resume) from section IDs (#projects)
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a')
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || !href.startsWith('#')) return

      // Route hashes are handled by browser hash history + hashchange listener
      if (isRouteHash(href)) {
        return
      }

      const sectionId = getSectionId(href)
      if (!sectionId) return

      // If currently on resume route, navigate home first and let hashchange scroll
      if (route === '/resume') {
        e.preventDefault()
        window.location.hash = href
        return
      }

      const targetEl = document.getElementById(sectionId)
      if (targetEl) {
        e.preventDefault()
        if (window.history && window.history.pushState) {
          window.history.pushState(null, '', href)
        }
        scrollToSection(targetEl)
      }
    }

    document.addEventListener('click', handleAnchorClick)

    if (prefersReducedMotion) {
      return () => {
        document.removeEventListener('click', handleAnchorClick)
      }
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    window.lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const updateRaf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateRaf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      window.lenis = null
      gsap.ticker.remove(updateRaf)
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [prefersReducedMotion, route])

  const isResumePage = route === '/resume'

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-dark)] text-[var(--text-main)] transition-colors duration-300 overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-yellow-400 focus:text-black focus:font-mono focus:text-xs focus:font-black focus:border-2 focus:border-slate-950"
        >
          Skip to main content
        </a>

        {/* Custom Mouse Cursor Spotlight (disabled on touch/coarse & reduced motion) */}
        <CustomCursor />

        {isResumePage ? (
          <ResumePage theme={theme} toggleTheme={toggleTheme} />
        ) : (
          <>
            <Navbar theme={theme} toggleTheme={toggleTheme} />

            {/* Recruiter-first ordering: Hero -> Projects -> Experience -> Skillset -> About -> Terminal -> Contact */}
            <main id="main-content" className="relative z-10">
              <HeroSection />
              <ProjectsSection />
              <ExperienceSection />
              <TechStackSection />
              <AboutSection />
              <InteractiveTerminal />
              <ContactSection />
            </main>

            <CinematicFooter />
          </>
        )}
      </div>
    </MotionConfig>
  )
}
