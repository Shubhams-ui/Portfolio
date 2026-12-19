# Shubham | Portfolio

### Applied AI Engineer · Computer Vision · AI Systems

A personal portfolio showcasing my engineering projects, technical skills, and work in applied artificial intelligence, computer vision, and machine learning.

Built to present not just what I develop, but how I approach engineering problems, design systems, and build practical AI-powered applications.

---

## About Me

I'm **Shubham**, a Computer Science undergraduate at **ABES Engineering College, Ghaziabad**, pursuing B.Tech (2024–2028).

My interests include applied AI, computer vision, machine learning, generative AI, and backend engineering.

I enjoy building practical systems that combine intelligent models, reliable backend architectures, and intuitive interfaces.

- 🎓 B.Tech CSE — ABES Engineering College
- 📍 Ghaziabad, Uttar Pradesh, India
- 📊 CGPA: 7.46
- 🎯 Interested in Applied AI and Computer Vision Engineering
- 💼 Open to internship opportunities

---

## Featured Projects

### 01. Signal-IQ — Smart Traffic Management System

AI-powered traffic management using YOLOv8 and computer vision to estimate vehicle density and optimize traffic signals at four-way intersections.

**Key Features**
- Vehicle detection and density estimation.
- Adaptive traffic signal control.
- Emergency vehicle detection and signal preemption.
- Machine-learning-based traffic demand forecasting.
- Real-time monitoring dashboard.
- MongoDB-based data persistence.

**Tech Stack:** Python · FastAPI · YOLOv8 · Computer Vision · MongoDB

**Backend Testing:** 78 tests, 76 passing, 0 failures.

### 02. Kisan Saathi — AI Crop Disease Detection Platform

A mobile-first agricultural platform combining AI-powered crop disease identification with intelligent farming assistance.

**Key Features**
- Crop image processing and disease prediction.
- PyTorch-based machine learning workflows.
- EfficientNet-B0 experimentation.
- Transfer learning with PlantVillage and PlantDoc datasets.
- FastAPI backend and MongoDB integration.

**Tech Stack:** Python · FastAPI · PyTorch · Next.js · MongoDB

### 03. AI Research Agent

A Generative AI research automation prototype developed during the HCL × GUVI hackathon.

**Key Features**
- Automated information retrieval.
- Information processing and organization.
- AI-powered research workflows.

**Focus:** Generative AI · Research Automation · AI Agents

---

## Technology Stack

| Category | Technologies |
|---|---|
| Languages | C++, Python, JavaScript, SQL |
| Frontend | HTML, CSS, Next.js |
| Backend | FastAPI, Node.js, Express, REST APIs |
| Databases | MongoDB, MongoDB Atlas, MySQL |
| AI / ML | PyTorch, YOLOv8, CNN, Computer Vision, Scikit-learn concepts |
| AI Development | Generative AI, Prompt Engineering, AI Agents, Agentic Workflows |
| Tools | Git, GitHub, VS Code |

---

## Certifications

- AWS Academy — Generative AI Foundations
- NASSCOM FutureSkills Prime — Exploratory Data Analysis (Gold, 79%)
- NASSCOM — Generative AI
- IBM — Prompt Engineering for Everyone
- Tata / Forage — GenAI-Powered Data Analytics
- NxtWave — AI for Students

---

## Built With

- **Next.js** — React framework and application architecture.
- **TypeScript** — Type-safe development.
- **Tailwind CSS v4** — Utility-first styling.
- **Motion** — Interface animations and interactions.
- **Lucide React** — Icon system.
- **Geist, Geist Mono, Newsreader & Caveat** — Typography.

### Design Philosophy

The portfolio follows a warm paper-scrapbook aesthetic — a personal field notebook
where technical work is pinned up as taped cards, sticky notes and pastel file tiles,
with dark figure plates reserved for the live simulation and diagrams.

- Warm cream grid-paper background with soft radial washes and ink typography.
- Caveat handwritten display for headings, Newsreader serif for body prose, Geist for UI and Geist Mono for eyebrows.
- Taped cards, sticky notes, paper tape and hand-drawn doodles (signal, leaf, plane, cut line).
- Work is browsed inside a `~/shubham/workspace` terminal window with filter tabs and pastel project cards.
- Structured engineering case studies with an active contents rail and reading progress.
- An intro loader with rotating multilingual greetings, a progress rule and a paper-plane mascot (2.4 s minimum, 4.8 s maximum, 0.7 s fade/scale exit).
- A typewriter hero line with an inline ▍ caret (70 ms type / 35 ms delete / 1600 ms hold), staggered scroll reveals and spring hover lifts on the paper notes.
- A paper-cut landscape footer with a small clickable signal doodle.
- Motion is built on the installed `motion` package (Framer Motion); reduced-motion users skip the intro and get static text plus opacity-only reveals.
- Accessibility-conscious interactions: skip link, focus states, AA contrast and an 11px label floor.

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Shubhams-ui/Portfolio.git
```

Navigate to the project:

```bash
cd Portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open in your browser:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

The build is a static export written to `out/`. There is no `start` script: the
deployable artifact is that folder, not a Node server.

### Resume

The published resume is `public/resume.pdf`; the hero, navbar and contact panel
open it in a new tab where it can be viewed, downloaded or printed. To update it,
replace that file and keep the name. The copy in the repo has the Expense Tracker
project removed so it matches the three-project portfolio.

### Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds the site on every push to `main` and
publishes `out/` to `https://shubhams-ui.github.io/Portfolio/`. Project pages are
served from a subdirectory, so the build sets:

| Variable                | Value                          |
| ----------------------- | ------------------------------ |
| `NEXT_PUBLIC_BASE_PATH` | `/Portfolio`                   |
| `NEXT_PUBLIC_SITE_URL`  | `https://shubhams-ui.github.io` |

One-time setup: **Settings → Pages → Source → GitHub Actions**. To reproduce the
deployed build locally:

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/Portfolio"
$env:NEXT_PUBLIC_SITE_URL="https://shubhams-ui.github.io"
npm run build
```

---

## Connect With Me

**Shubham**

- GitHub: [@Shubhams-ui](https://github.com/Shubhams-ui)
- LinkedIn: [shubhamssinghs](https://linkedin.com/in/shubhamssinghs)
- Email: [shubhams22036@gmail.com](mailto:shubhams22036@gmail.com)

---

<p align="center">
  Designed and engineered by <strong>Shubham</strong>
  <br/>
  Building practical AI systems, one experiment at a time.
</p>
