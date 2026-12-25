import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUp } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function MarqueeTrack() {
  return (
    <div className="flex items-center gap-10 px-6 text-xs font-mono font-black uppercase tracking-[0.2em] text-slate-950 dark:text-white whitespace-nowrap">
      <span>Full-Stack Development</span> <span className="text-purple-700 dark:text-purple-400" aria-hidden="true">✦</span>
      <span>Applied AI &amp; Automation</span> <span className="text-cyan-700 dark:text-cyan-400" aria-hidden="true">✦</span>
      <span>React · Next.js · TypeScript</span> <span className="text-pink-700 dark:text-pink-400" aria-hidden="true">✦</span>
      <span>Python · FastAPI · PostgreSQL</span> <span className="text-emerald-700 dark:text-emerald-400" aria-hidden="true">✦</span>
      <span>Cloudflare Workers · Supabase</span> <span className="text-purple-700 dark:text-purple-400" aria-hidden="true">✦</span>
    </div>
  )
}

export function CinematicFooter() {
  const prefersReducedMotion = useReducedMotion()
  const wrapperRef = useRef(null)
  const giantTextRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !wrapperRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: '8vh', scale: 0.9, opacity: 0.3 },
        {
          y: '0vh',
          scale: 1,
          opacity: 1,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 90%',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      )
    }, wrapperRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const scrollToTop = () => {
    if (window.lenis && !prefersReducedMotion) {
      window.lenis.scrollTo(0, { duration: 1.0 })
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden bg-slate-100 dark:bg-[#050507] border-t-2 border-slate-950 dark:border-neutral-800"
    >
      <footer className="relative flex flex-col justify-between overflow-hidden bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white py-14 px-4 sm:px-6 lg:px-8 min-h-[55vh] transition-colors duration-300">
        {/* Decorative Giant Background Text */}
        <div
          ref={giantTextRef}
          aria-hidden="true"
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none text-[22vw] font-heading font-black leading-none tracking-tighter text-transparent"
          style={{
            WebkitTextStroke: '2px rgba(139, 92, 246, 0.18)',
            background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.12) 0%, transparent 70%)',
            WebkitBackgroundClip: 'text',
          }}
        >
          HARSH
        </div>

        {/* Marquee Top */}
        <div className="relative z-10 w-full overflow-hidden border-y-2 border-slate-950 dark:border-neutral-700 bg-white dark:bg-[#09090b] py-3.5 -rotate-1 scale-105 shadow-xl mb-10" aria-hidden="true">
          <div className={prefersReducedMotion ? 'flex justify-center flex-wrap' : 'animate-marquee'}>
            <MarqueeTrack />
            {!prefersReducedMotion && <MarqueeTrack />}
          </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center my-auto py-6">
          <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white mb-6">
            Ready to build together?
          </h2>

          <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center py-2.5 px-5 text-xs font-mono font-black uppercase bg-white dark:bg-[#141418] text-slate-950 dark:text-white border-2 border-slate-950 dark:border-neutral-700 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              LinkedIn &rarr;
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center py-2.5 px-5 text-xs font-mono font-black uppercase bg-white dark:bg-[#141418] text-slate-950 dark:text-white border-2 border-slate-950 dark:border-neutral-700 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              GitHub &rarr;
            </a>

            <a
              href="#/resume"
              className="min-h-[44px] inline-flex items-center py-2.5 px-5 text-xs font-mono font-black uppercase bg-yellow-400 text-black border-2 border-slate-950 dark:border-white shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] hover:bg-slate-950 hover:text-white transition-colors"
            >
              Résumé &rarr;
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="min-h-[44px] inline-flex items-center py-2.5 px-5 text-xs font-mono font-black uppercase bg-slate-950 text-white dark:bg-white dark:text-black border-2 border-slate-950 dark:border-white shadow-[3px_3px_0px_0px_rgba(56,189,248,0.6)] hover:opacity-90 transition-opacity"
            >
              Email Me
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full pt-10 flex flex-col sm:flex-row items-center justify-between text-center gap-4 border-t-2 border-slate-950/10 dark:border-neutral-800 text-xs font-mono font-black text-slate-900 dark:text-slate-300">
          <div>© 2026 {PROFILE.name} · {PROFILE.domain}</div>

          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] min-w-[44px] p-3 bg-white dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer flex items-center justify-center hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  )
}
