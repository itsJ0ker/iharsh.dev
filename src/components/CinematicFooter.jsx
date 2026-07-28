import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUp } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function MarqueeTrack() {
  return (
    <div className="flex items-center gap-12 px-6 text-xs font-mono font-black uppercase tracking-[0.25em] text-slate-950 dark:text-white whitespace-nowrap">
      <span>AI &amp; Machine Learning</span> <span className="text-purple-700 dark:text-purple-400">✦</span>
      <span>Full-Stack Development</span> <span className="text-purple-700 dark:text-cyan-400">✦</span>
      <span>PyTorch &amp; TensorFlow</span> <span className="text-pink-600 dark:text-pink-400">✦</span>
      <span>TypeScript &amp; React</span> <span className="text-emerald-600 dark:text-emerald-400">✦</span>
      <span>Building The Future</span> <span className="text-purple-700 dark:text-purple-400">✦</span>
      <span>Always Learning</span> <span className="text-purple-700 dark:text-cyan-400">✦</span>
    </div>
  )
}

export function CinematicFooter() {
  const wrapperRef = useRef(null)
  const giantTextRef = useRef(null)
  const headingRef = useRef(null)
  const linksRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !wrapperRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: '10vh', scale: 0.85, opacity: 0 },
        {
          y: '0vh',
          scale: 1,
          opacity: 1,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 80%',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      )

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 50%',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      )
    }, wrapperRef)

    return () => ctx.revert()
  }, [])

  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.5 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden bg-slate-100 dark:bg-[#050507] border-t-2 border-slate-950 dark:border-neutral-800"
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <footer className="relative flex flex-col justify-between overflow-hidden bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white py-16 px-4 sm:px-6 lg:px-8 min-h-[70vh] transition-colors duration-300">
        {/* Giant Background Text */}
        <div
          ref={giantTextRef}
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none text-[22vw] font-heading font-black leading-none tracking-tighter text-transparent"
          style={{
            WebkitTextStroke: '2px rgba(139, 92, 246, 0.2)',
            background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
            WebkitBackgroundClip: 'text',
          }}
        >
          HARSH
        </div>

        {/* Diagonal Marquee Top */}
        <div className="relative z-10 w-full overflow-hidden border-y-2 border-slate-950 dark:border-neutral-700 bg-white dark:bg-[#09090b] py-4 -rotate-1 scale-105 shadow-2xl mb-12">
          <div className="animate-marquee">
            <MarqueeTrack />
            <MarqueeTrack />
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center my-auto">
          <h2
            ref={headingRef}
            className="font-heading text-4xl sm:text-7xl font-black tracking-tight text-slate-950 dark:text-white mb-8"
          >
            Ready to build together?
          </h2>

          <div ref={linksRef} className="flex flex-wrap justify-center gap-3 max-w-2xl">
            <MagneticButton
              onClick={() => window.open('https://www.linkedin.com/in/notharsh/', '_blank')}
              className="py-3 px-6 text-xs font-mono font-black uppercase bg-white dark:bg-[#141418] text-slate-950 dark:text-white border-2 border-slate-950 dark:border-neutral-700 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer"
            >
              LinkedIn &rarr;
            </MagneticButton>

            <MagneticButton
              onClick={() => window.open('https://github.com/itsJ0ker', '_blank')}
              className="py-3 px-6 text-xs font-mono font-black uppercase bg-white dark:bg-[#141418] text-slate-950 dark:text-white border-2 border-slate-950 dark:border-neutral-700 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer"
            >
              GitHub &rarr;
            </MagneticButton>

            <MagneticButton
              onClick={() => window.open('https://www.instagram.com/iharsh.zip', '_blank')}
              className="py-3 px-6 text-xs font-mono font-black uppercase bg-white dark:bg-[#141418] text-slate-950 dark:text-white border-2 border-slate-950 dark:border-neutral-700 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer"
            >
              Instagram &rarr;
            </MagneticButton>

            <MagneticButton
              onClick={() => window.open('mailto:iharshbirla@gmail.com', '_blank')}
              className="py-3 px-6 text-xs font-mono font-black uppercase bg-slate-950 text-white dark:bg-white dark:text-black border-2 border-slate-950 dark:border-white shadow-[3px_3px_0px_0px_rgba(56,189,248,0.6)] cursor-pointer"
            >
              Email Me ✉
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full pt-16 flex flex-col sm:flex-row items-center justify-center text-center gap-4 border-t-2 border-slate-950/10 dark:border-neutral-800 text-xs font-mono font-black text-slate-950 dark:text-slate-300">
          <div>© 2026 Harsh. All rights reserved.</div>

          <MagneticButton
            onClick={scrollToTop}
            className="p-3 bg-white dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </MagneticButton>
        </div>
      </footer>
    </div>
  )
}
