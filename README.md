# TBP Global Family Office Discovery & Stewardship Intelligence Engine

**Capital Advisory & Family Office Circle Intelligence Platform**  
Internal use only · For discussion, onboarding and strategic coordination purposes only.

---

## STEP-BY-STEP BUILD GUIDE

This is the complete guide for building and deploying the TBP Capital Advisory MVP at `dashboard.tbpcapitaladvisory.com`.

---

## PHASE 1 — ENVIRONMENT SETUP (Day 1)

### Step 1: Install Prerequisites

You need the following installed on your machine:

```bash
# Check Node.js version (need 18.17+)
node --version

# Install Node.js 20 LTS if needed
# Download from: https://nodejs.org/en/download

# Check npm version
npm --version

# Check git
git --version
```

If you don't have Node.js 18+, download it from **https://nodejs.org**

---

### Step 2: Create the Next.js Project

```bash
# Create the project with Next.js App Router + TypeScript + Tailwind
npx create-next-app@14 tbp-capital-dashboard \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*"

# Move into the directory
cd tbp-capital-dashboard
```

---

### Step 3: Install All Dependencies

```bash
npm install \
  @supabase/supabase-js \
  @supabase/ssr \
  lucide-react \
  recharts \
  framer-motion \
  class-variance-authority \
  clsx \
  tailwind-merge \
  tailwindcss-animate \
  uuid \
  @radix-ui/react-avatar \
  @radix-ui/react-dialog \
  @radix-ui/react-dropdown-menu \
  @radix-ui/react-label \
  @radix-ui/react-progress \
  @radix-ui/react-select \
  @radix-ui/react-separator \
  @radix-ui/react-slot \
  @radix-ui/react-tabs \
  @radix-ui/react-toast \
  @radix-ui/react-tooltip

npm install --save-dev @types/uuid
```

---

### Step 4: Install shadcn/ui

```bash
npx shadcn-ui@latest init

# When prompted:
# Style: Default
# Base colour: Slate  
# CSS variables: Yes

# Then add the components you need:
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add select
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add tooltip
```

---

### Step 5: Set Up the Folder Structure

Create all required directories:

```bash
# App routes
mkdir -p app/dashboard
mkdir -p app/discovery
mkdir -p app/prospects
mkdir -p app/shortlist
mkdir -p app/regional-mapping
mkdir -p app/corridor-matching
mkdir -p app/briefing-packs
mkdir -p app/pipeline
mkdir -p app/documents
mkdir -p app/governance
mkdir -p app/agents
mkdir -p app/tasks
mkdir -p app/settings

# Components
mkdir -p components/layout
mkdir -p components/cards
mkdir -p components/charts
mkdir -p components/tables
mkdir -p components/forms
mkdir -p components/governance

# Library / core logic
mkdir -p lib/mock-data
mkdir -p lib/ai
mkdir -p lib/supabase

# Types and Supabase
mkdir -p types
mkdir -p supabase
```

---

## PHASE 2 — COPY IN THE CORE FILES (Day 1–2)

Copy these files from the TBP build package into your project. All files are provided in the `/tbp-build-package` folder.

### File Copy Checklist

```
✅  tailwind.config.js          → replace the default
✅  app/globals.css             → replace the default
✅  app/layout.tsx              → replace the default
✅  types/index.ts              → create new
✅  supabase/schema.sql         → create new
✅  lib/mock-data/prospects.ts  → create new (30 mock prospects)
✅  lib/ai/scoring.ts           → create new (suitability scoring engine)
✅  lib/ai/governance.ts        → create new (language checker)
✅  lib/ai/corridor-matching.ts → create new (corridor matching engine)
✅  lib/ai/briefing-pack.ts     → create new (briefing pack generator)
✅  components/layout/Sidebar.tsx        → create new
✅  components/layout/DashboardLayout.tsx → create new
✅  app/dashboard/page.tsx      → create new (Executive Overview)
```

