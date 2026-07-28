import { useState, useRef, useEffect } from 'react'
import { Terminal as TerminalIcon, CornerDownLeft, RefreshCw } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function InteractiveTerminal() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'Harsh AI OS v2.4.0 (x86_64-pc-linux-gnu)' },
    { type: 'system', text: 'Type "help" to see a list of available commands.' },
  ])
  const [inputVal, setInputVal] = useState('')
  const [isTypingSimulated, setIsTypingSimulated] = useState(false)
  const terminalBodyRef = useRef(null)
  
  // GSAP animation refs
  const sectionRef = useRef(null)
  const terminalWrapperRef = useRef(null)
  const hasAutoTyped = useRef(false)

  // Keep terminal scrolled to bottom
  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTo({
        top: terminalBodyRef.current.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [history])

  // Central command runner
  const runCommand = (cmdStr) => {
    const cmd = cmdStr.trim().toLowerCase()
    if (!cmd) return

    setHistory((prev) => {
      const newHistory = [...prev, { type: 'user', text: `$ ${cmdStr}` }]

      switch (cmd) {
        case 'help':
          newHistory.push({
            type: 'output',
            text: `Available Commands:
  about      - Display Harsh's developer bio
  skills     - List AI & Full-Stack technical stack
  projects   - Show recent project highlights
  contact    - Get email & social links
  whoami     - Show current user session
  quote      - Display favorite engineering quote
  neofetch   - Show custom system information
  clear      - Clear the terminal screen`,
          })
          break

        case 'about':
          newHistory.push({
            type: 'output',
            text: `Harsh — BCA Student (Data Science) & Self-Taught AI Developer
Education:
  • BCA Specializing in Data Science (Self-Taught AI/ML)
  • One Year P.G. Intensive Diploma in Japanese Language
    [University of Delhi, Department of East Asian Studies]
Specializing in Machine Learning, PyTorch, React, Python, and scalable backend microservices.
Mission: Building reliable digital systems powered by modern AI algorithms.`,
          })
          break

        case 'skills':
          newHistory.push({
            type: 'output',
            text: `Core Tech Stack:
  • AI & ML: Python, PyTorch, TensorFlow, Scikit-learn, Pandas
  • Web Frontend: React, Next.js, TypeScript, JavaScript, TailwindCSS
  • Backend: Node.js, Express, REST APIs, FastAPI, Docker
  • Databases: PostgreSQL, MongoDB, Redis`,
          })
          break

        case 'projects':
          newHistory.push({
            type: 'output',
            text: `Featured Works:
  1. Smart Attendance Tracking System [Next.js 16, Supabase, PostgreSQL] -> 2,500+ Check-ins
  2. Renaissance-TechSpan Digital Pass Platform [Next.js 16, Supabase, Nodemailer] -> 2,500+ Registrants
  3. AI Interview Assistant [Electron, FastAPI, faster-whisper] -> Decoupled Queue Pipeline
  4. University Discovery Platform [React.js, Tailwind CSS, Framer Motion] -> Sub-2s Load`,
          })
          break

        case 'contact':
          newHistory.push({
            type: 'output',
            text: `Contact & Social Links:
  • Email: iharshbirla@gmail.com
  • LinkedIn: linkedin.com/in/notharsh
  • GitHub: github.com/itsJ0ker
  • Instagram: instagram.com/iharsh.zip`,
          })
          break

        case 'whoami':
          newHistory.push({
            type: 'output',
            text: 'guest@harsh-portfolio:~$ [Status: Visitor Authorized]',
          })
          break

        case 'quote':
          newHistory.push({
            type: 'output',
            text: '"The best way to predict the future is to invent it." — Alan Kay',
          })
          break

        case 'neofetch':
          newHistory.push({
            type: 'output',
            text: `   /\\_/\\      Harsh @ Data Science AI OS
  ( o.o )     --------------------------
   > ^ <      OS: Harsh OS v2.4.0 x86_64
  /     \\     Host: Portfolio SPA React
  |  |  |     Kernel: Gemini-Advanced-V3
  (__|__)     Uptime: 2 years learning
              Shell: bash / interactive-cli
              Resolution: Responsive Hires
              DE: Brutalist Glassmorphic
              WM: GSAP ScrollTrigger
              CPU: BCA Scholar Core (9.8 CGPA)
              Memory: 16GB / 64GB Passion`,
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
  }

  const handleCommandInput = (e) => {
    if (e.key !== 'Enter') return
    const cmd = inputVal
    if (!cmd) return
    runCommand(cmd)
    setInputVal('')
  }

  // Trigger Simulated CLI Typing Sequence
  const triggerAutoTyping = () => {
    const command = 'neofetch'
    let currentIdx = 0
    setIsTypingSimulated(true)

    const interval = setInterval(() => {
      setInputVal((prev) => prev + command[currentIdx])
      currentIdx++
      if (currentIdx === command.length) {
        clearInterval(interval)

        setTimeout(() => {
          runCommand('neofetch')
          setInputVal('')
          setIsTypingSimulated(false)
        }, 400)
      }
    }, 120)
  }

  // GSAP ScrollTrigger Setup
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // 1. Stagger animate section headers
      gsap.fromTo('.cli-header-el',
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

      // 2. Scale & Slide up terminal container
      gsap.fromTo(terminalWrapperRef.current,
        { y: 60, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: terminalWrapperRef.current,
            start: 'top 75%',
          }
        }
      )

      // 3. Trigger typing simulation once CLI is fully in viewport
      ScrollTrigger.create({
        trigger: terminalWrapperRef.current,
        start: 'top 70%',
        onEnter: () => {
          if (!hasAutoTyped.current) {
            hasAutoTyped.current = true
            // Small initial delay before typing starts for visual readiness
            setTimeout(triggerAutoTyping, 600)
          }
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="terminal" 
      ref={sectionRef}
      className="relative py-28 px-4 sm:px-6 lg:px-8 bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="cli-header-el font-heading text-4xl sm:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Developer <span className="text-purple-700 dark:text-cyan-400">Terminal</span>
          </h2>
          <p className="cli-header-el mt-4 text-slate-800 dark:text-slate-200 text-sm sm:text-base font-bold">
            Type commands in the interactive shell below to inspect portfolio data.
          </p>
        </div>

        {/* Terminal Brutalist Wrapper */}
        <div ref={terminalWrapperRef} className="relative group max-w-4xl mx-auto">
          {/* Brutalist Offset Shadow Layer */}
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

          {/* Terminal Window Box */}
          <div className="relative bg-slate-950 dark:bg-[#040406] border-2 border-slate-950 dark:border-neutral-700 text-cyan-300 shadow-2xl overflow-hidden font-mono text-xs sm:text-sm">
            {/* Top Bar */}
            <div className="px-4 py-3 bg-slate-900 border-b-2 border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                <span className="ml-2 text-xs text-zinc-300 font-bold">harsh@ai-os:~</span>
              </div>

              <button
                onClick={() => setHistory([{ type: 'system', text: 'Terminal reset.' }])}
                className="text-zinc-400 hover:text-white transition-colors p-1 cursor-pointer"
                title="Reset Terminal"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Body Content Area */}
            <div ref={terminalBodyRef} className="p-4 sm:p-6 min-h-[300px] max-h-[420px] overflow-y-auto space-y-3">
              {history.map((item, i) => (
                <div key={i} className="leading-relaxed">
                  {item.type === 'system' && (
                    <p className="text-purple-400 font-bold">{item.text}</p>
                  )}
                  {item.type === 'user' && (
                    <p className="text-white font-bold">{item.text}</p>
                  )}
                  {item.type === 'output' && (
                    <pre className="text-zinc-300 whitespace-pre-wrap font-mono text-xs font-bold">{item.text}</pre>
                  )}
                  {item.type === 'error' && (
                    <p className="text-red-400 font-bold">{item.text}</p>
                  )}
                </div>
              ))}

              {/* Input Line */}
              <div className="flex items-center gap-2 pt-2">
                <span className="text-cyan-400 font-bold">$</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleCommandInput}
                  disabled={isTypingSimulated}
                  placeholder={isTypingSimulated ? "Running automated command..." : "type 'help', 'skills', 'projects', 'about'..."}
                  className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs sm:text-sm placeholder-zinc-500 focus:ring-0"
                />
                <CornerDownLeft className="w-3.5 h-3.5 text-zinc-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
