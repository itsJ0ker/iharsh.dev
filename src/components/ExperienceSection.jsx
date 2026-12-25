import { useEffect, useRef } from 'react'
import { Calendar, CheckCircle } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EXPERIENCES } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-header-el',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        }
      )

      gsap.fromTo(
        '.timeline-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: trackRef.current, start: 'top 30%', end: 'bottom 60%', scrub: true },
        }
      )

      const items = gsap.utils.toArray('.timeline-item-wrapper')
      items.forEach((item) => {
        const dot = item.querySelector('.timeline-node-dot')
        const card = item.querySelector('.timeline-card')

        gsap.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: 'back.out(2)',
            scrollTrigger: { trigger: item, start: 'top 82%' },
          }
        )

        gsap.fromTo(
          card,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 80%' },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <span className="exp-header-el font-mono text-xs font-black uppercase tracking-widest text-purple-700 dark:text-cyan-400 mb-2">
            02 // Experience &amp; Leadership
          </span>
          <h2 className="exp-header-el font-heading text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-2xl leading-tight">
            Work &amp; <span className="text-purple-700 dark:text-cyan-400">Track Record</span>
          </h2>
          <p className="exp-header-el mt-3 text-slate-800 dark:text-slate-200 text-sm sm:text-base font-bold max-w-xl">
            Independent freelance web development alongside college student leadership and event engineering.
          </p>
        </div>

        {/* Timeline Track Container */}
        <div ref={trackRef} className="relative ml-3 sm:ml-8 space-y-10 pl-6 sm:pl-10">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-300 dark:bg-neutral-800 -translate-x-1/2 rounded-full" aria-hidden="true" />
          <div
            className={`timeline-progress-line absolute left-0 top-0 bottom-0 w-1 bg-purple-700 dark:bg-cyan-400 origin-top -translate-x-1/2 rounded-full ${prefersReducedMotion ? 'scale-y-100' : 'scale-y-0'}`}
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="timeline-item-wrapper relative group">
              <div
                aria-hidden="true"
                className="timeline-node-dot absolute -left-[34px] sm:-left-[50px] top-4 w-5 h-5 sm:w-6 sm:h-6 rounded-none bg-slate-950 dark:bg-white border-2 border-slate-950 dark:border-neutral-800 flex items-center justify-center shadow-lg z-20"
              >
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-purple-600 dark:bg-cyan-400" />
              </div>

              <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none group-hover:translate-x-3.5 group-hover:translate-y-3.5 transition-transform duration-300" />

              <div className="timeline-card relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-5 sm:p-8 shadow-2xl text-slate-950 dark:text-white transition-colors duration-300">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3 pb-3 border-b-2 border-slate-950/10 dark:border-neutral-800">
                  <div>
                    <span className="font-mono text-xs font-black text-purple-700 dark:text-cyan-400 uppercase tracking-wider block">
                      {exp.organization}
                    </span>
                    <h3 className="font-heading text-lg sm:text-2xl font-black text-slate-950 dark:text-white mt-0.5">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono font-black text-slate-950 dark:text-slate-300">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="px-2 py-0.5 bg-yellow-400 text-black border-2 border-slate-950 dark:border-white">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-body font-bold leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