---

### Step 6: Configure Environment Variables

Create a `.env.local` file in your project root:

```bash
touch .env.local
```

Add the following:

```env
# ——— Supabase ———
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY

# ——— Optional: AI Search APIs (connect later) ———
# TAVILY_API_KEY=your_key_here
# BRAVE_SEARCH_API_KEY=your_key_here
# SERPAPI_KEY=your_key_here
# OPENAI_API_KEY=your_key_here

# ——— App URL ———
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Also create `.env.example` (commit this, NOT `.env.local`):

```bash
cp .env.local .env.example
# Then blank out all secret values in .env.example
```

---

## PHASE 3 — SUPABASE SETUP (Day 2)

### Step 7: Create Supabase Project

1. Go to **https://supabase.com/dashboard**
2. Click **New Project**
3. Name it: `tbp-capital-dashboard`
4. Choose a **strong database password** (save it)
5. Region: **Europe West** (or nearest to your team)
6. Click **Create new project**
7. Wait for the project to spin up (~2 minutes)

---

### Step 8: Run the Schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New query**
3. Open `supabase/schema.sql` from this package
4. Paste the entire contents
5. Click **Run** (Ctrl+Enter)
6. You should see: "Success. No rows returned."

Verify tables were created:
- Go to **Table Editor** in the sidebar
- You should see: `prospects`, `briefing_packs`, `data_room_documents`, `tasks`, `governance_checks`, `user_profiles`

---

### Step 9: Run the Seed Data

1. Open `supabase/seed.sql` from this package (see below for how to generate it)
2. Paste in **SQL Editor**
3. Click **Run**

Or alternatively, add the seed data programmatically via a script:

```bash
# Create seed script
touch scripts/seed.ts
```

```typescript
// scripts/seed.ts
import { createClient } from '@supabase/supabase-js';
import { MOCK_PROSPECTS } from '../lib/mock-data/prospects';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // Use service role for seeding
);

async function seed() {
  console.log('Seeding prospects...');
  const { error } = await supabase.from('prospects').upsert(MOCK_PROSPECTS);
  if (error) console.error(error);
  else console.log(`✅ Seeded ${MOCK_PROSPECTS.length} prospects`);
}

seed();
```

```bash
npx ts-node --project tsconfig.json scripts/seed.ts
```

---

### Step 10: Configure Supabase Auth

1. In Supabase Dashboard → **Authentication** → **Providers**
2. Enable **Email** provider
3. Under **Email Templates**, customise the invite email with TBP branding
4. Go to **Authentication** → **URL Configuration**
5. Set Site URL: `https://dashboard.tbpcapitaladvisory.com`
6. Add redirect URL: `https://dashboard.tbpcapitaladvisory.com/auth/callback`

Create the Supabase client in your project:

