import { useEffect, useState, useRef } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function FloatingParticles({ count = 25 }) {
  const particles = Array.from({ length: count }, (_, i) => {
    const size = Math.random() * 3 + 1
    const left = Math.random() * 100
    const delay = Math.random() * 10
    const duration = Math.random() * 14 + 10

    return (
      <div
        key={i}
        className="particle animate-float-particle"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}%`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          background: i % 2 === 0 ? 'var(--accent-purple)' : 'var(--accent-cyan)',
          position: 'absolute',
          bottom: '-10px',
          opacity: 0.35,
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />
    )
  })

  return <div className="particle-container">{particles}</div>
}

export function HeroSection() {
  const [typingText, setTypingText] = useState('')
  const phrases = [
    'AI Engineer & Systems Specialist',
    'BCA Student @ Data Science',
    'Machine Learning Practitioner',
    'Full-Stack Developer',
  ]
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  // Refs for GSAP
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const headlineRef = useRef(null)
  const bioRef = useRef(null)
  const statsRef = useRef(null)
  const buttonsRef = useRef(null)
  const acceptRef = useRef(null)
  const stickerRef = useRef(null)

  // Typing effect loop
  useEffect(() => {
    const currentPhrase = phrases[phraseIdx]
    const speed = isDeleting ? 35 : 75

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypingText(currentPhrase.slice(0, typingText.length + 1))
        if (typingText.length + 1 === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        setTypingText(currentPhrase.slice(0, typingText.length - 1))
        if (typingText.length - 1 === 0) {
          setIsDeleting(false)
          setPhraseIdx((prev) => (prev + 1) % phrases.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [typingText, isDeleting, phraseIdx])

  // GSAP Animations (Entry + ScrollTrigger Parallax/Fade)
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // 1. Entry load animation timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } })

      tl.fromTo(headlineRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1 })
        .fromTo(bioRef.current, { y: 35, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
        .fromTo(statsRef.current, { y: 25, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
        .fromTo(buttonsRef.current, { y: 25, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
        .fromTo(acceptRef.current, { opacity: 0 }, { opacity: 1, duration: 1 }, '-=0.4')
        .fromTo(stickerRef.current, { scale: 0, rotation: 0, opacity: 0 }, { scale: 1, rotation: -12, opacity: 1, duration: 0.6 }, '-=0.8')
        .fromTo('.geometry-shape', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.6 }, '-=0.8')

      // 2. ScrollTrigger - Parallax on wireframe elements
      gsap.to('.shape-1', {
        y: -180,
        rotation: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })

      gsap.to('.shape-2', {
        y: 120,
        rotation: -45,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })

      gsap.to('.shape-3', {
        y: -100,
        rotation: 120,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })

      // 3. ScrollTrigger - Sticker Parallax
      gsap.to(stickerRef.current, {
        y: 160,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })

      // 4. ScrollTrigger - Blueprint Grid shifting
      gsap.to(sectionRef.current, {
        backgroundPosition: '50% 120px',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })

      // 5. ScrollTrigger - Hero text fading and scaling down on scroll
      gsap.to(contentRef.current, {
        opacity: 0,
        y: -40,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom 25%',
          scrub: true,
        }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="sticky top-0 min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 z-0"
    >
      <FloatingParticles count={30} />

      {/* Floating Geometry Wireframes */}
      <div className="geometry-shape shape-1 absolute top-28 left-[8%] w-16 h-16 border-4 border-slate-950 dark:border-white/20 bg-purple-500/10 rotate-12 hidden md:block" />
      <div className="geometry-shape shape-2 absolute top-44 right-[12%] w-20 h-20 border-4 border-slate-950 dark:border-white/20 bg-yellow-400/20 rounded-full hidden lg:block" />
      <div className="geometry-shape shape-3 absolute bottom-32 left-[15%] w-14 h-14 border-4 border-slate-950 dark:border-white/20 bg-cyan-400/20 rotate-45 hidden md:block" />

      {/* Rotated High-Contrast Tag Sticker */}
      <div
        ref={stickerRef}
        className="absolute top-24 right-4 sm:top-28 sm:right-10 -rotate-12 border-2 border-slate-950 dark:border-white bg-yellow-400 text-black font-black px-4 py-1.5 text-xs sm:text-sm font-mono tracking-widest uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_#fff] z-20"
      >
        AI Engineer &amp; Full Stack
      </div>

      {/* Main Hero Container */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-left flex flex-col justify-center min-h-[80vh] w-full"
      >
        {/* Giant Headline */}
        <div ref={headlineRef} className="max-w-5xl">
          <h1 className="font-heading text-6xl sm:text-8xl md:text-9xl font-black leading-[0.88] tracking-tighter text-slate-950 dark:text-white uppercase">
            HARSH <br />
            <span className="text-purple-700 dark:text-cyan-400">DEVELOPER</span>
          </h1>

          {/* Typing Subtitle Line */}
          <div className="mt-4 flex items-center gap-2">
            <span className="font-mono text-lg sm:text-2xl font-black text-yellow-600 dark:text-yellow-400">
              {typingText}
              <span className="typing-cursor" />
            </span>
          </div>
        </div>

        {/* High-Contrast Highlight Bio Box */}
        <div
          ref={bioRef}
          className="mt-8 max-w-2xl border-l-[4px] border-slate-950 dark:border-white pl-4 sm:pl-6"
        >
          <p className="text-base sm:text-xl font-sans font-black leading-relaxed text-slate-950 dark:text-slate-100">
            I design and engineer{' '}
            <span className="bg-yellow-400 text-black px-2 py-0.5 font-black uppercase border border-slate-950">SCALABLE</span>{' '}
            AI models &amp; full-stack systems that don't die in prod — they{' '}
            <span className="bg-slate-950 dark:bg-white text-white dark:text-black px-2 py-0.5 -rotate-1 inline-block font-black uppercase">WORK</span>.
          </p>
        </div>

        {/* Stats Badges Row with Brutalist Offset Shadow Cards */}
        <div ref={statsRef} className="mt-6 flex flex-wrap gap-4 font-mono font-black text-xs sm:text-sm">
          <div className="relative group">
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2 translate-y-2 pointer-events-none group-hover:translate-x-3 group-hover:translate-y-3 transition-transform" />
            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700 px-5 py-2.5 text-slate-950 dark:text-white flex items-center">
              <span className="text-purple-700 dark:text-cyan-400 text-xl font-mono font-black mr-2">4+</span>
              AI PROJECTS
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2 translate-y-2 pointer-events-none group-hover:translate-x-3 group-hover:translate-y-3 transition-transform" />
            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700 px-5 py-2.5 text-slate-950 dark:text-white flex items-center">
              <span className="text-purple-700 dark:text-cyan-400 text-xl font-mono font-black mr-2">2+</span>
              YEARS DEV
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div ref={buttonsRef} className="mt-8 flex flex-wrap gap-4 items-center">
          <a
            href="#projects"
            className="group border-2 border-slate-950 dark:border-white bg-slate-950 dark:bg-white px-7 py-3.5 text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-white dark:text-black shadow-[4px_4px_0px_0px_#ca8a04] dark:shadow-[4px_4px_0px_0px_#facc15] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>VIEW WORK</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="border-2 border-slate-950 dark:border-white bg-yellow-400 text-black px-7 py-3.5 text-xs sm:text-sm font-mono font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_#fff] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
          >
            CONTACT
          </a>

          <a
            href="#about"
            className="border-2 border-slate-950 dark:border-white bg-white dark:bg-[#141418] text-slate-950 dark:text-white px-5 py-3.5 text-xs sm:text-sm font-mono font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.8)] hover:bg-slate-100 transition-all cursor-pointer inline-flex items-center gap-1.5"
          >
            <ChevronDown className="w-4 h-4 animate-bounce" />
            <span>SCROLL</span>
          </a>
        </div>

        {/* Live Accepting Projects Bar */}
        <div
          ref={acceptRef}
          className="mt-12 flex items-center gap-3 text-xs font-mono font-black text-slate-950 dark:text-slate-300"
        >
          <div className="h-3.5 w-3.5 rounded-none bg-emerald-500 animate-pulse border-2 border-slate-950 dark:border-white" />
          <span className="uppercase tracking-wider">Currently Accepting New Projects &amp; AI Roles</span>
        </div>
      </div>
    </section>
  )
}
