# MUSE (Scout Agent) — Data Strategy

## Role

Muse is the street-culture intelligence engine of AtelierOS. It continuously ingests raw cultural signals from subculture-heavy platforms and feeds structured pattern data into the Manifestation pipeline.

**Core question:** *What are the streets creating, remixing, and obsessing over right now?*

---

## 1. Data Source Architecture

### Tier 1 — High-velocity trend surface (poll every 15-60 min)

| Source | Content | Signal Type | Capture Method |
|--------|---------|-------------|----------------|
| **TikTok** | Trending sounds, hashtags, video descriptions, stitch chains | Auditory + visual motifs, memetic phrases | Rapid API (trending endpoint), scrape trending page |
| **Instagram** | Explore page, Reel captions, hashtag clusters, carousel themes | Visual aesthetics, color palettes, fashion cues | GraphQL endpoint, hashtag tracking |
| **Pinterest** | Trending boards, "saves" velocity, seasonal moodboards | Texture/color/material signals | Pinterest API trends |
| **YouTube Shorts** | Short-form fashion/style content | Micro-trend indicators, remix culture | YouTube Data API + scraping |

### Tier 2 — Subculture depth (poll every 4-12 hrs)

| Source | Content | Signal Type | Capture Method |
|--------|---------|-------------|----------------|
| **Reddit** — r/streetwear, r/techwearclothing, r/cyberfashion, r/avantgardefashion, r/fashionreps, r/malefashion, r/womensstreetwear | Discussion threads, fit pics, brand sentiment, ID requests | Material trends, brand loyalty shifts, specific garment patterns | Pushshift + Reddit API, subreddit monitoring |
| **Discord** — fashion discords, designer communities, pattern-sharing servers | Real-time chat, WIP sharing, material sourcing talk | Emerging creator techniques, supply chain chat | Discord bot via gateway API |
| **Depop / Grailed** — peer-to-peer fashion resale | Listing descriptions, sold data, price velocity | Vintage revival signals, resale heat, fabric/material preferences | Scraping + API (where available) |
| **Are.na** — moodboard/cultural channels | Collected image blocks, channel metadata | Cross-domain aesthetic clustering, artist references | Are.na API |
| **Polywork / Dribbble / Behance** — creative portfolios | Project descriptions, tools used, moodboard links | Designer technique signals, software/tool preferences | API feeds |

### Tier 3 — Deep pattern intelligence (poll daily-weekly)

| Source | Content | Signal Type | Capture Method |
|--------|---------|-------------|----------------|
| **Vogue Runway / SSENSE / Hypebeast** | Runway archives, trend reports, editorial | Macro trend arcs, seasonal direction | RSS feeds + web scraping |
| **WGSN / Edited** — trend forecasting (paid) | Curated materials, color forecasts | Industry-grade trend data | API (if licensed) or manual ingest |
| **Etsy / Amazon Fashion** — marketplace data | Listing volumes, keyword trends | Material/diy/maker signals | Scraping trending searches |
| **Google Trends** — fashion-specific | Search volume for terms, rising queries | Comparative trend velocity | Google Trends unofficial API |
| **Academic / Industry PDFs** — textile reports, CMF (color-material-finish) reports | Seasonal forecasts published by studios | Authority-weighted trend calibration | PDF ingest pipeline + NLP |

---

## 2. Ingestion Pipeline

```
                    ┌──────────────────────────┐
  Tier 1 ──────────▶│   Muse Poll Scheduler    │◀────────── Tier 2
  (15-60 min)       │   (configurable freq)    │   (4-12 hrs)
                    └────────────┬─────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │   Raw Signal Buffer      │
                    │   (in-memory + Redis)    │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │  Signal Normalizer       │
                    │  - deduplicate           │
                    │  - normalize platform    │
                    │  - extract tags/colors   │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │  Pattern Weave Engine    │
                    │  - cross-platform merge  │
                    │  - velocity calc         │
                    │  - sentiment scoring     │
                    │  - cluster detection     │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │  Concept Forge           │
                    │  - LLM synthesis         │
                    │  - trend briefing gen    │
                    │  - moodboard assembly    │
                    │  - material proposals    │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │  Manifestation Queue     │
                    │  - surface to dashboard  │
                    │  - push to atelier       │
                    │  - archive for retrain   │
                    └──────────────────────────┘
```

---

## 3. Signal Taxonomy

Every raw signal is classified with this schema:

```typescript
interface MuseSignal {
  id: string;
  platform: "tiktok" | "instagram" | "pinterest" | "reddit" | "discord" | "depop" | "arena" | "rss" | "marketplace";
  type: "visual_motif" | "material_trend" | "color_palette" | "silhouette" | "phrase" | "maker_technique" | "revival" | "brand_signal";
  raw: string;                // original content
  normalized: {               // after cleaning
    title: string;
    tags: string[];
    color_hexes: string[];
    materials: string[];
    key_phrases: string[];
  };
  velocity: number;           // engagement growth rate %
  sentiment: number;          // 0-100 positive score
  cluster_id: string | null;  // linked pattern cluster
  first_seen: number;         // unix ms
  last_seen: number;
  times_seen: number;
  authority_weight: number;   // tier-based (3 = tier 1, 1 = tier 3)
}
```

---

## 4. Scoring & Weighting

```
Final Heat Score = Σ(signal.velocity × 0.35 +
                    signal.sentiment × 0.20 +
                    signal.times_seen × 0.15 +
                    cross_platform_count × 0.20 +
                    authority_weight × 0.10)

Cross-platform boost: +15% for each additional platform seeing the same pattern
```

- **Hot threshold** (>75): Surface to dashboard, push notification to atelier
- **Warm threshold** (40-75): Add to daily briefing, include in pattern weave
- **Cool threshold** (<40): Archive for trend arc tracking

---

## 5. Anti-Patterns & Safeguards

| Risk | Mitigation |
|------|-----------|
| **Echo chamber** (same signal repeated) | Dedup via semantic similarity + cooldown per source |
| **Bot/troll pollution** | User account age filter (< 7 days discard), engagement velocity cap |
| **Transient micro-trends** | Require ≥2 platforms or ≥3 consecutive polls before "hot" |
| **Brand bias** | Authority weight decays after 48h if no new cross-platform validation |
| **Data source churn** | Health-check every source on each poll; mark degraded sources |
| **API rate limits** | Tiered polling with exponential backoff + quota budgeting |
| **TikTok API instability** | Secondary scrape-based fallback pipeline |

---

## 6. Implementation Roadmap

| Phase | Focus | Timeline |
|-------|-------|----------|
| **P0** | Tier 1 ingestion (TikTok, IG, Pinterest) + dashboard surfacing | Sprint 1-2 |
| **P1** | Tier 2 depth (Reddit, Discord, Depop) + Pattern Weave engine | Sprint 3-4 |
| **P2** | Tier 3 intelligence + Concept Forge synthesis (LLM-powered) | Sprint 5-6 |
| **P3** | Cross-source pattern clustering, heat scoring, trend arc prediction | Sprint 7-8 |
| **P4** | Muse training loop: retrain scoring weights from manifested outcome data | Ongoing |

---

## 7. Storage Schema (Supabase)

```sql
-- Raw signal buffer
CREATE TABLE muse_raw_signals (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform    TEXT NOT NULL,
  raw_payload JSONB NOT NULL,
  ingested_at TIMESTAMPTZ DEFAULT now()
);

-- Normalized signals
CREATE TABLE muse_signals (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform      TEXT NOT NULL,
  type          TEXT NOT NULL,
  title         TEXT,
  tags          TEXT[],
  color_hexes   TEXT[],
  materials     TEXT[],
  key_phrases   TEXT[],
  velocity      REAL DEFAULT 0,
  sentiment     REAL DEFAULT 50,
  cluster_id    UUID REFERENCES muse_clusters(id),
  authority_weight REAL DEFAULT 1.0,
  first_seen    TIMESTAMPTZ,
  last_seen     TIMESTAMPTZ DEFAULT now(),
  times_seen    INT DEFAULT 1,
  heat_score    REAL DEFAULT 0
);

-- Pattern clusters
CREATE TABLE muse_clusters (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label         TEXT,
  description   TEXT,
  member_count  INT DEFAULT 1,
  avg_heat      REAL DEFAULT 0,
  status        TEXT DEFAULT 'forming',  -- forming | active | cooling | archived
  created_at    TIMESTAMPTZ DEFAULT now(),
  last_active   TIMESTAMPTZ DEFAULT now()
);

-- Trend briefings (generated by Concept Forge)
CREATE TABLE muse_briefings (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  summary       TEXT,
  source_clusters UUID[],
  materials     TEXT[],
  color_palette TEXT[],
  key_insights  TEXT[],
  confidence    REAL DEFAULT 0.5,
  generated_at  TIMESTAMPTZ DEFAULT now()
);
```

---

*Muse evolves. Every manifested collection feeds back into the scoring model. The streets teach the atelier.*
