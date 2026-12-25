import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE, SOCIAL_CONNECTS } from '@/data/portfolio'
import { getWeb3FormsKey, validateContactForm } from '@/lib/contact'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

const ICON_COMPONENTS = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  instagram: InstagramIcon,
  email: Mail,
}

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion()
  const [formState, setFormState] = useState({ name: '', email: '', message: '', botcheck: false })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const sectionRef = useRef(null)
  const formCardRef = useRef(null)
  const socialColRef = useRef(null)

  const accessKey = getWeb3FormsKey(import.meta.env.VITE_WEB3FORMS_KEY)

  const handleFieldChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (loading) return

    // Honeypot check (bots fill hidden fields)
    if (formState.botcheck) return

    const validationErrors = validateContactForm(formState)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (!accessKey) {
      setSubmitError(
        `Contact form gateway is not configured in this environment. Please email me directly at ${PROFILE.email}.`
      )
      return
    }

    setLoading(true)
    setSubmitError('')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name.trim(),
          email: formState.email.trim(),
          message: formState.message.trim(),
          subject: `Portfolio Inquiry from ${formState.name.trim()}`,
          botcheck: false,
        }),
      })

      const result = await response.json()
      if (response.ok && result.success) {
        setSubmitted(true)
        setFormState({ name: '', email: '', message: '', botcheck: false })
        setErrors({})
      } else {
        setSubmitError(
          result.message || `Could not send message right now. Please email ${PROFILE.email} directly.`
        )
      }
    } catch {
      setSubmitError(
        `Network error while sending message. Please try again or email ${PROFILE.email} directly.`
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-header-el',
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
        formCardRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: formCardRef.current, start: 'top 85%' },
        }
      )

      gsap.fromTo(
        socialColRef.current,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: socialColRef.current, start: 'top 85%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="contact-header-el font-mono text-xs font-black uppercase tracking-widest text-purple-700 dark:text-cyan-400 mb-2">
            06 // Contact
          </span>
          <h2 className="contact-header-el font-heading text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Let&apos;s build something <span className="text-purple-700 dark:text-cyan-400">useful</span>
          </h2>
          <p className="contact-header-el mt-3 text-slate-800 dark:text-slate-200 max-w-xl text-sm sm:text-base font-bold">
            Open to entry-level Full-Stack, Applied AI, and freelance web development inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Contact Form Card */}
          <div ref={formCardRef} className="md:col-span-7 relative">
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />

            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-8 shadow-2xl text-slate-950 dark:text-white">
              <h3 className="font-heading text-xl sm:text-2xl font-black text-slate-950 dark:text-white mb-5 pb-3 border-b-2 border-slate-950/10 dark:border-neutral-800">
                Send a Direct Message
              </h3>

              {submitted ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 sm:p-8 bg-emerald-500/10 border-2 border-emerald-600 text-center flex flex-col items-center gap-3"
                >
                  <CheckCircle className="w-10 h-10 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <h4 className="font-heading text-xl font-black text-slate-950 dark:text-white">
                    Message Sent
                  </h4>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 max-w-md">
                    Thanks for reaching out. I will review your message and reply as soon as I can.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-3 min-h-[42px] px-5 py-2 bg-slate-950 text-white dark:bg-white dark:text-black font-mono text-xs font-black uppercase border-2 border-slate-950 dark:border-white shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field for Web3Forms spam protection */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    checked={formState.botcheck}
                    onChange={(e) => handleFieldChange('botcheck', e.target.checked)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {!accessKey && (
                    <div
                      role="note"
                      className="p-3 bg-amber-500/10 border-2 border-amber-700 dark:border-amber-400 text-xs font-bold text-slate-900 dark:text-amber-200 flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Direct form delivery is not configured in this build. You can reach me directly at{' '}
                        <a href={`mailto:${PROFILE.email}`} className="underline font-black">
                          {PROFILE.email}
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3 bg-red-500/10 border-2 border-red-700 dark:border-red-400 text-xs font-bold text-red-900 dark:text-red-200 flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {submitError}{' '}
                        <a href={`mailto:${PROFILE.email}`} className="underline font-black">
                          Email directly
                        </a>
                      </span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-slate-950 dark:text-slate-200 mb-1.5 font-black uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      value={formState.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[46px] px-4 py-2.5 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-zinc-400 font-mono text-sm font-bold focus:outline-none focus:border-purple-700 dark:focus:border-cyan-400"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1 text-xs font-bold text-red-700 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-slate-950 dark:text-slate-200 mb-1.5 font-black uppercase"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      value={formState.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@company.com"
                      className="w-full min-h-[46px] px-4 py-2.5 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-zinc-400 font-mono text-sm font-bold focus:outline-none focus:border-purple-700 dark:focus:border-cyan-400"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1 text-xs font-bold text-red-700 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs text-slate-950 dark:text-slate-200 mb-1.5 font-black uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      value={formState.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Tell me about the role, project, or collaboration..."
                      className="w-full px-4 py-3 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-zinc-400 font-mono text-sm font-bold resize-y focus:outline-none focus:border-purple-700 dark:focus:border-cyan-400"
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1 text-xs font-bold text-red-700 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    aria-busy={loading}
                    className="w-full min-h-[48px] py-3 px-6 bg-slate-950 dark:bg-white text-white dark:text-black font-mono font-black text-xs uppercase tracking-wider border-2 border-slate-950 dark:border-white shadow-[4px_4px_0px_0px_rgba(124,58,237,0.8)] dark:shadow-[4px_4px_0px_0px_rgba(56,189,248,0.8)] hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Social Links & Availability */}
          <div ref={socialColRef} className="md:col-span-5 flex flex-col justify-between gap-8">
            <div className="relative">
              <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />
              <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-8 shadow-2xl text-slate-950 dark:text-white">
                <h3 className="font-heading text-xl font-black text-slate-950 dark:text-white mb-2">
                  Connect Directly
                </h3>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-bold mb-5">
                  Reach out directly via email or social profiles:
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {SOCIAL_CONNECTS.map((s) => {
                    const Icon = ICON_COMPONENTS[s.key] || Mail
                    const isExternal = s.href.startsWith('http')
                    return (
                      <a
                        key={s.name}
                        href={s.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="min-h-[44px] py-2.5 px-3 flex items-center justify-center gap-2 text-xs font-mono font-black text-slate-950 dark:text-white bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{s.name}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />
              <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-8 shadow-2xl text-slate-950 dark:text-white">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className={`w-3 h-3 rounded-none bg-emerald-500 border border-black ${prefersReducedMotion ? '' : 'animate-pulse'}`} aria-hidden="true" />
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-black uppercase tracking-wider">
                    Location &amp; Availability
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-bold">
                  Based in {PROFILE.location}. {PROFILE.availability}.
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-3 inline-block font-mono text-xs font-black text-purple-800 dark:text-cyan-400 underline break-all"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
