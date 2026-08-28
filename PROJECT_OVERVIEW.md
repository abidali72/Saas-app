# Project Overview: SocialSync SaaS

## 1. Summary

**SocialSync** is a Next.js 16 social media management SaaS application that enables users to create, schedule, and publish content across 22+ social media platforms. The platform provides unified OAuth integration, an agent orchestrator for browser-based publishing, AI-powered content optimization, growth analytics, and a comprehensive developer portal. The application is deployed on Firebase (Hosting + Cloud Functions) with a Prisma/SQLite data layer.

---

## 2. Technology Stack

### Core Framework
| Layer | Technology | Version |
|---|---|---|
| Frontend Framework | Next.js (App Router) | 16.2.9 |
| Runtime | React | 19.2.4 |
| UI | Tailwind CSS v4 + Radix UI primitives | — |
| State Management | Zustand | 5.0.14 |
| Form Handling | React Hook Form + Zod | 7.79.0 / 4.4.3 |
| Styling Utils | clsx + tailwind-merge + class-variance-authority | — |
| Animations | Framer Motion | 12.40.0 |
| Icons | Lucide React | 1.18.0 |
| Drag & Drop | @dnd-kit | 6.3.1 / 10.0.0 / 3.2.2 |
| Charts | Recharts | 3.8.1 |
| Toast | Sonner | 2.0.7 |
| File Upload | react-dropzone | 15.0.0 |
| Date Utilities | date-fns | 4.4.0 |
| Encryption | bcryptjs | 3.0.3 |

### Backend & Data
| Layer | Technology | Version |
|---|---|---|
| Database ORM | Prisma | 5.22.0 |
| Database Engine | SQLite (dev) | — |
| Authentication | Firebase Auth + custom session tokens | firebase 12.15.0 / firebase-admin 13.10.0 |
| Server Actions | Firebase Cloud Functions | firebase-functions 7.2.5 |
| Storage | Firebase Storage (via Firebase SDK) | — |
| Headless Browser (browser agent) | Playwright (runtime dependency) | — |

### Developer Experience
| Tool | Purpose |
|---|---|
| ESLint | Linting (eslint-config-next) | 9.x |
| TypeScript | Type checking | 5.x |
| @reticlehq/next | Reticle integration for Next.js | 2.2.1 |
| @reticlehq/react | Reticle React components | 2.2.1 |

---

## 3. Project Structure

```
saas/
├── firebase.json                    # Firebase hosting + functions config
├── .firebaserc                      # Firebase project alias (all-in-one-c9a96)
├── functions/
│   ├── index.js                     # Firebase Cloud Function wrapping Next.js
│   └── package.json                 # Cloud Functions dependencies
├── prisma/
│   ├── schema.prisma                # Prisma data model (SQLite datasource)
│   └── dev.db                       # SQLite database file
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── (auth)/                  # Authentication route group
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   └── verify-email/
│   │   ├── (dashboard)/             # Main dashboard route group
│   │   │   ├── accounts/
│   │   │   ├── admin/
│   │   │   ├── agent/
│   │   │   ├── analytics/
│   │   │   ├── calendar/
│   │   │   ├── create/
│   │   │   ├── dashboard/
│   │   │   ├── inbox/
│   │   │   └── settings/
│   │   ├── api/                     # API route handlers
│   │   ├── developer/               # Developer portal (protected route group)
│   │   ├── about-us/
│   │   ├── blog/
│   │   ├── contact-us/
│   │   ├── faq/
│   │   ├── features/
│   │   ├── graphify/
│   │   ├── pricing/
│   │   ├── privacy-policy/
│   │   ├── terms-of-service/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/                    # Reusable UI components
│   │   ├── agent/                   # Agent job monitoring components
│   │   ├── analytics/               # Analytics visualization components
│   │   ├── calendar/                # Calendar UI components
│   │   ├── create/                  # Content creation UI components
│   │   ├── dashboard/               # Dashboard widgets
│   │   ├── developer/               # Developer portal components
│   │   ├── layout/                  # Sidebar, TopBar, SessionProvider
│   │   ├── ui/                      # Shadcn-style UI primitives
│   │   ├── PublicHeader.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── ToasterProvider.tsx
│   ├── hooks/                       # Custom React hooks
│   ├── lib/                         # Shared utilities and client singletons
│   ├── services/                    # Business logic and external integrations
│   ├── store/                       # Zustand state stores
│   ├── types/                       # TypeScript interfaces
│   └── workers/                     # Background job workers
├── .env                             # Environment variables
├── .gitignore
├── next.config.ts                   # Next.js config with Reticle
├── package.json
├── tsconfig.json
└── README.md
```

