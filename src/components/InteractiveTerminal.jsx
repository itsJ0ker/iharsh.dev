import { useState, useRef, useEffect, useCallback } from 'react'
import { CornerDownLeft, RefreshCw } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { EXPERIENCES, PROFILE, PROJECTS, SKILLS } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function buildAboutText() {
  return `${PROFILE.name} — ${PROFILE.role}
Location: ${PROFILE.location}
Education:
  • ${PROFILE.education.degree} (${PROFILE.education.period})
  • ${PROFILE.education.specialization} — ${PROFILE.education.status}
  • ${PROFILE.education.institution}
Work:
  • Freelance Web Developer (Jul 2025 – Present)
Focus: Full-stack web apps, applied AI tools, and workflow automation.`
}

function buildSkillsText() {
  const core = SKILLS.filter((s) => s.category === 'core').map((s) => s.name).join(', ')
  const backend = SKILLS.filter((s) => s.category === 'backend').map((s) => s.name).join(', ')
  const ai = SKILLS.filter((s) => s.category === 'ai').map((s) => s.name).join(', ')
  const learning = SKILLS.filter((s) => s.category === 'learning').map((s) => s.name).join(', ')

  return `Toolkit (honestly grouped):
  • Core Stack: ${core}
  • Backend & Data: ${backend}
  • Applied AI: ${ai}
  • Learning: ${learning}`
}

function buildProjectsText() {
  return [
    'Flagship Projects & Case Studies:',
    ...PROJECTS.map((p, idx) => {
      const repoInfo = p.github ? p.github : 'Source private'
      const liveInfo = p.links.length > 0 ? p.links.map((l) => l.url).join(' | ') : 'Demo unavailable'
      return `  ${idx + 1}. ${p.title}\n     Stack: ${p.tech.join(', ')}\n     Repo:  ${repoInfo}\n     Live:  ${liveInfo}`
    }),
  ].join('\n')
}

function buildExperienceText() {
  return [
    'Experience & Leadership:',
    ...EXPERIENCES.map(
      (exp) => `  • ${exp.role} — ${exp.organization} (${exp.period}) [${exp.type}]`
    ),
  ].join('\n')
}

function buildContactText() {
  return `Contact & Social Links:
  • Email:    ${PROFILE.email}
  • LinkedIn: ${PROFILE.linkedinDisplay}
  • GitHub:   ${PROFILE.githubDisplay}
  • Instagram: ${PROFILE.instagramDisplay}
  • Résumé:   ${PROFILE.domain}/#/resume`
}

