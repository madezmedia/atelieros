# AtelierOS — Architecture Overview

**Version:** 0.1.0 (Luminous Depth)
**Date:** April 2026
**Theme:** Magenta #E84AE8 · Chrome #B0B8C4 · Gold #D4AF37

---

## 1. System Philosophy

AtelierOS is not a project management tool. It is a **creative manifestation operating system** — a closed-loop pipeline that transforms raw cultural signal into finished creative output.

```
  STREET CULTURE ──▶  MUSE (ingest) ──▶  PATTERN WEAVE ──▶  CONCEPT FORGE ──▶  MANIFEST
       │                    │                    │                   │                │
       │              raw signals           pattern clusters    trend briefings   finished work
       │                    │                    │                   │                │
       └────────────────────┴────────────────────┴───────────────────┴────────────────┘
                                    Feedback loop: what manifested feeds back
                                    into Muse scoring weights
```

---

## 2. Core Agent Roles

| Agent | Role | Model Tier | Runtime |
|-------|------|-----------|---------|
| **Muse** | Street-culture scout — ingests trends, signals, and patterns from subculture sources | T0b (Gemini Flash) for ingestion; T3 (Kimi K2.5) for weekly synthesis | Poll-based (15min–24hr) |
| **Pattern Weaver** | Cross-source pattern detection, cluster formation, heat scoring | T2 (DeepSeek Reasoner) | Event-triggered on signal batch |
| **Concept Forge** | LLM-powered synthesis — generates trend briefings, moodboard descriptions, material proposals | T1 (GLM 4.6) | Daily / on-demand |
| **Manifestator** | Tracks active projects through "forge → finalize" phases; prompts daily intention | T1 (GLM 4.6) | Continuous |
| **Archivist** | Archives signals, clusters, and briefings; trains feedback model from manifested outcomes | T0 (GLM 4.5) | Weekly batch |

---

## 3. System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         MANIFESTATION DASHBOARD                             │
│            (Next.js + Tailwind · Luminous Depth Theme)                      │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│  │ Quick   │ │ Creative │ │ Signal   │ │ Atelier  │ │ System   │          │
│  │ Stats   │ │ Pipeline │ │ Feed     │ │ Projects │ │ Status   │          │
│  └─────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘          │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  │ REST + SSE
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         API LAYER (Next.js API routes)                      │
│                                                                             │
│  POST /api/muse/ingest    GET /api/signals     PATCH /api/projects/:id      │
│  GET /api/briefings       POST /api/manifest   GET /api/clusters           │
│                                                                             │
│  Authentication: Clerk (JWT) · Rate limiting: Upstash · Caching: Redis     │
└────────────────────────────────┬────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                          │
│                                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │  Supabase     │  │  Redis       │  │  IndexedDB   │  │  Filesystem  │    │
│  │  (Postgres)   │  │  (cache)     │  │  (offline)   │  │  (PDFs)      │    │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘    │
└────────────────────────────────┬────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         AGENT LAYER (OpenClaw sub-agents)                   │
│                                                                             │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐                │
│  │  Muse     │  │  Pattern  │  │  Concept  │  │  Archivist│                │
│  │ (T0b/T3)  │  │  Weaver   │  │  Forge    │  │  (T0)     │                │
│  │           │  │  (T2)     │  │  (T1)     │  │           │                │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘                │
└────────────────────────────────┬────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         EXTERNAL DATA SOURCES                               │
│                                                                             │
│  TikTok IG Pinterest  Reddit Discord Depop  Are.na WGSN  PDFs  RSS  Etsy   │
│  (T1)    (T1) (T1)    (T2)  (T2)    (T2)  (T2)   (T3)  (T3) (T3) (T3)    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Data Flow

### Daily cycle

```
00:00  ── Muse Tier 1 poll (TikTok, IG, Pinterest trends)
         ── Raw signals to buffer
00:15  ── Pattern Weaver fires
         ── Dedup, normalize, cluster, score
         ── Hot signals surfaced to dashboard
01:00  ── Concept Forge daily briefing synthesis
         ── Trend report posted to dashboard feed
06:00  ── Muse Tier 2 depth poll (Reddit, Discord, Depop)
         ── Subculture deep signals merged
08:00  ── Manifestation Prompt generated
         ── Daily intention surfaced on dashboard
12:00  ── Midday resync (Tier 1 poll)
         ── Velocity recalculation
18:00  ── Evening roundup
         ── Signals → clusters → briefing candidate
23:00  ── Archivist batch
         ── Archive stale signals, retrain weights
```

### Event triggers

| Event | Trigger | Action |
|-------|---------|--------|
| Signal velocity > 75 | Muse poll completes | Push notification to dashboard + atelier channel |
| Cross-platform count > 3 | Pattern Weaver scan | Auto-create cluster, tag as "verified trend" |
| Concept brief generated | Daily cron | Surface to dashboard + push to atelier comms |
| Project phase changes | Manual or Forge completion | Update pipeline bars, recalc ETA |
| Feedback received | Manifestation complete | Update Archivist model, adjust Muse weights |

---

