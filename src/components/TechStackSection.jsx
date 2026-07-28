import { useState, useEffect, useRef } from 'react'
import { 
  Cpu, Code, Layers, BarChart3, Database, GitBranch, Terminal, 
  Zap, Globe, Paintbrush, Activity, ShieldAlert, Layers3
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const TECH_CATEGORIES = [
  { id: 'all', name: 'All Skills' },
  { id: 'ai', name: 'AI & Machine Learning' },
  { id: 'frontend', name: 'Frontend & Full-Stack' },
  { id: 'backend', name: 'Backend & Cloud' },
  { id: 'tools', name: 'Databases & Tools' },
]

const SKILLS = [
  // AI & ML
  { 
    name: 'Python', 
    category: 'ai', 
    level: 92, 
    status: 'Proficient', 
    why: 'Primary language for ML, scripting, and data pipelines.',
    icon: Code,
    featured: true
  },
  { 
    name: 'PyTorch', 
    category: 'ai', 
    level: 80, 
    status: 'Building', 
    why: 'Deep learning neural network modeling & research.',
    icon: Cpu,
    featured: true
  },
  { 
    name: 'TensorFlow', 
    category: 'ai', 
    level: 75, 
    status: 'Exploring', 
    why: 'Model deployment & production ML workflows.',
    icon: Layers
  },
  { 
    name: 'Scikit-Learn', 
    category: 'ai', 
    level: 88, 
    status: 'Proficient', 
    why: 'Classical machine learning algorithms & classification.',
    icon: Activity
  },
  { 
    name: 'Pandas & NumPy', 
    category: 'ai', 
    level: 90, 
    status: 'Proficient', 
    why: 'Data manipulation, vector math, and array computation.',
    icon: BarChart3
  },

  // Frontend & Full-Stack
  { 
    name: 'React', 
    category: 'frontend', 
    level: 90, 
    status: 'Proficient', 
    why: 'Building component-driven, responsive user interfaces.',
    icon: Layers3,
    featured: true
  },
  { 
    name: 'Next.js', 
    category: 'frontend', 
    level: 82, 
    status: 'Building', 
    why: 'Server-side rendering, SEO optimization, and API routes.',
    icon: Globe
  },
  { 
    name: 'TypeScript', 
    category: 'frontend', 
    level: 85, 
    status: 'Proficient', 
    why: 'Type-safe code that catches runtime bugs early.',
    icon: ShieldAlert,
    featured: true
  },
  { 
    name: 'JavaScript (ES6+)', 
    category: 'frontend', 
    level: 92, 
    status: 'Proficient', 
    why: 'Core web logic, asynchronous programming, DOM APIs.',
    icon: Code
  },
  { 
    name: 'Tailwind & Vanilla CSS', 
    category: 'frontend', 
    level: 88, 
    status: 'Proficient', 
    why: 'Rapid utility styling and pixel-perfect custom designs.',
    icon: Paintbrush
  },

  // Backend & Cloud
  { 
    name: 'Node.js & Express', 
    category: 'backend', 
    level: 85, 
    status: 'Proficient', 
    why: 'Scalable backend microservices and RESTful APIs.',
    icon: Terminal,
    featured: true
  },
  { 
    name: 'FastAPI', 
    category: 'backend', 
    level: 82, 
    status: 'Building', 
    why: 'High-performance async Python APIs for ML models.',
    icon: Zap,
    featured: true
  },
  { 
    name: 'Docker', 
    category: 'backend', 
    level: 75, 
    status: 'Exploring', 
    why: 'Containerizing applications for consistent deployment.',
    icon: Layers
  },
  { 
    name: 'REST APIs', 
    category: 'backend', 
    level: 90, 
    status: 'Proficient', 
    why: 'Designing clean endpoints and client-server contracts.',
    icon: Globe
  },

  // Databases & Tools
  { 
    name: 'PostgreSQL', 
    category: 'tools', 
    level: 82, 
    status: 'Building', 
    why: 'Relational database modeling, indexing, and queries.',
    icon: Database,
    featured: true
  },
  { 
    name: 'MongoDB', 
    category: 'tools', 
    level: 80, 
    status: 'Building', 
    why: 'NoSQL document storage for flexible JSON schemas.',
    icon: Database
  },
  { 
    name: 'Supabase', 
    category: 'tools', 
    level: 88, 
    status: 'Proficient', 
    why: 'Database hosting, authentication, Edge Functions, and real-time APIs.',
    icon: Database,
    featured: true
  },
  { 
    name: 'Git & GitHub', 
    category: 'tools', 
    level: 90, 
    status: 'Proficient', 
    why: 'Version control, branching strategies, and CI/CD.',
    icon: GitBranch,
    featured: true
  },
  { 
    name: 'VS Code & Linux', 
    category: 'tools', 
    level: 92, 
    status: 'Proficient', 
    why: 'Daily driver development environment & CLI tooling.',
    icon: Terminal
  },
]

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState('all')
  const [isExpanded, setIsExpanded] = useState(false)
  const [systemUptime, setSystemUptime] = useState('99.98%')
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  const filteredSkills = activeTab === 'all'
    ? (isExpanded ? SKILLS : SKILLS.filter((s) => s.featured))
    : SKILLS.filter((s) => s.category === activeTab)

  // Calculate statistics
  const averageProficiency = Math.round(
    SKILLS.reduce((acc, curr) => acc + curr.level, 0) / SKILLS.length
  )
  const totalTools = SKILLS.length
  const focusAreas = [...new Set(SKILLS.map(s => s.category))].length

  useEffect(() => {
    // Stagger render grid items
    const cards = gridRef.current?.children
    if (cards && cards.length > 0) {
      gsap.fromTo(cards, 
        { scale: 0.95, opacity: 0, y: 15 }, 
        { 
          scale: 1,
          opacity: 1, 
          y: 0,
          stagger: 0.03, 
          duration: 0.4, 
          ease: 'power2.out',
          overwrite: 'auto'
        }
      )
    }

    // Refresh ScrollTrigger heights after DOM re-renders
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('layout-changed'))
    }, 200)

    return () => clearTimeout(timer)
  }, [activeTab])

  // ScrollTrigger for section header & dashboard panel
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo('.stack-header-el', 
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.1,
          duration: 0.6, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )

      gsap.fromTo('.dashboard-console',
        { scale: 0.98, opacity: 0, y: 40 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.dashboard-console',
            start: 'top 85%',
          }
        }
      )
    }, sectionRef)

    // Simulate ticking live system metrics
    const interval = setInterval(() => {
      const offset = (Math.random() * 0.03).toFixed(4)
      setSystemUptime(`${(100 - parseFloat(offset)).toFixed(4)}%`)
    }, 4000)

    return () => {
      ctx.revert()
      clearInterval(interval)
    }
  }, [])

  return (
    <section 
      id="stack" 
      ref={sectionRef}
      className="relative py-28 px-4 sm:px-6 lg:px-8 bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="stack-header-el font-heading text-4xl sm:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Core Runtimes &amp; <span className="text-purple-700 dark:text-cyan-400">Toolkit</span>
          </h2>
          <p className="stack-header-el mt-4 text-slate-800 dark:text-slate-200 max-w-xl text-sm sm:text-base font-bold">
            Carefully chosen tools and frameworks for maximum efficiency, speed, and reliability under load.
          </p>
        </div>

        {/* High-Tech System Status Console */}
        <div className="dashboard-console mb-12 max-w-7xl mx-auto relative group">
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none group-hover:translate-x-3.5 group-hover:translate-y-3.5 transition-transform duration-300" />
          
          <div className="relative bg-white dark:bg-[#030305] border-2 border-slate-950 dark:border-neutral-700/80 p-6 md:p-8 font-mono text-xs text-slate-800 dark:text-cyan-400 flex flex-col md:flex-row justify-between items-stretch gap-6 md:gap-8 shadow-2xl">
            {/* System Status Indicators */}
            <div className="flex-1 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200 dark:border-neutral-850/80 pb-6 md:pb-0 md:pr-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-600 dark:bg-cyan-400 animate-ping inline-block" />
                  <span className="text-[10px] text-purple-700 dark:text-cyan-400 uppercase tracking-widest font-black">SYSTEM STATUS: OPTIMAL</span>
                </div>
                <h3 className="font-heading text-lg font-black text-slate-950 dark:text-white tracking-wide uppercase mb-1">
                  Harsh @ Data Science AI OS
                </h3>
                <p className="text-slate-500 dark:text-zinc-500 text-[10px] leading-relaxed mb-4">
                  Runtimes fully initialized. Compiler nodes responding at peak capacity. 
                </p>
              </div>
 
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-neutral-850/40 text-[11px] font-bold text-slate-700 dark:text-zinc-300">
                <div>
                  <span className="text-slate-500 dark:text-zinc-500 block uppercase text-[9px] font-black">UPTIME SPEED</span>
                  <span className="font-mono text-purple-700 dark:text-cyan-300">{systemUptime}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-zinc-500 block uppercase text-[9px] font-black">DEPLOY CORE</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">active.prod_ready</span>
                </div>
              </div>
            </div>
 
            {/* Quick Metrics */}
            <div className="flex-[1.5] grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
              <div className="p-4 bg-slate-50 dark:bg-neutral-900/20 border-2 border-slate-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-slate-950 dark:text-white font-heading">{totalTools}</span>
                <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-bold uppercase mt-1">Total Technologies</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-neutral-900/20 border-2 border-slate-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-purple-700 dark:text-cyan-300 font-heading">{averageProficiency}%</span>
                <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-bold uppercase mt-1">Avg Proficiency</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-neutral-900/20 border-2 border-slate-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-purple-700 dark:text-purple-400 font-heading">{focusAreas}</span>
                <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-bold uppercase mt-1">Domain Focuses</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="stack-header-el mb-10 flex flex-wrap justify-center gap-2 p-2 bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] max-w-2xl mx-auto">
          {TECH_CATEGORIES.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id)
                setIsExpanded(false)
              }}
              className={`px-4 py-1.5 text-xs font-mono font-black uppercase border-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-white shadow-[2px_2px_0px_0px_rgba(56,189,248,0.6)]'
                  : 'bg-transparent text-slate-800 dark:text-slate-300 border-slate-950/20 dark:border-neutral-700 hover:border-slate-950 dark:hover:border-white hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.name}
                className="relative group cursor-pointer"
              >
                {/* Brutalist Shadow Layer with subtle theme overlay color */}
                <div 
                  className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none group-hover:translate-x-3.5 group-hover:translate-y-3.5 transition-all duration-300"
                />

                {/* Main Card Body */}
                <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 flex flex-col justify-between h-full shadow-2xl text-slate-950 dark:text-white transition-colors duration-300 hover:border-purple-700 dark:hover:border-cyan-400">
                  <div>
                    {/* Header bar of the Chip */}
                    <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-slate-950/10 dark:border-neutral-800">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-800 text-slate-700 dark:text-zinc-400 group-hover:text-purple-700 dark:group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <h3 className="font-heading text-base font-black text-slate-950 dark:text-white">
                          {skill.name}
                        </h3>
                      </div>
                      
                      {/* Interactive blinking LED light */}
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full inline-block animate-pulse ${
                          skill.status === 'Proficient' ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]' :
                          skill.status === 'Building' ? 'bg-purple-500 shadow-[0_0_6px_#a855f7]' :
                          'bg-amber-500 shadow-[0_0_6px_#f59e0b]'
                        }`} />
                        <span className="font-mono text-[9px] font-black uppercase text-zinc-500 dark:text-zinc-400">
                          {skill.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-body font-bold">
                      {skill.why}
                    </p>
                  </div>

                  {/* Unified LED Progress Bar (Gray & Black Theme) */}
                  <div className="mt-6 pt-3 border-t-2 border-slate-950/10 dark:border-neutral-800">
                    <div className="flex justify-between items-center text-[10px] font-mono mb-2 font-black text-slate-950 dark:text-slate-300">
                      <span className="uppercase text-zinc-500 tracking-wider">capability score</span>
                      <span className="text-slate-950 dark:text-white font-black">{skill.level}%</span>
                    </div>
                    
                    <div className="flex gap-1 w-full p-1 bg-slate-50 dark:bg-[#060608] border-2 border-slate-950 dark:border-neutral-700">
                      {Array.from({ length: 10 }).map((_, idx) => {
                        const isActive = idx < Math.round(skill.level / 10);
                        return (
                          <div
                            key={idx}
                            className={`h-3 flex-1 transition-all duration-300 ${
                              isActive
                                ? 'bg-slate-950 dark:bg-neutral-300 group-hover:bg-black dark:group-hover:bg-white group-hover:scale-y-110 shadow-sm'
                                : 'bg-slate-200 dark:bg-neutral-800/80'
                            }`}
                          />
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Toggle Expand/Compress Button for All Skills */}
        {activeTab === 'all' && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-8 py-3 text-xs sm:text-sm font-mono font-black uppercase tracking-wider border-2 border-slate-950 dark:border-white bg-yellow-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
            >
              {isExpanded ? 'Show Featured Only' : 'View All Skills'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
