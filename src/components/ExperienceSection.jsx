import { useEffect, useRef } from 'react'
import { Briefcase, Calendar, Award, CheckCircle } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const EXPERIENCES = [
  {
    id: 1,
    role: 'Development Head',
    company: 'Avyukt – Gaming Society, BVIMR',
    period: 'August 2025 — July 2026',
    type: 'Development Leadership',
    location: 'Delhi, India',
    highlights: [
      'Spearheaded end-to-end development and maintenance of the official society website using Next.js 16, React 19, Tailwind CSS, and Supabase, establishing a scalable architecture.',
      'Introduced Git-based collaborative workflows, conducted code reviews, and mentored junior developers — improving team velocity and code quality.',
      'Designed responsive, accessible UI components ensuring consistent performance across desktop and mobile platforms.',
    ],
  },
  {
    id: 2,
    role: 'Lead Developer (Event Technology Platform)',
    company: 'Renaissance-TechSpan 2026, BVIMR',
    period: 'Feb 2026 — Mar 2026',
    type: 'Event Technology',
    location: 'Delhi, India',
    highlights: [
      'Architected and delivered a full-stack event management platform from concept to production within a compressed 4-week timeline for a festival of 2,500+ participants.',
      'Engineered QR-based digital passes with PRN-linked identity verification, real-time check-ins, and automated Nodemailer email delivery.',
      'Built role-based admin dashboards with attendance analytics, Excel report export, and PostgreSQL RPC functions for high-throughput database operations.',
      'Coordinated deployment, monitoring, and live issue resolution during the event, achieving zero downtime over the two-day period.',
    ],
  },
]

export function ExperienceSection() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  // GSAP Timeline Drawing & Cards reveal ScrollTriggers
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // 1. Reveal Section Header
      gsap.fromTo('.exp-header-el',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )

      // 2. Animate timeline height drawing as user scrolls
      gsap.fromTo('.timeline-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 30%',
            end: 'bottom 60%',
            scrub: true,
          }
        }
      )

      // 3. Stagger reveal timeline items
      const items = gsap.utils.toArray('.timeline-item-wrapper')
      items.forEach((item) => {
        const dot = item.querySelector('.timeline-node-dot')
        const card = item.querySelector('.timeline-card')

        // Node dot popup
        gsap.fromTo(dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
            }
          }
        )

        // Card slide-in
        gsap.fromTo(card,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 75%',
            }
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="relative pt-12 pb-28 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="exp-header-el font-heading text-4xl sm:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-2xl leading-tight">
            Milestones &amp; <span className="text-purple-700 dark:text-cyan-400">Track Record</span>
          </h2>
          <p className="exp-header-el mt-4 text-slate-800 dark:text-slate-200 text-sm sm:text-base font-bold">
            Academic foundation paired with practical AI and web application development.
          </p>
        </div>

        {/* Timeline Track Container */}
        <div ref={trackRef} className="relative ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {/* Static Background Track line */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-300 dark:bg-neutral-800 -translate-x-1/2 rounded-full" />
          
          {/* Active progress track line matching theme animated by GSAP ScrollTrigger */}
          <div className="timeline-progress-line absolute left-0 top-0 bottom-0 w-1 bg-purple-700 dark:bg-cyan-400 origin-top -translate-x-1/2 scale-y-0 rounded-full" />

          {/* Timeline Nodes */}
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="timeline-item-wrapper relative group"
            >
              {/* Node Anchor Dot */}
              <div className="timeline-node-dot absolute -left-[35px] sm:-left-[51px] top-4 w-6 h-6 rounded-none bg-slate-950 dark:bg-white border-2 border-slate-950 dark:border-neutral-800 flex items-center justify-center shadow-lg z-20">
                <span className="w-2.5 h-2.5 bg-purple-600 dark:bg-cyan-400" />
              </div>

              {/* Brutalist Offset Shadow Layer */}
              <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

              {/* Experience Brutalist Card */}
              <div className="timeline-card relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-8 shadow-2xl text-slate-950 dark:text-white transition-colors duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b-2 border-slate-950/10 dark:border-neutral-800">
                  <div>
                    <span className="font-mono text-xs font-black text-purple-700 dark:text-cyan-400 uppercase tracking-wider block">
                      {exp.company}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-black text-slate-950 dark:text-white mt-0.5">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono font-black text-slate-950 dark:text-slate-300">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-body font-bold">
                      <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
