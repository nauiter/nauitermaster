# Nauiter Master | AI Strategist & Digital Artist

> **"Exploring the edge between Intelligence, Art, and Automation."**

This repository contains the source code for Nauiter Master's professional portfolio. An immersive, high-performance, and visually striking web application designed to demonstrate expertise in Artificial Intelligence, Generative Design, and Software Engineering.

## 🌌 Project Overview

This project is an interactive **Single Page Application (SPA)** featuring:
- **"Cosmic" Design System:** A futuristic aesthetic with glassmorphism, neon gradients, and particle animations.
- **Internationalization (i18n):** Bilingual routes for English (`/en`) and Portuguese (`/pt`), with IP/browser language detection.
- **Project Showcase:** An interactive carousel with the 6 active initiatives — *O Verme Passeia*, *Figueiredo Law*, *Avalia Macapá*, *Chaos Oracle*, *QA Master* and *Nyet Future*.
- **Impact Metrics:** Animated data visualization regarding professional reach.
- **Compliance:** Full LGPD implementation (Cookie Consent, Terms of Use, and Privacy Policy).
- **SEO & GEO:** Per-route metadata, JSON-LD (Organization, Person, CreativeWork, Service, FAQPage, BreadcrumbList), bilingual sitemap with hreflang, segmented `robots.txt` and `/llms.txt` for AI assistants.

> Nothing is being sold on the site at the moment: there are no mentorship
> programs or prices. Contact happens through the channels listed in the
> Contact section and the Lucy assistant.

## 🤖 AI Assistant & Admin Features

### Lucy AI Chat
- Floating chat assistant for contact and lead qualification
- Extremely brief responses (2-3 sentences max)
- Automatic lead capture from email detection in conversations
- Success notification when lead is captured
- Multi-language support (PT/EN)

### Contact form
- PT/EN form inspired by Nyet Future: name, email, optional subject and message.
- Privately stored in Lovable Cloud `contact_submissions`; visitors cannot read submissions.
- `contact-submit` validates input, saves first and sends a Lovable owner notification to the project owner’s Lovable sign-in address, with reply-to set to the visitor.
- No sender domain is required for this owner-only notification. Workspace hourly limits can prevent a notification; saved messages remain available.
- View messages in `/fimo_admin` under Contact messages / Mensagens de contato, newest first with pagination.
- No visitor confirmation email, marketing subscription or paid offer is added.
- Verification (2026-12-17): 17 validation/feedback tests passed; PT/EN checked at 375px and 1280px; genuine submission returned `notified: true` and stored `notification_sent: true`. Test admin could read it; signed-out and non-admin visitors could not. The test message and temporary admin role were removed. Delivery to the inbox itself was not inspected; the function log tool returned no entries.
- Run contact tests with `bunx vitest run --maxWorkers=2`.

### Admin Panel (/fimo_admin)
- **Dashboard**: Lead metrics, conversion rates, status breakdown
- **Leads Management**: Search, filter, CSV export, conversation history
- **Knowledge Base**: Configure Lucy's responses
- **Settings**: Site-wide configurations
- Mentorship tier management remains in the codebase but is disabled in the
  public site (no pricing is offered)

### Security
- Row Level Security (RLS) on all tables
- Admin-only access to sensitive data
- GDPR-compliant conversation management (DELETE policy)

## 🚀 Tech Stack

The project was built using the most modern technologies in the React ecosystem:

- **Core:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & [tsParticles](https://particles.js.org/)
- **State Management:** [TanStack Query](https://tanstack.com/query/latest)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Backend/Integrations:** Supabase (Configured)

## 🛠️ Installation & Local Development

To run this project locally, follow the steps below:

### Prerequisites
- Node.js (Version 18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/nauiter-master-portfolio.git
   cd nauiter-master-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📄 Project Structure

- `/src/components`: Modular components (UI, Sections, Layout).
- `/src/hooks`: Custom hooks (i18n, Animations, Observer).
- `/src/lib`: Utilities, constants, and translation configurations.
- `/src/pages`: Main application routes.
- `/public`: `robots.txt`, `sitemap.xml`, `llms.txt`, social image, résumé PDF.

## 📚 Documentation

- [`docs/PERFORMANCE_SEO_GEO_2026-09.md`](docs/PERFORMANCE_SEO_GEO_2026-09.md) — latest performance, SEO, GEO and robots round (Sept 2026).
- [`docs/IMAGE_OPTIMIZATION.md`](docs/IMAGE_OPTIMIZATION.md) — image budgets, compression commands and loading strategy.
- [`ANALISE_TECNICA_PROJETO.md`](ANALISE_TECNICA_PROJETO.md) — full technical analysis (architecture, performance, SEO, LGPD, i18n).
- [`docs/SECTION_SYSTEM.md`](docs/SECTION_SYSTEM.md) — layout/section conventions.
- [`docs/GA4_EVENTS_TRACKING.md`](docs/GA4_EVENTS_TRACKING.md) — analytics events.

---

© 2025-2026 Nauiter Master. All Rights Reserved.
