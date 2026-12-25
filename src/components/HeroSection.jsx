import { useEffect, useState, useRef, useMemo } from 'react'
import { ArrowRight, Download, FileText } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const TYPING_PHRASES = PROFILE.hero.typingPhrases

function FloatingParticles({ count = 20 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: ((i * 17) % 3) + 1.5,
      left: (i * 37) % 100,
      delay: (i * 1.3) % 10,
      duration: ((i * 7) % 14) + 10,
      color: i % 2 === 0 ? 'var(--accent-purple)' : 'var(--accent-cyan)',
    }))
  }, [count])

  return (
    <div className="particle-container" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            background: p.color,
            position: 'absolute',
            bottom: '-10px',
            opacity: 0.3,
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
      ))}
    </div>
  )
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [typingText, setTypingText] = useState(TYPING_PHRASES[0])
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const headlineRef = useRef(null)
  const bioRef = useRef(null)
  const statsRef = useRef(null)
  const buttonsRef = useRef(null)
  const acceptRef = useRef(null)
  const stickerRef = useRef(null)

  // Typing effect loop (respects prefers-reduced-motion and cleans up timers cleanly)
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypingText(TYPING_PHRASES[0])
      return
    }

    const currentPhrase = TYPING_PHRASES[phraseIdx]
    const isFinishedTyping = !isDeleting && typingText === currentPhrase
    const speed = isFinishedTyping ? 1800 : isDeleting ? 35 : 70

    const timer = setTimeout(() => {
      if (isFinishedTyping) {
        setIsDeleting(true)
        return
      }

      if (!isDeleting) {
        setTypingText(currentPhrase.slice(0, typingText.length + 1))
      } else {
        const next = currentPhrase.slice(0, typingText.length - 1)
        setTypingText(next)
        if (next.length === 0) {
          setIsDeleting(false)
          setPhraseIdx((prev) => (prev + 1) % TYPING_PHRASES.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [typingText, isDeleting, phraseIdx, prefersReducedMotion])

  // GSAP Animations (skipped cleanly when reduced motion is requested)
  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } })

      tl.fromTo(headlineRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1 })
        .fromTo(bioRef.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.5')
        .fromTo(statsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.5')
        .fromTo(buttonsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.5')
        .fromTo(acceptRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.3')
        .fromTo(
          stickerRef.current,
          { scale: 0.8, rotation: 0, opacity: 0 },
          { scale: 1, rotation: -8, opacity: 1, duration: 0.5 },
          '-=0.7'
        )
        .fromTo(
          '.geometry-shape',
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.1, duration: 0.5 },
          '-=0.7'
        )

      gsap.to('.shape-1', {
        y: -140,
        rotation: 45,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.to('.shape-2', {
        y: 100,
        rotation: -35,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.to('.shape-3', {
        y: -80,
        rotation: 90,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.to(stickerRef.current, {
        y: 100,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.to(contentRef.current, {
        opacity: 0.15,
        y: -30,
        scale: 0.97,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom 25%', scrub: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 z-0"
    >
      {!prefersReducedMotion && <FloatingParticles count={22} />}

      {/* Floating Geometry Wireframes */}
      <div aria-hidden="true" className="geometry-shape shape-1 absolute top-28 left-[8%] w-16 h-16 border-4 border-slate-950 dark:border-white/20 bg-purple-500/10 rotate-12 hidden md:block" />
      <div aria-hidden="true" className="geometry-shape shape-2 absolute top-44 right-[12%] w-20 h-20 border-4 border-slate-950 dark:border-white/20 bg-yellow-400/20 rounded-full hidden lg:block" />
      <div aria-hidden="true" className="geometry-shape shape-3 absolute bottom-28 left-[15%] w-14 h-14 border-4 border-slate-950 dark:border-white/20 bg-cyan-400/20 rotate-45 hidden md:block" />

      {/* Rotated High-Contrast Tag Sticker */}
      <div
        ref={stickerRef}
        className="hidden sm:block absolute top-24 right-6 lg:right-10 -rotate-6 border-2 border-slate-950 dark:border-white bg-yellow-400 text-black font-black px-4 py-1.5 text-xs sm:text-sm font-mono tracking-widest uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_#fff] z-20"
      >
        {PROFILE.hero.sticker}
      </div>

      {/* Main Hero Container */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-left flex flex-col justify-center w-full"
      >
        <div ref={headlineRef} className="max-w-5xl">
          <p className="font-mono text-xs sm:text-sm font-black uppercase tracking-widest text-purple-700 dark:text-cyan-400 mb-3">
            Harsh · {PROFILE.location} · BCA Graduate (2026)
          </p>

          <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter text-slate-950 dark:text-white uppercase">
            HARSH <br />
            <span className="text-purple-700 dark:text-cyan-400">DEVELOPER</span>
          </h1>

          {/* Typing Subtitle Line */}
          <div className="mt-4 min-h-[2rem] flex items-center gap-2">
            <span className="font-mono text-base sm:text-xl md:text-2xl font-black text-yellow-700 dark:text-yellow-400">
              {typingText}
              {!prefersReducedMotion && <span className="typing-cursor" aria-hidden="true" />}
            </span>
          </div>
        </div>

        {/* High-Contrast Bio Box */}
        <div
          ref={bioRef}
          className="mt-6 max-w-2xl border-l-[4px] border-slate-950 dark:border-white pl-4 sm:pl-6"
        >
          <p className="text-base sm:text-xl font-sans font-bold leading-relaxed text-slate-900 dark:text-slate-100">
            {PROFILE.hero.bioLead}
          </p>
        </div>

        {/* Grounded Evidence Badges */}
        <div ref={statsRef} className="mt-6 flex flex-wrap gap-4 font-mono font-black text-xs sm:text-sm">
          {PROFILE.hero.stats.map((stat) => (
            <div key={stat.label} className="relative group">
              <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2 translate-y-2 pointer-events-none" />
              <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700 px-4 sm:px-5 py-2.5 text-slate-950 dark:text-white flex items-center">
                <span className="text-purple-700 dark:text-cyan-400 text-lg sm:text-xl font-mono font-black mr-2">
                  {stat.value}
                </span>
                <span className="uppercase">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Prominent Action Buttons Row */}
        <div ref={buttonsRef} className="mt-8 flex flex-wrap gap-3 sm:gap-4 items-center">
          <a
            href="#projects"
            className="group min-h-[48px] border-2 border-slate-950 dark:border-white bg-slate-950 dark:bg-white px-6 sm:px-7 py-3 text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-white dark:text-black shadow-[4px_4px_0px_0px_#ca8a04] dark:shadow-[4px_4px_0px_0px_#facc15] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.resumePath}
            download="Harsh_Resume.pdf"
            className="min-h-[48px] border-2 border-slate-950 dark:border-white bg-yellow-400 text-black px-6 sm:px-7 py-3 text-xs sm:text-sm font-mono font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_#fff] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Résumé</span>
          </a>

          <a
            href="#/resume"
            className="min-h-[48px] border-2 border-slate-950 dark:border-white bg-white dark:bg-[#141418] text-slate-950 dark:text-white px-5 py-3 text-xs sm:text-sm font-mono font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] hover:bg-slate-100 dark:hover:bg-[#1e1e26] transition-all cursor-pointer inline-flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Preview</span>
          </a>
        </div>

        {/* Availability Line */}
        <div
          ref={acceptRef}
          className="mt-10 flex items-center gap-3 text-xs font-mono font-black text-slate-900 dark:text-slate-300"
        >
          <div className={`h-3 w-3 rounded-none bg-emerald-500 border-2 border-slate-950 dark:border-white shrink-0 ${prefersReducedMotion ? '' : 'animate-pulse'}`} aria-hidden="true" />
          <span className="uppercase tracking-wider">{PROFILE.availability}</span>
        </div>
      </div>
    </section>
  )
}
