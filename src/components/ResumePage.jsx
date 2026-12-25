import { useEffect } from 'react'
import { ArrowLeft, Download, ExternalLink, FileText, Sun, Moon } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'

export function ResumePage({ theme, toggleTheme }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    const originalTitle = document.title
    document.title = `Résumé | ${PROFILE.name}`
    return () => {
      document.title = originalTitle
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white py-6 sm:py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col min-h-[calc(100vh-4rem)]">
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 p-4 bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)]">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#/"
              className="min-h-[40px] px-3 py-1.5 flex items-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-100 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </a>
            <div className="h-6 w-[2px] bg-slate-200 dark:bg-neutral-800 hidden sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-700 dark:text-zinc-300">
              <FileText className="w-4 h-4 text-purple-700 dark:text-cyan-400" aria-hidden="true" />
              <span>Harsh_Resume.pdf</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
            {toggleTheme && (
              <button
                type="button"
                onClick={toggleTheme}
                className="min-h-[40px] min-w-[40px] p-2 border-2 border-slate-950 dark:border-neutral-700 bg-slate-100 dark:bg-[#141418] flex items-center justify-center cursor-pointer"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-yellow-400" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4 text-purple-700" aria-hidden="true" />
                )}
              </button>
            )}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none min-h-[40px] px-4 py-2 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-100 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Open in Tab</span>
            </a>
            <a
              href={PROFILE.resumePath}
              download="Harsh_Resume.pdf"
              className="flex-1 sm:flex-none min-h-[40px] px-4 py-2 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-yellow-400 text-black hover:bg-slate-950 hover:text-white dark:hover:bg-cyan-400 dark:hover:text-black transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </header>

        <main className="flex-1 min-h-[540px] relative">
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />

          <div className="relative w-full h-[78vh] min-h-[520px] bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 shadow-2xl overflow-hidden flex flex-col">
            <h1 className="sr-only">Harsh Résumé PDF Viewer</h1>

            {/* Native Iframe PDF Viewer (Desktop) */}
            <div className="hidden md:block w-full h-full">
              <iframe
                src={`${PROFILE.resumePath}#view=FitH`}
                className="w-full h-full border-none"
                title="Harsh Résumé PDF"
              />
            </div>

            {/* Mobile Fallback Card */}
            <div className="flex md:hidden w-full h-full p-6 flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-purple-500/10 dark:bg-cyan-500/10 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-purple-700 dark:text-cyan-400" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-lg font-black text-slate-950 dark:text-white mb-2">
                View Résumé on Mobile
              </h2>
              <p className="text-xs text-slate-800 dark:text-zinc-300 max-w-sm mb-6 font-bold leading-relaxed">
                Mobile browsers often limit inline PDF embeds. Open the PDF in a new tab or download it directly below.
              </p>

              <div className="flex flex-col gap-3 w-full max-w-xs">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] py-3 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-100 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Open PDF in Tab</span>
                </a>
                <a
                  href={PROFILE.resumePath}
                  download="Harsh_Resume.pdf"
                  className="w-full min-h-[44px] py-3 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-yellow-400 text-black hover:bg-slate-950 hover:text-white transition-colors cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
