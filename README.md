# ✦ HARSH — DEVELOPER PORTFOLIO & AI OS ✦

[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62B)](https://vite.dev)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com)
[![WebGPU Ready](https://img.shields.io/badge/WebGPU-Ready-emerald?style=for-the-badge)](https://gpuweb.github.io/gpuweb/)

Welcome to my developer portfolio! Designed with a **high-contrast neobrutalist aesthetic**, this single-page application serves as a dynamic portal to my background as an **AI & Machine Learning Practitioner** and **Full-Stack Software Engineer**.

---

## 🚀 Key Features

*   **⚡ Brutalist Terminal Console:** An interactive, fully functional in-browser CLI emulator. Type commands like `about`, `skills`, `projects`, or `contact` to explore my portfolio dynamically.
*   **🌗 Universal Contrast Theme System:** Transitions smoothly between high-contrast dark mode and neo-blueprint light theme.
*   **📑 Full-Screen PDF Viewer Routing:** A dedicated client-side hash route (`#/resume`) showing a fullscreen interactive resume preview with download and external tab handles.
*   **⚙️ Core Status Console:** An interactive dashboard calculating average capability scores, focuses, and simulating real-time system metrics (like live uptime indicators).
*   **📬 Web3Forms Integration:** Direct-to-inbox contact portal using secure client-side API requests.
*   **🌀 Cinematic Motion:** Smooth scrolling driven by Lenis and fluid animation staggers controlled via GSAP ScrollTrigger.

---

## 🛠️ Tech Stack & Tooling

| Layer | Technologies & Libraries |
| :--- | :--- |
| **Core Framework** | React.js (ES6+), Vite, TypeScript |
| **Styling & Theme** | Tailwind CSS v4, Custom CSS tokens, Brutalist grid systems |
| **Animations** | GSAP (ScrollTrigger, context), Lenis Smooth Scroll |
| **Icons** | Lucide React |
| **Contact API** | Web3Forms Gateway |

---

## 📂 Project Structure

```text
myportfolio/
├── public/                 # Static assets
│   └── resume.pdf          # Full-size resume document
├── src/
│   ├── components/         # Page components
│   │   ├── ui/
│   │   │   └── motion-footer.jsx
│   │   ├── AboutSection.jsx
│   │   ├── CinematicFooter.jsx
│   │   ├── ContactSection.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── InteractiveTerminal.jsx
│   │   ├── MagneticButton.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ResumePage.jsx
│   │   └── TechStackSection.jsx
│   ├── App.jsx             # Main router & theme provider
│   ├── index.css           # Custom scrollbars, animations, variables
│   └── main.jsx            # React root mount point
├── .env                    # Local environment config
├── package.json
└── README.md
```

---

## ⚙️ Quick Start & Installation

### 1. Clone the repository
```bash
git clone https://github.com/itsJ0ker/myportfolio.git
cd myportfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure the environment variables
Create a `.env` file in the root directory:
```env
# Get a free access key from https://web3forms.com/
VITE_WEB3FORMS_KEY=your_web3forms_access_key_here
```

### 4. Run the local development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 5. Build for production
To build a highly optimized static bundle ready for deployment:
```bash
npm run build
```
Vite will compile the code to the `/dist` directory.

---

## 🖥️ Terminal Cheat Sheet

Type these commands in the terminal emulator at the bottom of the homepage:
*   `help` - Lists all available commands.
*   `about` - Displays profile summary and academic diploma status.
*   `skills` - Outputs current tech stack proficiencies.
*   `projects` - Shows live products and core metrics.
*   `contact` - Outputs social handles and direct links.
*   `clear` - Empties the command buffer.

---

## 🤝 Connect with Me

*   **LinkedIn:** [linkedin.com/in/notharsh](https://www.linkedin.com/in/notharsh/)
*   **GitHub:** [github.com/itsJ0ker](https://github.com/itsJ0ker)
*   **Instagram:** [@iharsh.zip](https://www.instagram.com/iharsh.zip)
*   **Email:** [iharshbirla@gmail.com](mailto:iharshbirla@gmail.com)
