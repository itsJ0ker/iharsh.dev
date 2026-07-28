import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

const SOCIAL_CONNECTS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/notharsh/', icon: LinkedinIcon },
  { name: 'GitHub', href: 'https://github.com/itsJ0ker', icon: GithubIcon },
  { name: 'Instagram', href: 'https://www.instagram.com/iharsh.zip', icon: InstagramIcon },
  { name: 'Email', href: 'mailto:iharshbirla@gmail.com', icon: Mail },
]

export function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  // GSAP animation refs
  const sectionRef = useRef(null)
  const formCardRef = useRef(null)
  const socialColRef = useRef(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formState.name || !formState.email || !formState.message) return

    setLoading(true)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_ACCESS_KEY_HERE',
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `Portfolio Message from ${formState.name}`,
        })
      })

      const result = await response.json()
      if (result.success) {
        setSubmitted(true)
        setFormState({ name: '', email: '', message: '' })
      } else {
        alert(result.message || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      console.error('Web3Forms Error:', err)
      alert('Failed to send message. Please check your network connection.')
    } finally {
      setLoading(false)
    }
  }

  // ScrollTrigger reveals
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // 1. Reveal Section Header
      gsap.fromTo('.contact-header-el',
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

      // 2. Slide form in from left
      gsap.fromTo(formCardRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formCardRef.current,
            start: 'top 80%',
          }
        }
      )

      // 3. Slide socials/info in from right
      gsap.fromTo(socialColRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: socialColRef.current,
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative py-28 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="contact-header-el font-heading text-4xl sm:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Let's build something <span className="text-purple-700 dark:text-cyan-400">extraordinary</span>
          </h2>
          <p className="contact-header-el mt-4 text-slate-800 dark:text-slate-200 max-w-xl text-sm sm:text-base font-bold">
            Have an AI project, collaboration, or question? Send a message or reach out on social platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Contact Form Brutalist Card (7 cols) */}
          <div
            ref={formCardRef}
            className="md:col-span-7 relative group"
          >
            {/* Brutalist Offset Shadow Layer */}
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-8 shadow-2xl text-slate-950 dark:text-white transition-colors duration-300">
              <h3 className="font-heading text-2xl font-black text-slate-950 dark:text-white mb-6 pb-3 border-b-2 border-slate-950/10 dark:border-neutral-800">
                Send a Direct Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-emerald-500/10 border-2 border-emerald-600 text-center flex flex-col items-center gap-3"
                >
                  <CheckCircle className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
                  <h4 className="font-heading text-xl font-black text-slate-950 dark:text-white">Message Received!</h4>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 max-w-md">
                    Thank you for getting in touch. I will read your message and respond shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-4 py-2 bg-slate-950 text-white dark:bg-white dark:text-black font-mono text-xs font-black uppercase border-2 border-slate-950 dark:border-white shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-mono text-xs text-slate-950 dark:text-slate-300 mb-2 font-black uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Alex Smith"
                      className="w-full px-4 py-3 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-zinc-500 font-mono text-sm focus:outline-none focus:border-purple-600 dark:focus:border-cyan-400 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-slate-950 dark:text-slate-300 mb-2 font-black uppercase">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full px-4 py-3 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-zinc-500 font-mono text-sm focus:outline-none focus:border-purple-600 dark:focus:border-cyan-400 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-slate-950 dark:text-slate-300 mb-2 font-black uppercase">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your project, idea, or role..."
                      className="w-full px-4 py-3 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-zinc-500 font-mono text-sm focus:outline-none focus:border-purple-600 dark:focus:border-cyan-400 font-bold resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 bg-slate-950 dark:bg-white text-white dark:text-black font-mono font-black text-xs uppercase tracking-wider border-2 border-slate-950 dark:border-white shadow-[4px_4px_0px_0px_rgba(124,58,237,0.8)] dark:shadow-[4px_4px_0px_0px_rgba(56,189,248,0.8)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Send Message
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Social Links & Info (5 cols) */}
          <div
            ref={socialColRef}
            className="md:col-span-5 flex flex-col justify-between gap-8"
          >
            {/* Social Connects Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />
              <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-8 shadow-2xl text-slate-950 dark:text-white transition-colors duration-300">
                <h3 className="font-heading text-xl font-black text-slate-950 dark:text-white mb-2">Connect Directly</h3>
                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-bold mb-6">
                  Prefer social networks or direct chat? Find me on these platforms:
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {SOCIAL_CONNECTS.map((s) => {
                    const Icon = s.icon
                    return (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-3 px-3 flex items-center justify-center gap-2 text-xs font-mono font-black text-slate-950 dark:text-white bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{s.name}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Location & Availability Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />
              <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-8 shadow-2xl text-slate-950 dark:text-white transition-colors duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-none bg-emerald-500 animate-pulse border border-black" />
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-black uppercase tracking-wider">
                    Location &amp; Availability
                  </span>
                </div>
                <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-bold">
                  Based in India · Open for Remote AI / Full-Stack Roles, Internships &amp; Open Source Collaborations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
