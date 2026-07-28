import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// STYLES (no Tailwind — everything is self-contained)
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  --pill-bg: linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
  --pill-bg-hover: linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 100%);
  --pill-border: rgba(255,255,255,0.08);
  --pill-border-hover: rgba(255,255,255,0.2);
}

/* Animations */
@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  100% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.9; }
}
@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(239,68,68,0.5)); }
  15%, 45% { transform: scale(1.25); filter: drop-shadow(0 0 12px rgba(239,68,68,0.8)); }
  30% { transform: scale(1); }
}

/* Aurora BG */
.cf-aurora {
  position: absolute;
  top: 50%; left: 50%;
  width: 80vw; height: 60vh;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  background: radial-gradient(circle at 50% 50%, rgba(139,92,246,0.15) 0%, rgba(6,182,212,0.12) 40%, transparent 70%);
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

/* Grid BG */
.cf-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-size: 60px 60px;
  background-image:
    linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

/* Giant BG Text */
.cf-giant-text {
  position: absolute;
  bottom: -5vh;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  z-index: 0;
  pointer-events: none;
  user-select: none;
  font-size: 20vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255,255,255,0.05);
  background: linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 60%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* Heading Glow */
.cf-heading {
  font-size: clamp(2.5rem, 8vw, 6rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  text-align: center;
  margin-bottom: 2.5rem;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.4) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 25px rgba(139,92,246,0.3));
}

/* Glass Pill */
.cf-pill {
  background: var(--pill-bg);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.06);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.cf-pill:hover {
  background: var(--pill-bg-hover);
  border-color: var(--pill-border-hover);
  box-shadow: 0 20px 40px -10px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.12);
  color: #ffffff;
}