---

## 4. Data Model (Prisma Schema)

### Entity Overview
The Prisma schema (`prisma/schema.prisma`) defines 12 models using CUID primary keys.

| Model | Relationships | Description |
|---|---|---|
| **User** | accounts, sessions, socialAccounts, platformCredentials, posts, notifications, subscriptions, apiKeys | Core user entity with role-based access (user/admin) and plan-based tiers (free/pro/enterprise) |
| **Account** | User | OAuth provider account linkage (NextAuth-style) |
| **Session** | User | Session-token-based auth (7-day expiry) |
| **SocialAccount** | User | Connected social platform accounts with encrypted OAuth tokens |
| **PlatformCredential** | User | Encrypted credentials for browser-agent-based platforms (cookies/credentials mode) |
| **Post** | User, postPlatforms, mediaFiles | User-created content with status lifecycle |
| **PostPlatform** | Post, analytics, comments | Per-platform publishing state and metadata |
| **MediaFile** | Post | Uploaded media assets |
| **Analytics** | PostPlatform | Time-series engagement metrics |
| **Notification** | User | In-app notifications |
| **Subscription** | User | Billing/subscription records |
| **ApiKey** | User | API key for developer access |

### Post Status Lifecycle
```
draft → pending → scheduled → publishing → published
                                    └→ failed
```

---

## 5. API Endpoints

The application exposes REST API routes under `src/app/api/`:

### Authentication
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | User registration with email/password |
| GET | `/api/auth/session` | Session validation; returns current user |

### Content Management
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/posts` | List all posts for the authenticated user |
| POST | `/api/posts` | Create a new post |
| GET | `/api/posts/[id]` | Get a specific post by ID |
| PATCH | `/api/posts/[id]` | Update a post |
| POST | `/api/posts/[id]/publish` | Publish a post immediately |
| POST | `/api/posts/[id]/schedule` | Schedule a post for future publishing |

### Social Accounts
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/accounts` | List connected social accounts |
| POST | `/api/accounts` | Connect a new social account |

### OAuth Flow
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/oauth/[platform]` | Initiate OAuth flow for a platform |
| GET | `/api/oauth/[platform]/callback` | OAuth callback handler |

### AI Content Tools
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/ai/caption` | Generate AI-powered captions |
| POST | `/api/ai/hashtags` | Generate relevant hashtags |
| POST | `/api/ai/optimize` | Optimize content for a specific platform |

### Analytics
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/analytics` | Aggregate analytics dashboard data |
| GET | `/api/analytics/posts/[id]` | Per-post analytics (historical) |

### Agent Orchestration
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/agent/dispatch` | Dispatch a browser agent job |
| GET | `/api/agent/jobs` | List agent jobs |
| GET | `/api/agent/logs` | Retrieve agent action logs |

### Content Ingestion / RSS
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/feeds` | List configured RSS feeds |
| POST | `/api/feeds` | Add a new RSS feed |
| GET | `/api/feeds/fetch` | Fetch and process feed entries |

### Growth Engine
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/growth` | Growth recommendations report |
| GET | `/api/growth/analyze` | Content performance analysis |
| GET | `/api/growth/ideas` | Generate content ideas from topics |

### Developer Portal
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/developer/users` | Admin: list all users |
| GET | `/api/developer/api-keys` | Manage API keys |
| GET | `/api/developer/platforms` | List available platforms |
| GET | `/api/developer/posts` | View all posts (admin) |
| GET | `/api/developer/subscriptions` | Manage subscriptions |
| GET | `/api/developer/system` | System health and metrics |

### Notifications
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/notifications` | Fetch user notifications |

