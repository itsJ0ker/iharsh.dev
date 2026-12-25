import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Box,
  Briefcase,
  Wrench,
  HelpCircle,
  Terminal,
  Mail,
  FileText,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react'

const NAV_ITEMS = [
  { name: 'Projects', href: '#projects', icon: Box },
  { name: 'Experience', href: '#experience', icon: Briefcase },
  { name: 'Skillset', href: '#stack', icon: Wrench },
  { name: 'About', href: '#about', icon: HelpCircle },
  { name: 'Terminal', href: '#terminal', icon: Terminal },
  { name: 'Contact', href: '#contact', icon: Mail },
  { name: 'Resume', href: '#/resume', icon: FileText },
]

export function Navbar({ theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen])

  return (
    <header className="fixed top-0 left-0 z-50 w-full transition-colors duration-300 border-b-4 border-slate-800 dark:border-white/20 bg-white/95 dark:bg-[#070709]/95 backdrop-blur-xl shadow-xl">
      {/* Top Segmented Color Accent Bar */}
      <div className="h-1.5 w-full flex" aria-hidden="true">
        <div className="flex-1 bg-purple-600" />
        <div className="flex-1 bg-cyan-400" />
        <div className="flex-1 bg-yellow-400" />
        <div className="flex-1 bg-pink-500" />
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-4 md:px-6">
        {/* Left Home Brand Box Button */}
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-2 font-heading text-base font-black tracking-widest text-slate-900 dark:text-white transition-transform cursor-pointer whitespace-nowrap"
          aria-label="Harsh — Back to top"
        >
          <span className="p-2 bg-yellow-400 text-black border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#000] dark:shadow-[3px_3px_0px_0px_#fff] group-hover:shadow-[4px_4px_0px_0px_#000] dark:group-hover:shadow-[4px_4px_0px_0px_#fff] group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] transition-all inline-flex">
            <Home className="h-4 w-4 stroke-[3]" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline-block font-mono text-xs font-bold tracking-widest uppercase">
            HARSH <span className="text-purple-700 dark:text-cyan-400 font-extrabold">// DEV</span>
          </span>
        </a>

        {/* Center Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-black tracking-wide text-slate-900 dark:text-white"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.name}
                href={item.href}
                className="group flex shrink-0 whitespace-nowrap items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-none border-2 border-transparent hover:border-slate-900 dark:hover:border-white hover:bg-slate-100 dark:hover:bg-white/10 hover:shadow-[3px_3px_0px_0px_#000] dark:hover:shadow-[3px_3px_0px_0px_#fff] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all cursor-pointer font-heading"
              >
                <span className="transition-transform group-hover:rotate-[-10deg] text-purple-700 dark:text-cyan-400" aria-hidden="true">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span>{item.name}</span>
              </a>
            )
          })}
        </nav>

        {/* Right Action: Theme Switcher Toggle + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="group min-h-[40px] min-w-[40px] px-2.5 py-2 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#000] dark:shadow-[3px_3px_0px_0px_#fff] hover:shadow-[4px_4px_0px_0px_#000] dark:hover:shadow-[4px_4px_0px_0px_#fff] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all cursor-pointer font-bold flex items-center justify-center gap-1.5 text-xs"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'light'}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-yellow-400 group-hover:rotate-45 transition-transform" aria-hidden="true" />
                <span className="hidden sm:inline-block font-mono font-extrabold uppercase">LIGHT</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-purple-700 group-hover:-rotate-12 transition-transform" aria-hidden="true" />
                <span className="hidden sm:inline-block font-mono font-extrabold uppercase">DARK</span>
              </>
            )}
          </button>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden min-h-[40px] min-w-[40px] p-2 bg-yellow-400 text-black border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#000] dark:shadow-[3px_3px_0px_0px_#fff] flex items-center justify-center cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 stroke-[3]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[3]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-[#070709] border-t-2 border-slate-900 dark:border-white px-4 py-5"
          >
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center gap-2 p-2.5 border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white bg-slate-50 dark:bg-[#111116] font-heading font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] dark:shadow-[2px_2px_0px_0px_#fff]"
                  >
                    <Icon className="h-4 w-4 text-purple-700 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                    <span>{item.name}</span>
                  </a>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
