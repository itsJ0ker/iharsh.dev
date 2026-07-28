import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Box,
  Briefcase,
  Cpu,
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
  //{ name: 'Opinions', href: '#stack', icon: Cpu },
  { name: 'Skillset', href: '#stack', icon: Wrench },
  { name: 'WhoAmI?', href: '#about', icon: HelpCircle },
  { name: 'Terminal', href: '#terminal', icon: Terminal },
  { name: 'Contact', href: '#contact', icon: Mail },
  { name: 'Resume', href: '#/resume', icon: FileText },
]

export function Navbar({ theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 z-50 w-full transition-all duration-300 border-b-4 border-slate-800 dark:border-white/20 bg-white/95 dark:bg-[#070709]/95 backdrop-blur-xl shadow-xl">
      {/* Top Segmented Color Accent Bar */}
      <div className="h-1.5 w-full flex">
        <div className="flex-1 bg-purple-600" />
        <div className="flex-1 bg-cyan-400" />
        <div className="flex-1 bg-yellow-400" />
        <div className="flex-1 bg-pink-500" />
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Left Home Brand Box Button */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-heading text-lg font-black tracking-widest text-slate-900 dark:text-white transition-transform cursor-pointer"
        >
          <div className="p-2 bg-yellow-400 text-black border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#000] dark:shadow-[3px_3px_0px_0px_#fff] group-hover:shadow-[5px_5px_0px_0px_#000] dark:group-hover:shadow-[5px_5px_0px_0px_#fff] group-hover:-translate-x-[1px] group-hover:-translate-y-[1px] transition-all">
            <Home className="h-4 w-4 stroke-[3]" />
          </div>
          <span className="hidden sm:inline-block font-mono text-xs font-bold tracking-widest uppercase ml-1">
            HARSH <span className="text-purple-600 dark:text-cyan-400 font-extrabold">// DEV</span>
          </span>
        </a>

        {/* Center Nav Links - Exact Reference Layout */}
        <nav className="hidden md:flex items-center gap-2 text-xs font-black tracking-wide text-slate-900 dark:text-white">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.name}
                href={item.href}
                className="group flex items-center gap-1.5 px-3 py-1.5 rounded-none border-2 border-transparent hover:border-slate-900 dark:hover:border-white hover:bg-slate-100 dark:hover:bg-white/10 hover:shadow-[3px_3px_0px_0px_#000] dark:hover:shadow-[3px_3px_0px_0px_#fff] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all cursor-pointer font-heading"
              >
                <span className="transition-transform group-hover:rotate-[-10deg] text-purple-600 dark:text-cyan-400">
                  <Icon className="h-4 w-4" />
                </span>
                <span>{item.name}</span>
              </a>
            )
          })}
        </nav>

        {/* Right Action: Theme Switcher Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="group p-2.5 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#000] dark:shadow-[3px_3px_0px_0px_#fff] hover:shadow-[5px_5px_0px_0px_#000] dark:hover:shadow-[5px_5px_0px_0px_#fff] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all cursor-pointer font-bold flex items-center gap-1.5 text-xs"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-yellow-400 group-hover:rotate-45 transition-transform" />
                <span className="hidden sm:inline-block font-mono font-extrabold uppercase">LIGHT</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-purple-600 group-hover:-rotate-12 transition-transform" />
                <span className="hidden sm:inline-block font-mono font-extrabold uppercase">DARK</span>
              </>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 bg-yellow-400 text-black border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#000] dark:shadow-[3px_3px_0px_0px_#fff]"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5 stroke-[3]" /> : <Menu className="h-5 w-5 stroke-[3]" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-[#070709] border-t-2 border-slate-900 dark:border-white px-6 py-6"
          >
            <div className="grid grid-cols-2 gap-3">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 p-2.5 border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white font-heading font-black text-xs uppercase shadow-[2px_2px_0px_0px_#000] dark:shadow-[2px_2px_0px_0px_#fff]"
                  >
                    <Icon className="h-4 w-4 text-purple-600 dark:text-cyan-400" />
                    <span>{item.name}</span>
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
