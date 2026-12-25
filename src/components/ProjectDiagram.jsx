/**
 * Crisp inline SVG architecture diagrams representing each project's real system flow.
 * Used as honest visual evidence without fake screenshots or exposed private records.
 */

export function ProjectDiagram({ type, alt }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full overflow-hidden border-2 border-slate-950 dark:border-neutral-700 bg-slate-50 dark:bg-[#050508] p-3 mb-5"
    >
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="font-mono text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-zinc-400">
          Architecture Diagram
        </span>
        <span className="font-mono text-[10px] font-bold text-purple-700 dark:text-cyan-400">
          SVG // Redacted Overview
        </span>
      </div>

      {type === 'renaissance' && (
        <svg viewBox="0 0 560 150" className="w-full h-auto" aria-hidden="true">
          <rect x="8" y="14" width="116" height="44" fill="#facc15" stroke="currentColor" strokeWidth="2" />
          <text x="66" y="33" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">Main Site</text>
          <text x="66" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e293b" fontFamily="monospace">Next.js 16</text>

          <line x1="124" y1="36" x2="152" y2="36" stroke="currentColor" strokeWidth="2" />
          <polygon points="152,32 160,36 152,40" fill="currentColor" />

          <rect x="160" y="14" width="124" height="44" fill="#38bdf8" stroke="currentColor" strokeWidth="2" />
          <text x="222" y="33" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">Registration</text>
          <text x="222" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Verify + Selfie</text>

          <line x1="284" y1="36" x2="312" y2="36" stroke="currentColor" strokeWidth="2" />
          <polygon points="312,32 320,36 312,40" fill="currentColor" />

          <rect x="320" y="14" width="112" height="44" fill="#c084fc" stroke="currentColor" strokeWidth="2" />
          <text x="376" y="33" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">QR Passes</text>
          <text x="376" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Nodemailer</text>

          <line x1="432" y1="36" x2="452" y2="36" stroke="currentColor" strokeWidth="2" />
          <polygon points="452,32 460,36 452,40" fill="currentColor" />

          <rect x="460" y="14" width="92" height="44" fill="#34d399" stroke="currentColor" strokeWidth="2" />
          <text x="506" y="33" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">Check-In</text>
          <text x="506" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Scanner</text>

          <line x1="222" y1="58" x2="222" y2="86" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="506" y1="58" x2="506" y2="86" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="222" y1="86" x2="506" y2="86" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />

          <rect x="8" y="96" width="268" height="42" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="142" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" fontFamily="monospace">Supabase + PostgreSQL RPC</text>
          <text x="142" y="128" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.75" fontFamily="monospace">Storage · Auth · Attendance Records</text>

          <rect x="292" y="96" width="260" height="42" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="422" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" fontFamily="monospace">Role-Based Admin Dashboards</text>
          <text x="422" y="128" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.75" fontFamily="monospace">Analytics · Recharts · Excel Export</text>
        </svg>
      )}

      {type === 'exam-saas' && (
        <svg viewBox="0 0 560 150" className="w-full h-auto" aria-hidden="true">
          <rect x="8" y="14" width="144" height="46" fill="#38bdf8" stroke="currentColor" strokeWidth="2" />
          <text x="80" y="34" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">Next.js + React</text>
          <text x="80" y="48" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Multi-School Portals</text>

          <line x1="152" y1="37" x2="196" y2="37" stroke="currentColor" strokeWidth="2" />
          <polygon points="196,33 204,37 196,41" fill="currentColor" />

          <rect x="204" y="14" width="152" height="46" fill="#facc15" stroke="currentColor" strokeWidth="2" />
          <text x="280" y="34" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">Cloudflare Workers</text>
          <text x="280" y="48" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e293b" fontFamily="monospace">Tenant Auth &amp; API</text>

          <line x1="356" y1="37" x2="398" y2="37" stroke="currentColor" strokeWidth="2" />
          <polygon points="398,33 406,37 398,41" fill="currentColor" />

          <rect x="406" y="14" width="146" height="46" fill="#34d399" stroke="currentColor" strokeWidth="2" />
          <text x="479" y="34" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">QR Certificates</text>
          <text x="479" y="48" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Public Verify Route</text>

          <line x1="280" y1="60" x2="280" y2="86" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />

          <rect x="8" y="94" width="174" height="44" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="95" y="113" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" fontFamily="monospace">Cloudflare D1</text>
          <text x="95" y="127" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.75" fontFamily="monospace">Tenant-Scoped SQL</text>

          <rect x="193" y="94" width="174" height="44" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="280" y="113" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" fontFamily="monospace">Cloudflare R2</text>
          <text x="280" y="127" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.75" fontFamily="monospace">Certificates &amp; Assets</text>

          <rect x="378" y="94" width="174" height="44" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="465" y="113" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" fontFamily="monospace">Exam Recovery</text>
          <text x="465" y="127" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.75" fontFamily="monospace">Autosave &amp; Resume</text>
        </svg>
      )}

      {type === 'speech-llm' && (
        <svg viewBox="0 0 560 150" className="w-full h-auto" aria-hidden="true">
          <rect x="8" y="18" width="102" height="46" fill="#facc15" stroke="currentColor" strokeWidth="2" />
          <text x="59" y="38" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#000" fontFamily="monospace">WASAPI</text>
          <text x="59" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e293b" fontFamily="monospace">Audio Capture</text>

          <line x1="110" y1="41" x2="128" y2="41" stroke="currentColor" strokeWidth="2" />
          <polygon points="128,37 136,41 128,45" fill="currentColor" />

          <rect x="136" y="18" width="96" height="46" fill="#c084fc" stroke="currentColor" strokeWidth="2" />
          <text x="184" y="38" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#000" fontFamily="monospace">Silero VAD</text>
          <text x="184" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Speech Filter</text>

          <line x1="232" y1="41" x2="250" y2="41" stroke="currentColor" strokeWidth="2" />
          <polygon points="250,37 258,41 250,45" fill="currentColor" />

          <rect x="258" y="18" width="124" height="46" fill="#38bdf8" stroke="currentColor" strokeWidth="2" />
          <text x="320" y="38" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#000" fontFamily="monospace">faster-whisper</text>
          <text x="320" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">STT Queue Worker</text>

          <line x1="382" y1="41" x2="400" y2="41" stroke="currentColor" strokeWidth="2" />
          <polygon points="400,37 408,41 400,45" fill="currentColor" />

          <rect x="408" y="18" width="144" height="46" fill="#34d399" stroke="currentColor" strokeWidth="2" />
          <text x="480" y="38" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#000" fontFamily="monospace">LLM Router</text>
          <text x="480" y="52" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Provider Fallback</text>

          <rect x="8" y="92" width="266" height="42" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="141" y="110" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" fontFamily="monospace">Python / FastAPI Backend</text>
          <text x="141" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.75" fontFamily="monospace">Decoupled Queues · WebSocket Stream</text>

          <line x1="274" y1="113" x2="294" y2="113" stroke="currentColor" strokeWidth="2" />
          <polygon points="294,109 302,113 294,117" fill="currentColor" />

          <rect x="302" y="92" width="250" height="42" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="427" y="110" textAnchor="middle" fontSize="10" fontWeight="800" fill="currentColor" fontFamily="monospace">Electron + React Desktop UI</text>
          <text x="427" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.75" fontFamily="monospace">Live Transcript &amp; Practice Notes</text>
        </svg>
      )}

      {type === 'antechos' && (
        <svg viewBox="0 0 560 120" className="w-full h-auto" aria-hidden="true">
          <rect x="14" y="24" width="150" height="68" fill="#facc15" stroke="currentColor" strokeWidth="2" />
          <text x="89" y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">React Frontend</text>
          <text x="89" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e293b" fontFamily="monospace">Mobile-First UI</text>
          <text x="89" y="81" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e293b" fontFamily="monospace">Tailwind + Motion</text>

          <line x1="164" y1="58" x2="198" y2="58" stroke="currentColor" strokeWidth="2" />
          <polygon points="198,54 206,58 198,62" fill="currentColor" />

          <rect x="206" y="24" width="150" height="68" fill="#38bdf8" stroke="currentColor" strokeWidth="2" />
          <text x="281" y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">Discovery Catalog</text>
          <text x="281" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Dynamic Search</text>
          <text x="281" y="81" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Program Filtering</text>

          <line x1="356" y1="58" x2="390" y2="58" stroke="currentColor" strokeWidth="2" />
          <polygon points="390,54 398,58 390,62" fill="currentColor" />

          <rect x="398" y="24" width="148" height="68" fill="#c084fc" stroke="currentColor" strokeWidth="2" />
          <text x="472" y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000" fontFamily="monospace">Cloudinary CDN</text>
          <text x="472" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Optimized Media</text>
          <text x="472" y="81" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="monospace">Responsive Assets</text>
        </svg>
      )}
    </div>
  )
}