/* Marquee */
.cf-marquee-track {
  display: flex;
  width: max-content;
  animation: footer-scroll-marquee 35s linear infinite;
}
.cf-marquee-item {
  display: flex;
  align-items: center;
  gap: 3rem;
  padding: 0 1.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  color: rgba(255,255,255,0.35);
  text-transform: uppercase;
  white-space: nowrap;
}
.cf-marquee-item .dot-purple { color: rgba(139,92,246,0.6); }
.cf-marquee-item .dot-cyan   { color: rgba(6,182,212,0.6); }
`;

// -------------------------------------------------------------------------
// MAGNETIC BUTTON
// -------------------------------------------------------------------------
const MagneticButton = React.forwardRef(
  ({ className, children, as: Component = "button", style, ...props }, forwardedRef) => {
    const localRef = useRef(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const el = localRef.current;
      if (!el) return;

      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        gsap.to(el, { x: x * 0.35, y: y * 0.35, scale: 1.05, ease: "power2.out", duration: 0.4 });
      };
      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, scale: 1, ease: "elastic.out(1, 0.3)", duration: 1.2 });
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => { el.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", onLeave); };
    }, []);

    return (
      <Component
        ref={(node) => {
          localRef.current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) forwardedRef.current = node;
        }}
        className={cn("cursor-pointer", className)}
        style={{ cursor: "pointer", ...style }}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// MARQUEE ITEM
// -------------------------------------------------------------------------
function MarqueeItem() {
  return (
    <div className="cf-marquee-item">
      <span>AI & Machine Learning</span> <span className="dot-purple">✦</span>
      <span>Full-Stack Development</span> <span className="dot-cyan">✦</span>
      <span>Open Source Enthusiast</span> <span className="dot-purple">✦</span>
      <span>Building The Future</span>   <span className="dot-cyan">✦</span>
      <span>Always Learning</span>       <span className="dot-purple">✦</span>
    </div>
  );
}

// -------------------------------------------------------------------------
// CINEMATIC FOOTER
// -------------------------------------------------------------------------
export function CinematicFooter() {
  const wrapperRef = useRef(null);
  const giantTextRef = useRef(null);
  const headingRef = useRef(null);
  const linksRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh", scale: 1, opacity: 1, ease: "power1.out",
          scrollTrigger: { trigger: wrapperRef.current, start: "top 80%", end: "bottom bottom", scrub: 1 }
        }
      );
      gsap.fromTo([headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: wrapperRef.current, start: "top 40%", end: "bottom bottom", scrub: 1 }
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  /* --- shared inline style fragments --- */
  const socialBtnStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.75rem",
    padding: "1.1rem 2.2rem",
    borderRadius: "9999px",
    color: "#e4e4e7",
    fontWeight: 700,
    fontSize: "0.875rem",
    textDecoration: "none",
  };

  const smallBtnStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.65rem 1.4rem",
    borderRadius: "9999px",
    color: "rgba(255,255,255,0.5)",
    fontWeight: 500,
    fontSize: "0.78rem",
    textDecoration: "none",
  };

  const iconStyle = { width: "1.25rem", height: "1.25rem", color: "rgba(255,255,255,0.4)", flexShrink: 0 };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Curtain-reveal wrapper */}
      <div
        id="footer-section"
        ref={wrapperRef}
        className="cf-curtain-container"
        style={{ position: "relative", height: "100vh", width: "100%", clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        {/* Fixed footer underneath */}
        <footer
          className="cinematic-footer-wrapper"
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            background: "#050508",
            color: "#e4e4e7",
          }}
        >
          {/* BG layers */}
          <div className="cf-aurora" />
          <div className="cf-grid" />
          <div ref={giantTextRef} className="cf-giant-text">HARSH</div>

          {/* ---- MARQUEE (top) ---- */}
          <div style={{
            position: "relative",
            zIndex: 10,
            overflow: "hidden",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(5,5,8,0.7)",
            backdropFilter: "blur(12px)",
            padding: "1rem 0",
            marginTop: "3rem",
            transform: "rotate(-2deg) scale(1.1)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
          }}>
            <div className="cf-marquee-track">
              <MarqueeItem />
              <MarqueeItem />
            </div>
          </div>

          {/* ---- CENTER CONTENT ---- */}
          <div style={{
            position: "relative",
            zIndex: 10,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 1.5rem",
            maxWidth: "64rem",
            width: "100%",
            margin: "0 auto",
          }}>
            <h2 ref={headingRef} className="cf-heading">Let's Connect</h2>

            <div ref={linksRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem", width: "100%" }}>
              {/* Primary social buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.875rem" }}>
                <MagneticButton as="a" href="https://www.linkedin.com/in/notharsh/" target="_blank" rel="noopener noreferrer" className="cf-pill" style={socialBtnStyle}>
                  <svg style={iconStyle} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                  LinkedIn
                </MagneticButton>

                <MagneticButton as="a" href="https://github.com/itsJ0ker" target="_blank" rel="noopener noreferrer" className="cf-pill" style={socialBtnStyle}>
                  <svg style={iconStyle} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                  GitHub
                </MagneticButton>

                <MagneticButton as="a" href="https://www.instagram.com/iharsh.zip" target="_blank" rel="noopener noreferrer" className="cf-pill" style={socialBtnStyle}>
                  <svg style={iconStyle} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                  Instagram
                </MagneticButton>
              </div>

              {/* Secondary links */}
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.625rem" }}>
                <MagneticButton as="a" href="mailto:iharshbirla@gmail.com" className="cf-pill" style={smallBtnStyle}>
                  ✉ Email Me
                </MagneticButton>
                <MagneticButton as="a" href="#/resume" className="cf-pill" style={smallBtnStyle}>
                  📄 Resume
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* ---- BOTTOM BAR ---- */}
          <div style={{
            position: "relative",
            zIndex: 20,
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 2rem 2rem",
            flexShrink: 0,
          }}>
            {/* Copyright — left */}
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              © 2026 Harsh. All rights reserved.
            </div>

            {/* Crafted with ❤ — center 
            <div className="cf-pill" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.6rem 1.25rem",
              borderRadius: "9999px",
              cursor: "default",
            }}>
              <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.6rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>Crafted with</span>
              <span style={{ fontSize: "0.85rem", color: "#ef4444", animation: "footer-heartbeat 2s cubic-bezier(0.25,1,0.5,1) infinite", display: "inline-block" }}>❤</span>
              <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.6rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>by</span>
              <span style={{ color: "#fff", fontWeight: 900, fontSize: "0.7rem", marginLeft: "0.15rem" }}>Harsh</span>
            </div>*/}

            {/* Back to top — right */}
            <MagneticButton
              as="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="cf-pill"
              style={{
                width: "2.75rem",
                height: "2.75rem",
                borderRadius: "9999px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(255,255,255,0.4)",
                background: "var(--pill-bg)",
                border: "1px solid var(--pill-border)",
              }}
            >
              <svg style={{ width: "1.15rem", height: "1.15rem" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}