```typescript
// lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

```typescript
// lib/supabase/server.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function createServerSupabaseClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value; },
        set(name: string, value: string, options: CookieOptions) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          cookieStore.set({ name, value: '', ...options });
        },
      },
    }
  );
}
```

---

## PHASE 4 — BUILD REMAINING PAGES (Days 3–7)

Build these pages in order. Each page follows the same pattern:

```typescript
// app/PAGE_NAME/page.tsx
'use client';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function PageName() {
  return (
    <DashboardLayout title="Page Title" subtitle="Page description">
      {/* Page content */}
    </DashboardLayout>
  );
}
```

### Priority Build Order

#### Day 3 — Prospect Pages

**`app/prospects/page.tsx`** — Prospect Longlist
- Import `MOCK_PROSPECTS` from `lib/mock-data/prospects`
- Show a sortable/filterable table with all 30 prospects
- Columns: Name, Type, Region, Country, Score, Classification, Pipeline Stage, Actions
- Add filter bar: by region, type, classification
- Click row → opens prospect detail sheet/modal

**`app/shortlist/page.tsx`** — Scored Shortlist
- Filter `MOCK_PROSPECTS` to top 10 by score
- Show expanded card for each with full scoring breakdown
- Use `scoreProspect()` from `lib/ai/scoring.ts`
- Show score bars for each of the 6 dimensions

#### Day 4 — Discovery + Corridor Pages

**`app/discovery/page.tsx`** — Global Prospect Discovery
- Search form with all fields from spec (region, country, city, category, sector, score, source, depth)
- On submit: calls `runProspectDiscovery()` from `lib/ai/briefing-pack.ts`
- Shows results as cards with quick-score button
- Note: "Mock mode — real search API connection pending"

**`app/corridor-matching/page.tsx`** — Corridor Matching
- For each corridor, show matched prospects
- Use `matchProspectToCorridor()` from `lib/ai/corridor-matching.ts`
- Display `getCorridorSummary()` as a bar chart at top
- Cards for each corridor with prospect list

#### Day 5 — Briefing Packs + Pipeline

**`app/briefing-packs/page.tsx`** — Briefing Pack Generator
- Prospect selector dropdown (all prospects)
- On select: calls `generateBriefingPack()` from `lib/ai/briefing-pack.ts`
- Renders the full briefing pack in sections
- Shows governance warning box in amber
- "Approve for use" button (TBP Leadership only)
- Download/print option

**`app/pipeline/page.tsx`** — Pipeline Tracker
- Kanban board style layout
- 15 pipeline stages as columns (scroll horizontally)
- Prospect cards in each column
- Drag-and-drop simulation (click to move stage)
- Shows stage counts at top

#### Day 6 — Governance + Agents + Documents

**`app/governance/page.tsx`** — Governance Language Checker
- Large textarea for pasting draft text
- "Check Language" button
- On submit: calls `checkGovernanceLanguage()` from `lib/ai/governance.ts`
- Results: Risk score dial, flagged phrases list with alternatives
- Green/Amber/Red approval status
- Required disclaimer shown at bottom
- Show list of approved phrases on the right

**`app/agents/page.tsx`** — AI Agents
- 12 agent cards in a grid
- Each card: name, purpose, input, output, status badge, last run, approval required
- Status: "Mock" (yellow), "Active" (green), "Needs API" (grey)

**`app/documents/page.tsx`** — Data Room / Documents
- Table of all documents with status, version, approval indicators
- Document categories as tabs
- Upload placeholder (file picker, no real upload in MVP)

#### Day 7 — Tasks + Settings + Finishing

**`app/tasks/page.tsx`** — Task Board
- Three columns: To Do, In Progress, Done
- Cards for each task with priority badge, assigned person, due date
- Pre-populate with mock tasks for Irene, Tharushi, Global Strategist

**`app/regional-mapping/page.tsx`** — Regional Mapping
- World map placeholder (use a simple SVG or placeholder image)
- Region selector → shows prospects for that region
- Count cards for each priority region

**`app/settings/page.tsx`** — Settings
- User profile section
- API key status (Tavily, Brave, OpenAI) — all showing "Not connected"
- Governance language preferences
- Role management table (mock)

---

## PHASE 5 — REUSABLE COMPONENTS (Build alongside pages)

### Components to build

```
components/
├── cards/
│   ├── KPICard.tsx           ← already in dashboard/page.tsx, extract it
│   ├── ProspectCard.tsx      ← prospect summary card for search results
│   └── AgentCard.tsx         ← AI agent status card
├── charts/
│   ├── ScoreRadarChart.tsx   ← 6-dimension radar for scoring breakdown
│   └── CorridorMatchChart.tsx ← bar chart for corridor fit scores
├── tables/
│   ├── ProspectTable.tsx     ← reusable sortable table
│   └── DocumentTable.tsx     ← document tracker table
├── forms/
│   └── DiscoveryForm.tsx     ← search form component
└── governance/
    └── GovernanceResult.tsx  ← results display for checker