### File Upload
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/upload` | Upload media files |

### Credential Vault
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/vault/credentials` | Retrieve encrypted platform credentials |

---

## 6. Architecture & Services

### 6.1 Service Layer (`src/services/`)

| Service | File | Description |
|---|---|---|
| **PlatformPublisher** | `platform-publisher.ts` | Orchestrates publishing across all platforms. Routes native OAuth platforms (Facebook, Instagram, Twitter, LinkedIn, TikTok, YouTube) to API-based services, and browser-agent-only platforms (Pinterest, Reddit, Tumblr, Medium, Telegram, WhatsApp, Discord, Blogger) to the BrowserAgent. |
| **AgentOrchestrator** | `agent-orchestrator.ts` | In-memory job queue for browser agent publishing. Manages per-platform rate limiting, job scheduling, retry logic (max 3 retries), and real-time status tracking. Uses a Map-based job store with platform-specific rate limit configs. |
| **BrowserAgent** | `browser-agent.ts` | Headless browser automation powered by Playwright. Handles login detection, cookie injection, media upload, content entry, and publishing for platforms without dedicated APIs. Includes platform-specific action definitions for 8 platforms. |
| **AI Service** | `ai.ts` | Stub AI service providing caption generation, hashtag suggestions, and content optimization. Uses simulated latency for realistic UX. |
| **GrowthEngine** | `growth-engine.ts` | Generates growth reports including optimal posting times per platform/day, trending topic analysis, competitor insights, and actionable recommendations. |
| **AnalyticsService** | `analytics.ts` | Stub service returning aggregated and per-post analytics data with engagement metrics. |
| **StorageService** | `storage.ts` | Local storage service stub for media file uploads. |
| **ContentIngester** | `content-ingester.ts` | RSS feed ingestion engine. Fetches and parses RSS/Atom feeds, optimizes content for each target platform, and extracts hashtags. Supports auto-posting from configured feeds. |
| **VaultService** | `vault.ts` | AES-256-GCM encryption/decryption for OAuth tokens and platform credentials. Uses a master secret from environment variables. |

### 6.2 Social Platform Services (`src/services/social/`)

| Service | Platform | Auth Method |
|---|---|---|
| `facebook.ts` | Facebook | OAuth (Graph API) |
| `instagram.ts` | Instagram | OAuth (Graph API) |
| `twitter.ts` | X (Twitter) | OAuth |
| `linkedin.ts` | LinkedIn | OAuth |
| `tiktok.ts` | TikTok | OAuth |
| `youtube.ts` | YouTube | OAuth |
| `socialPlatform.ts` | Interface | Defines `SocialPlatformService` contract |

**Browser Agent Platforms** (no dedicated API service):
- Pinterest, Reddit, Tumblr, Medium, Telegram, WhatsApp, Discord, Blogger

### 6.3 Worker Layer (`src/workers/agents/`)

| File | Purpose |
|---|---|
| `agent-coordinator.ts` | Dispatches platform agent jobs in parallel across multiple platforms |
| `platform-agents.ts` | Defines agent job payload/result types and auth mode determination logic |

### 6.4 State Stores (`src/store/`)

| Store | File | Purpose |
|---|---|---|
| Post Store | `post.ts` | Post creation state, platform selection, content draft management |
| Theme Store | `theme.ts` | Dark/light mode preference with localStorage persistence |
| Notifications Store | `notifications.ts` | In-app notification state management |

### 6.5 Shared Libraries (`src/lib/`)

| Module | File | Purpose |
|---|---|---|
| Prisma Client | `prisma.ts` | PrismaClient singleton with global instance caching |
| Auth | `auth.ts` | Session-based authentication (session token + cookie lookup) |
| Firebase Client | `firebase.ts` | Firebase app initialization with analytics and auth |
| Firebase Admin | `firebase-admin.ts` | Server-side Firebase Admin SDK |
| Constants | `constants.ts` | Platform definitions (22 platforms with colors/icons), character limits, post statuses |
| Utilities | `utils.ts` | Date formatting, class merging, ID generation, text truncation |
| Reticle | `reticle.ts` | Reticle integration utilities |

