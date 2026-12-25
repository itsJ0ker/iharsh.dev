# Harsh — Developer Portfolio (`iharsh.dev`)

Personal portfolio for **Harsh**, a Full-Stack Developer & Applied AI Developer (BCA Graduate, 2026 — Data Science elective specialization). Designed with a neo-brutalist Developer OS aesthetic supporting both dark and light themes, reduced-motion preferences, keyboard navigation, and an interactive terminal synced with centralized portfolio data.

## Key Features

- **Centralized Content Source (`src/data/portfolio.js`):** Keeps Hero, Projects, Experience, Skills, About, Terminal, and Contact aligned.
- **Featured Projects & Case Studies:** Architecture SVG diagrams, concise problem/role/outcome summaries, verified public GitHub links, and explicit `"Source private"` states where repositories are private.
- **Interactive Terminal (`#terminal`):** Read-only in-browser command shell supporting `help`, `about`, `projects`, `experience`, `skills`, `contact`, `neofetch`, `whoami`, and `clear`.
- **Dedicated Résumé Route (`#/resume`):** Safe hash routing separated from in-page section anchors, with desktop iframe preview, mobile fallback, and direct PDF download.
- **Accessible Contact Form (`#contact`):** Client-side validation, associated labels, inline error/status feedback, duplicate-submit protection, honeypot field, and graceful fallback when `VITE_WEB3FORMS_KEY` is not configured.
- **Dark & Light Themes + Reduced Motion:** High-contrast theme tokens, custom cursor disabled on coarse pointers, and `prefers-reduced-motion` support across CSS, Lenis, GSAP, and Framer Motion.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | React 19, Vite 8 |
| **Styling** | Tailwind CSS v4, CSS custom properties |
| **Motion** | Framer Motion, GSAP (ScrollTrigger), Lenis |
| **Icons** | Lucide React |
| **Contact API** | Web3Forms (optional via env key) |

## Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/itsJ0ker/iharsh.dev.git
cd iharsh.dev
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables (optional)
Create a `.env` file in the root directory if you want live Web3Forms delivery:
```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key_here
```

### 4. Run locally
```bash
npm run dev
```

### 5. Lint, test, and build
```bash
npm run lint
npm test
npm run build
```

## Connect

- **Portfolio:** [https://iharsh.dev](https://iharsh.dev)
- **GitHub:** [github.com/itsJ0ker](https://github.com/itsJ0ker)
- **LinkedIn:** [linkedin.com/in/notharsh](https://www.linkedin.com/in/notharsh/)
- **Instagram:** [@iharsh.zip](https://www.instagram.com/iharsh.zip)
- **Email:** [iharshbirla@gmail.com](mailto:iharshbirla@gmail.com)