```

### Classification Badge Component

```typescript
// components/cards/ClassificationBadge.tsx
import type { ProspectClassification } from '@/types';

const STYLES: Record<ProspectClassification, string> = {
  'Priority Founding Steward Prospect': 'badge-priority',
  'Strong Potential Prospect': 'badge-strong',
  'Monitor / Secondary Prospect': 'badge-monitor',
  'Not Currently Suitable': 'badge-unsuitable',
};

export function ClassificationBadge({ classification }: { classification: ProspectClassification }) {
  return (
    <span className={STYLES[classification]}>
      {classification === 'Priority Founding Steward Prospect' ? '★ Priority Steward' :
       classification === 'Strong Potential Prospect' ? 'Strong Potential' :
       classification === 'Monitor / Secondary Prospect' ? 'Monitor' : 'Not Suitable'}
    </span>
  );
}
```

### Score Bar Component

```typescript
// components/cards/ScoreBar.tsx
export function ScoreBar({ score, max = 100 }: { score: number; max?: number }) {
  const pct = (score / max) * 100;
  const color = pct >= 80 ? '#C9A44C' : pct >= 65 ? '#3B82F6' : pct >= 50 ? '#6B7280' : '#EF4444';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 score-bar-track">
        <div className="score-bar-fill" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-xs font-bold" style={{ color }}>{score}</span>
    </div>
  );
}
```

---

## PHASE 6 — DEPLOYMENT (Day 8)

### Step 11: Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (from project root)
vercel

# Follow the prompts:
# Set up and deploy? Yes
# Which scope? Your account
# Link to existing project? No
# Project name: tbp-capital-dashboard
# Directory: ./
```

### Step 12: Add Environment Variables to Vercel

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Or via Vercel Dashboard:
1. Go to your project on **vercel.com**
2. Settings → Environment Variables
3. Add all variables from `.env.local`

### Step 13: Connect Custom Domain

1. In Vercel Dashboard → Your Project → Settings → Domains
2. Add domain: `dashboard.tbpcapitaladvisory.com`
3. Copy the CNAME/A record provided
4. In your DNS provider (where tbpcapitaladvisory.com is managed):
   - Add CNAME record: `dashboard` → `cname.vercel-dns.com`
   - Or A record: `dashboard` → Vercel IP
5. Wait for SSL certificate (~5–10 minutes)
6. Verify at: `https://dashboard.tbpcapitaladvisory.com`

### Step 14: Create First Admin User

1. Go to Supabase Dashboard → Authentication → Users
2. Click **Invite user**
3. Enter your email address
4. Check email and set password
5. In SQL Editor, update your role:
   ```sql
   INSERT INTO user_profiles (id, full_name, role, email)
   VALUES (
     (SELECT id FROM auth.users WHERE email = 'your@email.com'),
     'Your Name',
     'TBP Leadership',
     'your@email.com'
   );
   ```

---

## PHASE 7 — FUTURE INTEGRATIONS (Weeks 2–4)

### Connecting Real Search APIs

Replace the mock `runProspectDiscovery()` in `lib/ai/briefing-pack.ts`:

**Option A: Tavily AI Search**
```bash
npm install @tavily/core
```
```typescript
import { tavily } from '@tavily/core';
const client = tavily({ apiKey: process.env.TAVILY_API_KEY });
const results = await client.search(`${region} family office infrastructure investment`, {
  searchDepth: 'advanced', maxResults: 10
});
```

**Option B: Brave Search API**
```typescript
const response = await fetch('https://api.search.brave.com/res/v1/web/search', {
  headers: { 'X-Subscription-Token': process.env.BRAVE_SEARCH_API_KEY! },
  // ...
});
```

### Connecting AI for Real Briefing Packs

Replace mock generation in `lib/ai/briefing-pack.ts` with Claude or OpenAI:

```typescript
// lib/ai/briefing-pack-ai.ts
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'x-api-key': process.env.ANTHROPIC_API_KEY!,
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json',
  },
  body: JSON.stringify({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    messages: [{
      role: 'user',
      content: `Generate a TBP internal briefing pack for this prospect: ${JSON.stringify(prospect)}. 
      Use governance-safe language. Internal use only.`
    }]
  })
});
```

### Connecting Real Database (Remove Mock Data)

Once Supabase is set up with real data:
```typescript
// Replace MOCK_PROSPECTS imports with:
import { createClient } from '@/lib/supabase/client';

const supabase = createClient();
const { data: prospects } = await supabase
  .from('prospects')
  .select('*')
  .order('suitability_score', { ascending: false });
```

---

## QUICK REFERENCE

### Key Commands

```bash
npm run dev         # Start local development server (http://localhost:3000)
npm run build       # Build for production
npm run start       # Run production build locally
npm run lint        # Check for lint errors
npm run type-check  # Check TypeScript types
vercel              # Deploy to Vercel
vercel --prod       # Deploy to production
```

### Key Files Reference

| File | Purpose |
|------|---------|
| `types/index.ts` | All TypeScript types |
| `supabase/schema.sql` | Database schema + RLS |
| `lib/mock-data/prospects.ts` | 30 mock prospects + KPI helper |
| `lib/ai/scoring.ts` | 100-point suitability scoring engine |
| `lib/ai/governance.ts` | Governance language checker |
| `lib/ai/corridor-matching.ts` | Corridor matching engine |
| `lib/ai/briefing-pack.ts` | Briefing pack generator + discovery |
| `components/layout/Sidebar.tsx` | Navigation sidebar |
| `components/layout/DashboardLayout.tsx` | Page wrapper |
| `app/dashboard/page.tsx` | Executive Overview (main page) |
| `tailwind.config.js` | TBP brand colours + design tokens |
| `app/globals.css` | Global styles + TBP component classes |

### Colour Palette

| Token | Hex | Use |
|-------|-----|-----|
| Navy 900 | `#080C18` | Page background |
| Navy 800 | `#0D1628` | Cards, surfaces |
| Navy 700 | `#111D36` | Elevated surfaces, hover |
| Navy 500 | `#1E2D4A` | Borders, dividers |
| Gold 500 | `#C9A44C` | Primary accent |
| Gold 300 | `#E2C060` | Accent light |
| Text Primary | `#F8F9FB` | Main text |
| Text Secondary | `#8492AB` | Labels, subtitles |
| Text Muted | `#4A5A7A` | Placeholder, disabled |

---

## GOVERNANCE REMINDERS

All team members working on this platform must observe the following:

1. **Never** use flagged language (guaranteed return, access fee, guaranteed allocation, etc.)
2. **Always** include the required disclaimer on any external-facing material
3. **All outreach drafts** require TBP Leadership approval before dispatch
4. **All prospect data** must be sourced from public, ethically sourced information only
5. This system is an **internal intelligence tool** — not an investor solicitation tool
6. Only **TBP Leadership** and **Capital Advisory Lead** can approve prospects for outreach

**Required Disclaimer:**  
*"Participation does not guarantee future project allocation, returns, liquidity, exclusivity or control rights. Future opportunities remain subject to eligibility, due diligence, governance approval, project-level documentation and applicable legal and regulatory requirements."*

---

## SUPPORT & ESCALATION

- Technical issues: Raise in TBP Task Board → IT Infrastructure workstream
- Governance language questions: Use the Governance Language Checker tool
- New prospect additions: Global Strategist team via Task Board
- Approval for external use: TBP Leadership only

---

*TBP Capital Advisory & Coordination Office — Internal Intelligence Platform*  
*For discussion, onboarding and strategic coordination purposes only.*  
*The Borderless Project | 2026*