---

## 7. Supported Platforms (22)

| Platform | API-Based Service | Browser Agent Fallback |
|---|---|---|
| Facebook | Yes | — |
| Instagram | Yes | — |
| X (Twitter) | Yes | — |
| LinkedIn | Yes | — |
| TikTok | Yes | — |
| YouTube | Yes | — |
| Pinterest | — | Yes |
| Reddit | — | Yes |
| Tumblr | — | Yes |
| Medium | — | Yes |
| Telegram | — | Yes |
| WhatsApp | — | Yes |
| Discord | — | Yes |
| Blogger | — | Yes |
| Snapchat | — | Yes |
| Threads | — | Yes |
| Vimeo | — | Yes |
| Dailymotion | — | Yes |
| Behance | — | Yes |
| Dribbble | — | Yes |
| Flickr | — | Yes |
| Imgur | — | Yes |
| Rumble | — | Yes |
| 9GAG | — | Yes |

### Platform Character Limits
```typescript
facebook: 63206, instagram: 2200, twitter: 280,
linkedin: 3000, tiktok: 150, youtube: 5000,
pinterest: 500, snapchat: 250, threads: 500,
reddit: 40000, tumblr: 5000, vimeo: 5000,
dailymotion: 5000, behance: 5000, dribbble: 5000,
medium: 5000, imgur: 5000, 9gag: 5000,
```

---

## 8. Agent Orchestrator & Rate Limits

The `AgentOrchestrator` manages publishing jobs with platform-specific rate limiting:

| Platform | Max/Hour | Cooldown |
|---|---|---|
| facebook | 10 | 60s |
| instagram | 6 | 120s |
| twitter | 50 | 30s |
| linkedin | 20 | 45s |
| tiktok | 5 | 180s |
| youtube | 3 | 300s |
| pinterest | 30 | 30s |
| reddit | 10 | 60s |
| tumblr | 20 | 30s |
| medium | 5 | 120s |
| telegram | 60 | 10s |
| whatsapp | 30 | 20s |
| discord | 30 | 20s |
| blogger | 10 | 60s |

**Auth Methods by Platform:**
- **OAuth**: Default for most platforms using stored OAuth tokens
- **Cookies**: Manual platforms (tumblr, flickr, 9gag, rumble) use cookie-based browser sessions

---

## 9. Security Model

### 9.1 Token Encryption
- **Algorithm**: AES-256-GCM
- **Master Key**: `VAULT_MASTER_KEY` environment variable (falls back to `NEXTAUTH_SECRET`)
- **Encrypted Fields**: OAuth access tokens, refresh tokens, platform credentials
- **Storage**: Encrypted as `iv:tag:ciphertext` hex string format

### 9.2 Authentication
- **Method**: Session-token-based (custom implementation, not NextAuth)
- **Token Generation**: 32-byte cryptographically random hex string
- **Expiry**: 7 days
- **Storage**: HTTP cookie (`session_token`)

### 9.3 Authorization
- **User Roles**: `user` (default), `admin`
- **Plan Tiers**: `free`, `pro`, `enterprise`
- **Developer Portal**: Admin-only routes with restricted access

### 9.4 API Key Management
- Keys prefixed with `ssk_` (SocialSync Key)
- API keys stored as bcrypt hashes
- Associated with specific platforms and scopes

---

## 10. Deployment

### 10.1 Platform: Firebase
- **Hosting**: Firebase Hosting serves the Next.js SSR app via a Cloud Function rewrite
- **Functions**: `functions/index.js` wraps the Next.js app in a Firebase Cloud Function (`nextApp`)
- **Storage**: Firebase Storage for media uploads
- **Project**: `all-in-one-c9a96` (configured in `.firebaserc`)