export function InteractiveTerminal() {
  const prefersReducedMotion = useReducedMotion()
  const [history, setHistory] = useState([
    { type: 'system', text: 'Harsh Dev OS — Interactive Terminal (decorative shell)' },
    { type: 'system', text: 'Type "help" to see available commands.' },
  ])
  const [inputVal, setInputVal] = useState('')
  const [isTypingSimulated, setIsTypingSimulated] = useState(false)
  const terminalBodyRef = useRef(null)

  const sectionRef = useRef(null)
  const terminalWrapperRef = useRef(null)
  const hasAutoTyped = useRef(false)
  const intervalRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTo({
        top: terminalBodyRef.current.scrollHeight,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    }
  }, [history, prefersReducedMotion])

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const runCommand = useCallback((cmdStr) => {
    const cmd = cmdStr.trim().toLowerCase()
    if (!cmd) return

    setHistory((prev) => {
      const newHistory = [...prev, { type: 'user', text: `$ ${cmdStr}` }]

      switch (cmd) {
        case 'help':
          newHistory.push({
            type: 'output',
            text: `Available Commands:
  about      - Profile, degree, and current focus
  projects   - Shipped systems, repo links, and case studies
  experience - Freelance work & student leadership
  skills     - Core stack, backend, applied AI, and learning
  contact    - Email, socials, and résumé route
  neofetch   - Decorative system summary
  whoami     - Show current session
  clear      - Clear terminal output`,
          })
          break
        case 'about':
          newHistory.push({ type: 'output', text: buildAboutText() })
          break
        case 'skills':
          newHistory.push({ type: 'output', text: buildSkillsText() })
          break
        case 'projects':
          newHistory.push({ type: 'output', text: buildProjectsText() })
          break
        case 'experience':
          newHistory.push({ type: 'output', text: buildExperienceText() })
          break
        case 'contact':
          newHistory.push({ type: 'output', text: buildContactText() })
          break
        case 'whoami':
          newHistory.push({ type: 'output', text: 'visitor@iharsh.dev — read-only portfolio shell' })
          break
        case 'neofetch':
          newHistory.push({
            type: 'output',
            text: `   /\\_/\\      ${PROFILE.name} @ iharsh.dev
  ( o.o )     --------------------------
   > ^ <      Role: ${PROFILE.role}
  /     \\     Degree: BCA (2026), Data Science
  |  |  |     Work: Freelance Web Dev (~Jul 2025)
  (__|__)     Location: ${PROFILE.location}
              Site: ${PROFILE.domain}
              UI: Neo-Brutalist Developer OS`,
          })
          break
        case 'clear':
          return []
        default:
          newHistory.push({
            type: 'error',
            text: `Command not found: "${cmd}". Type "help" for available commands.`,
          })
          break
      }

      return newHistory
    })
  }, [])

  const handleCommandInput = (e) => {
    if (e.key !== 'Enter') return
    if (!inputVal.trim()) return
    runCommand(inputVal)
    setInputVal('')
  }

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return

    const triggerAutoTyping = () => {
      const command = 'neofetch'
      let currentIdx = 0
      setIsTypingSimulated(true)

      intervalRef.current = setInterval(() => {
        setInputVal(command.slice(0, currentIdx + 1))
        currentIdx++
        if (currentIdx === command.length) {
          clearInterval(intervalRef.current)
          timeoutRef.current = setTimeout(() => {
            runCommand('neofetch')
            setInputVal('')
            setIsTypingSimulated(false)
          }, 300)
        }
      }, 95)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cli-header-el',
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        }
      )

      gsap.fromTo(
        terminalWrapperRef.current,
        { y: 35, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: terminalWrapperRef.current, start: 'top 82%' },
        }
      )

      ScrollTrigger.create({
        trigger: terminalWrapperRef.current,
        start: 'top 75%',
        onEnter: () => {
          if (!hasAutoTyped.current) {
            hasAutoTyped.current = true
            timeoutRef.current = setTimeout(triggerAutoTyping, 400)
          }
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion, runCommand])

  return (
    <section
      id="terminal"
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="cli-header-el font-mono text-xs font-black uppercase tracking-widest text-purple-700 dark:text-cyan-400 mb-2">
            05 // Interactive Shell
          </span>
          <h2 className="cli-header-el font-heading text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Developer <span className="text-purple-700 dark:text-cyan-400">Terminal</span>
          </h2>
          <p className="cli-header-el mt-3 text-slate-800 dark:text-slate-200 text-sm sm:text-base font-bold">
            Synced directly with the portfolio data above. Try <code className="px-1.5 py-0.5 bg-white dark:bg-[#141418] border border-slate-950/30 dark:border-neutral-700 text-xs">help</code>, <code className="px-1.5 py-0.5 bg-white dark:bg-[#141418] border border-slate-950/30 dark:border-neutral-700 text-xs">projects</code>, or <code className="px-1.5 py-0.5 bg-white dark:bg-[#141418] border border-slate-950/30 dark:border-neutral-700 text-xs">about</code>.
          </p>
        </div>

        <div ref={terminalWrapperRef} className="relative group max-w-4xl mx-auto">
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />

          <div className="relative bg-slate-950 dark:bg-[#040406] border-2 border-slate-950 dark:border-neutral-700 text-cyan-300 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
            {/* Top Bar */}
            <div className="px-4 py-3 bg-slate-900 border-b-2 border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                <span className="ml-2 text-xs text-zinc-300 font-bold">harsh@iharsh.dev:~</span>
              </div>

              <button
                type="button"
                onClick={() => setHistory([{ type: 'system', text: 'Terminal reset. Type "help" for commands.' }])}
                className="min-h-[32px] min-w-[32px] flex items-center justify-center text-zinc-300 hover:text-white transition-colors p-1 cursor-pointer"
                aria-label="Reset terminal output"
                title="Reset Terminal"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Body Content Area */}
            <div
              ref={terminalBodyRef}
              role="log"
              aria-live="polite"
              aria-label="Terminal output"
              className="p-4 sm:p-6 min-h-[280px] max-h-[420px] overflow-y-auto space-y-3"
            >
              {history.map((item, i) => (
                <div key={i} className="leading-relaxed">
                  {item.type === 'system' && <p className="text-purple-300 font-bold">{item.text}</p>}
                  {item.type === 'user' && <p className="text-white font-bold">{item.text}</p>}
                  {item.type === 'output' && (
                    <pre className="text-zinc-200 whitespace-pre-wrap font-mono text-xs font-bold break-words">
                      {item.text}
                    </pre>
                  )}
                  {item.type === 'error' && <p className="text-red-300 font-bold">{item.text}</p>}
                </div>
              ))}

              {/* Input Line */}
              <div className="flex items-center gap-2 pt-2">
                <label htmlFor="terminal-command-input" className="text-cyan-400 font-bold select-none">
                  <span className="sr-only">Enter terminal command</span>$
                </label>
                <input
                  id="terminal-command-input"
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleCommandInput}
                  disabled={isTypingSimulated}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={isTypingSimulated ? 'Running neofetch...' : "type 'help', 'projects', 'about'..."}
                  className="flex-1 min-w-0 bg-transparent border-none outline-none text-white font-mono text-xs sm:text-sm placeholder-zinc-400 focus:ring-0"
                />
                <CornerDownLeft className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
