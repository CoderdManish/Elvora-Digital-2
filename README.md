# NEXUS Digital Agency — Next.js Website

A premium, fully-responsive digital agency website built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (fonts, nav, footer)
│   ├── page.tsx                  # Home page
│   ├── about/page.tsx            # About Us
│   ├── services/
│   │   ├── page.tsx              # Services listing (filterable)
│   │   └── [slug]/page.tsx       # Individual service detail
│   ├── portfolio/page.tsx        # Portfolio / Case Studies
│   ├── pricing/page.tsx          # Pricing plans
│   ├── contact/page.tsx          # Contact form
│   ├── blog/
│   │   ├── page.tsx              # Blog listing
│   │   └── [slug]/page.tsx       # Blog post detail
│   ├── about/page.tsx
│   ├── careers/page.tsx
│   ├── clients/page.tsx
│   ├── faq/page.tsx
│   ├── process/page.tsx
│   ├── terms/page.tsx
│   ├── privacy/page.tsx
│   ├── not-found.tsx             # 404 page
│   ├── loading.tsx               # Global loading state
│   ├── error.tsx                 # Error boundary
│   ├── sitemap.ts                # Auto-generated sitemap
│   └── robots.ts                 # robots.txt
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky nav + mega menu + mobile drawer
│   │   └── Footer.tsx            # Multi-column footer
│   ├── sections/
│   │   ├── HeroSection.tsx       # Homepage hero with floating cards
│   │   ├── MarqueeSection.tsx    # Dual-row infinite marquee
│   │   ├── ServicesSection.tsx   # Services grid
│   │   ├── WhyUsSection.tsx      # Why choose us + stat cards
│   │   ├── ProcessSection.tsx    # Animated process timeline
│   │   ├── ProjectsSection.tsx   # Portfolio case study cards
│   │   └── HomeSections.tsx      # Tech, Testimonials, CTA, Blog, FAQ
│   └── ui/
│       ├── primitives.tsx        # Buttons, labels, badges, tags
│       ├── CustomCursor.tsx      # Magnetic cursor (desktop)
│       ├── FloatingCTA.tsx       # WhatsApp + consultation CTA
│       └── PageTransition.tsx    # Route change animation
│
├── hooks/
│   ├── useScrollReveal.ts        # Intersection Observer reveal
│   ├── useCounter.ts             # Animated number counter
│   └── useMagnetic.ts            # Magnetic button effect
│
├── lib/
│   ├── data.ts                   # All site content/data
│   └── utils.ts                  # cn(), slugify(), formatDate()
│
└── styles/
    └── globals.css               # Design tokens + base styles
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--c-bg` | `#0a0a0b` |
| `--c-bg2` | `#111114` |
| `--c-surface` | `#1c1c22` |
| `--c-accent` | `#c8f064` |
| `--c-text` | `#f0ede8` |
| `--c-text2` | `#9b9898` |

**Fonts:** Syne (headings) + DM Sans (body)

---

## 📱 Responsive Breakpoints

| Breakpoint | Width |
|-----------|-------|
| `xs` | 375px |
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |
| `3xl` | 1920px |

---

## ⚡ Performance Targets

- Lighthouse Performance: **95+**
- Lighthouse Accessibility: **100**
- Lighthouse Best Practices: **100**
- Lighthouse SEO: **100**
- LCP: **< 1.5s**
- CLS: **< 0.05**
- FID: **< 50ms**

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion + CSS
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Syne + DM Sans) via `next/font`
- **Deployment:** Vercel (recommended)

---

## 🌐 Pages Included

| Page | Route |
|------|-------|
| Home | `/` |
| About Us | `/about` |
| Services | `/services` |
| Service Detail | `/services/[slug]` |
| Portfolio | `/portfolio` |
| Pricing | `/pricing` |
| Contact | `/contact` |
| Blog | `/blog` |
| Blog Post | `/blog/[slug]` |
| Process | `/process` |
| Careers | `/careers` |
| Clients | `/clients` |
| FAQ | `/faq` |
| Terms | `/terms` |
| Privacy | `/privacy` |

---

## 📦 Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start

# Deploy to Vercel
npx vercel
```

---

## ✏️ Customization

### Update Agency Info
Edit `src/lib/data.ts` to update:
- Services list, descriptions, pricing
- Team members
- Testimonials
- Blog posts
- Project portfolio

### Update Contact Info
Search for `nexusdigital.in`, `hello@nexusdigital.in`, `+91 98765 43210` across:
- `src/components/layout/Footer.tsx`
- `src/app/contact/page.tsx`
- `src/app/layout.tsx`

### Add Real Images
Replace gradient placeholder thumbnails with `<Image>` components from `next/image`.

---

## 📄 License
MIT — free to use for commercial projects.

Built with ❤️ by NEXUS Digital Agency, Pimpri-Chinchwad, Pune.