### 10.2 Environment Variables
| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Prisma database connection (SQLite) |
| `NEXTAUTH_SECRET` | Fallback encryption key for vault |
| `VAULT_MASTER_KEY` | Primary encryption key for credential vault |

### 10.3 Scripts
| Script | Command |
|---|---|
| Dev Server | `npm run dev` |
| Production Build | `npm run build` |
| Start | `npm run start` |
| Lint | `npm run lint` |

---

## 11. Route Groups

### Public Routes
- `/`, `/about-us`, `/blog`, `/contact-us`, `/faq`, `/features`, `/pricing`
- `/terms-of-service`, `/privacy-policy`

### Auth Routes (unauthenticated only)
- `/login`, `/register`, `/forgot-password`, `/verify-email`

### Dashboard Routes (authenticated)
- `/dashboard` — Overview with stats cards, activity feed, upcoming posts
- `/accounts` — Connected social accounts management
- `/analytics` — Engagement charts and performance metrics
- `/calendar` — Scheduled posts calendar view
- `/create` — Content creation form with platform selection, media upload, AI tools
- `/inbox` — Notifications and messages
- `/agent` — Agent job monitoring dashboard
- `/settings` — User settings

### Developer Routes (admin only)
- `/developer` — Developer portal overview
- `/developer/api-keys` — API key management
- `/developer/platforms` — Platform configuration
- `/developer/posts` — Post management across all users
- `/developer/subscriptions` — Subscription management
- `/developer/users` — User management
- `/developer/system` — System metrics and health

### Special Routes
- `/graphify` — Graph analysis tool integration (Reticle)

---

## 12. Key Integrations

| Integration | Package | Purpose |
|---|---|---|
| **Reticle** | `@reticlehq/next` + `@reticlehq/react` | 3D/webgl tooling for graph visualization |
| **Firebase** | `firebase` + `firebase-admin` + `firebase-functions` | Auth, hosting, cloud functions, storage |
| **Prisma** | `@prisma/client` + `prisma` | Database ORM with SQLite |
| **Zustand** | `zustand` | Client-side state management |
| **React Hook Form** | `react-hook-form` | Form state management |
| **Zod** | `zod` | Schema validation |
| **Tailwind CSS** | `tailwindcss` | Utility-first CSS |
| **Framer Motion** | `framer-motion` | Animation library |
| **Recharts** | `recharts` | Data visualization |
| **Lucide React** | `lucide-react` | Icon library |
| **Sonner** | `sonner` | Toast notifications |
| **date-fns** | `date-fns` | Date utilities |
| **bcryptjs** | `bcryptjs` | Password hashing |
| **Playwright** | (runtime) | Headless browser automation for browser agents |

---

## 13. Development Workflow

```bash
# 1. Install dependencies
npm install

# 2. Set up environment (.env file with DATABASE_URL, etc.)
cp .env.example .env  # then edit

# 3. Run database migrations
npx prisma migrate dev

# 4. Start development server
npm run dev
```

The app runs on `http://localhost:3000`. Firebase Functions are used for production deployment via `firebase deploy`.

---

## 14. Notes & Observations

1. **SQLite in dev**: The Prisma schema uses SQLite (`provider = "sqlite"`). This is suitable for development but should be migrated to PostgreSQL for production.

2. **Stub services**: Several services (AI, analytics, storage, growth engine) are currently stubs with simulated data and delays. They provide interfaces but return mock data.

3. **Browser agent platform actions**: The `BrowserAgent` has detailed Playwright-based automation for 8 platforms (Telegram, WhatsApp, Discord, Pinterest, Reddit, Tumblr, Medium, Blogger) but Playwright is not listed as a direct dependency (loaded at runtime via `require`).

4. **No dedicated API service**: 16 of the 22 supported platforms rely exclusively on the browser agent, meaning they require stored credentials/cookies rather than OAuth.

5. **Session-based auth**: Custom session token implementation, not using NextAuth or similar libraries, despite having NextAuth-style `Account` and `Session` models.

6. **Firebase configuration**: The Next.js app is deployed as a single Firebase Cloud Function, with all routes (pages + API) handled through the Next.js SSR handler.