## 5. Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15 (App Router) + Tailwind CSS 4 |
| **State** | Zustand with persist middleware |
| **Database** | Supabase (PostgreSQL) |
| **Cache** | Redis (Upstash) + IndexedDB (browser) |
| **Auth** | Clerk (JWT) |
| **Agent Runtime** | OpenClaw sub-agent system |
| **LLM (Ingest)** | Gemini Flash (T0b) |
| **LLM (Reasoning)** | DeepSeek Reasoner (T2) |
| **LLM (Synthesis)** | GLM 4.6 (T1) |
| **LLM (Batch)** | GLM 4.5 (T0) |
| **File Storage** | Supabase Storage + local FS |
| **Deployment** | Vercel (frontend) + Mac mini (agents) |

---

## 6. Theme System (Luminous Depth)

### Color Tokens

```css
/* Primary palette */
--color-magenta:       #E84AE8   /* Core brand — creative energy */
--color-magenta-light: #F07AF0   /* Hover, highlights */
--color-magenta-dark:  #C03AC0   /* Pressed, depth */
--color-magenta-glow:  rgba(232, 74, 232, 0.4)

/* Neutral chrome — the structure */
--color-chrome:        #B0B8C4   /* Body text, borders */
--color-chrome-light:  #C8D0DC   /* Headings, emphasis */
--color-chrome-dark:   #8A94A6   /* Muted text */
--color-chrome-glow:   rgba(176, 184, 196, 0.3)

/* Gold accent — value, key insight */
--color-gold:          #D4AF37   /* Primary accent */
--color-gold-light:    #F0D060   /* Bright accent */
--color-gold-dark:     #B8922E   /* Deep accent */
--color-gold-glow:     rgba(212, 175, 55, 0.35)

/* Surface layers — void depth */
--color-void:          #0A0A0F   /* Deepest background */
--color-surface:       #12121A   /* Card surface */
--color-surface-raised:#1A1A28   /* Elevated surface */
--color-surface-hover: #22223A   /* Interactive hover */
```

### Design Principles

1. **Depth through layers** — never flat. Every surface has a subtle gradient, blur, or border that suggests space behind/before it.
2. **Chrome as structure** — the metallic silver tints everything that holds, borders, divides. It's the frame, not the art.
3. **Magenta pulses** — the brand energy. Not everywhere, but where action lives. Buttons, active states, live indicators.
4. **Gold reveals value** — used sparingly for what matters most: trend velocity, key KPIs, manifestation prompts.
5. **Glass-chrome surfaces** — `backdrop-filter: blur(16px)` on all cards creates the illusion of looking through smoked glass at light behind.

---

## 7. Project Structure

```
atelieros/
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme tokens + utilities
│   │   ├── layout.tsx           # Root layout (fonts, base HTML)
│   │   ├── page.tsx             # Manifestation Dashboard
│   │   ├── collections/         # Collection management
│   │   ├── muse/                # Signal feed page
│   │   ├── forge/               # Concept forge page
│   │   └── archive/             # Archive browser
│   ├── components/
│   │   ├── Dashboard/           # Dashboard-specific components
│   │   ├── Muse/                # Signal feed components
│   │   ├── Forge/               # Concept forge components
│   │   └── ui/                  # Generic UI primitives
│   ├── lib/
│   │   ├── stores/              # Zustand stores
│   │   ├── api/                 # API client helpers
│   │   └── theme/               # Theme constants
│   └── services/                # Agent communication layer
├── docs/
│   ├── ARCHITECTURE.md          # This file
│   ├── MUSE_DATA_STRATEGY.md    # Muse scout data strategy
│   └── THEME_GUIDE.md           # Luminous Depth design system
├── agents/
│   ├── muse/                    # Muse agent scripts
│   ├── weaver/                  # Pattern Weaver agent scripts
│   └── forge/                   # Concept Forge agent scripts
└── supabase/
    ├── migrations/              # Database migrations
    └── seed.sql                 # Seed data
```

---

## 8. Workflow: Street to Manifestation

```
1. MUSE detects trending #chromecorenails on TikTok (velocity +340%)
   │
2. PATTERN WEAVER cross-references with Pinterest "chrome
   manicure" + Depop "chrome nail art" listings
   │   → Confirmed pattern: "chromecore nail" crossed 3 platforms
   │   → Heat score: 82 (HOT)
   │
3. CONCEPT FORGE generates daily briefing:
   "Chrome nails are migrating from nail art into jewelry,
   accessories, and denim. Sources: TikTok, Depop, Pinterest.
   Suggested materials: chrome foils, liquid metal finishes,
   iridescent coatings."
   │
4. MANIFESTATION PROMPT surfaces on dashboard:
   "The streets are speaking in chrome reflections and neon denim."
   │
5. ATELIER creates project: CHROME//NAILS (Phase: Pattern)
   │   → Pipeline moves: Signal → Pattern
   │
6. PROJECT completes → Archivist logs outcome
   │   → Muse weights adjust: chrome-related tags get +1.5x
   │   → Next cycle: Muse prioritizes chrome/liquid-metal signals
```

---

## 9. Governance

- **Data retention:** Raw signals purged after 90 days. Aggregated clusters kept indefinitely.
- **Human-in-the-loop:** Every Concept Forge briefing requires atelier member acknowledgment before it transitions from "proposed" to "active".
- **Dashboard is truth:** All pipeline state is reflected in the Manifestation Dashboard. No side-channel tracking.
- **Fallback posture:** If any data source is degraded for >3 consecutive polls, Muse auto-switches to remaining sources and flags the degraded source.

---

*AtelierOS: Where street culture becomes creation. Luminous Depth — forever in beta, forever becoming.*
