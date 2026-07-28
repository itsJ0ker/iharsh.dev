import { useEffect } from 'react'
import { ArrowLeft, Download, ExternalLink, FileText } from 'lucide-react'

export function ResumePage() {
  // Scroll to top on mount and set page title
  useEffect(() => {
    window.scrollTo(0, 0)
    const originalTitle = document.title
    document.title = "Resume | Harsh"
    return () => {
      document.title = originalTitle
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white pt-24 pb-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
        
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 p-4 bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)]">
          <div className="flex items-center gap-3">
            <a
              href="#/"
              className="px-3 py-1.5 flex items-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-100 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </a>
            <div className="h-6 w-[2px] bg-slate-200 dark:bg-neutral-800 hidden sm:block" />
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-500">
              <FileText className="w-4 h-4 text-purple-700 dark:text-cyan-400" />
              <span className="text-slate-900 dark:text-zinc-300">resume.pdf</span>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-4 py-2 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-100 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open in New Tab</span>
            </a>
            <a
              href="/resume.pdf"
              download="Harsh_Resume.pdf"
              className="flex-1 sm:flex-none px-4 py-2 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-950 text-white dark:bg-white dark:text-black hover:bg-purple-700 dark:hover:bg-cyan-400 dark:hover:text-black transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* PDF Viewer Container */}
        <div className="flex-1 min-h-[500px] relative group">
          {/* Shadow Offset Layer */}
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />
          
          <div className="relative w-full h-full bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 shadow-2xl overflow-hidden flex flex-col">
            
            {/* Native Iframe PDF Viewer (Desktop view) */}
            <div className="hidden md:block w-full h-full">
              <iframe
                src="/resume.pdf#view=FitH"
                className="w-full h-full border-none"
                title="Harsh's Resume"
              />
            </div>

            {/* Mobile Fallback Preview Card */}
            <div className="block md:hidden w-full h-full p-8 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-purple-500/10 dark:bg-cyan-500/10 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-purple-700 dark:text-cyan-400" />
              </div>
              <h3 className="font-heading text-lg font-black text-slate-950 dark:text-white mb-2">
                Mobile PDF Viewer
              </h3>
              <p className="text-xs text-slate-800 dark:text-zinc-400 max-w-sm mb-6 font-bold leading-relaxed">
                Mobile web browsers often restrict embedded PDF rendering inside standard viewports. Please select an option below to open or download your copy directly.
              </p>
              
              <div className="flex flex-col gap-3 w-full max-w-xs">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-100 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open PDF in Tab</span>
                </a>
                <a
                  href="/resume.pdf"
                  download="Harsh_Resume.pdf"
                  className="w-full py-3 flex items-center justify-center gap-2 text-xs font-mono font-black uppercase border-2 border-slate-950 dark:border-neutral-700 bg-slate-950 text-white dark:bg-white dark:text-black hover:bg-purple-700 dark:hover:bg-cyan-400 dark:hover:text-black transition-colors cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
