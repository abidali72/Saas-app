# 🚀 SocialSync — Unified Social Media Management & Automation SaaS

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22.0-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Firebase](https://img.shields.io/badge/Firebase-12.15.0-orange?style=flat-square&logo=firebase)](https://firebase.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**SocialSync** is a modern, enterprise-grade Social Media Management SaaS platform designed to streamline multi-platform content creation, AI optimization, scheduling, browser-based automation, and performance analytics across 22+ social networks.

---

## ✨ Key Features

- **🌐 Multi-Platform Publishing (22+ Networks)**: Unified posting and scheduling to YouTube, TikTok, Facebook, Instagram, LinkedIn, X/Twitter, Pinterest, Reddit, Threads, Medium, Dribbble, Behance, Vimeo, and more.
- **🤖 Autonomous Browser Agent Orchestrator**: Headless browser automation powered by Playwright for platforms requiring session/cookie-based publishing with real-time job queues and logs.
- **🧠 AI Content Studio**: Generate engaging platform-tailored captions, intelligent hashtags, tone optimization, and viral content ideas.
- **📅 Interactive Visual Calendar & Scheduler**: Drag-and-drop scheduling grid with live previews per platform, custom posting times, and draft management.
- **📊 Real-time Analytics & Growth Engine**: In-depth engagement metrics, top-performing post breakdown, audience retention tracking, and AI-driven growth recommendations.
- **🛠️ Developer Portal & API Management**: Dedicated developer workspace for API key management, platform routing controls, user provisioning, and system metrics.
- **🔐 Enterprise Authentication & Secure Vault**: Firebase Auth integration, role-based access control (Free / Pro / Enterprise), encrypted credential storage, and session tokens.
- **🎨 Modern Dark/Light Theme UI**: Sleek, glassmorphic design crafted with Tailwind CSS v4, Framer Motion animations, Radix UI primitives, and Lucide icons.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend Layer (Next.js 16 App Router)"]
        Dashboard["Dashboard & Analytics"]
        Studio["Content Studio & Editor"]
        Calendar["Interactive Calendar"]
        DevPortal["Developer Portal"]
        Auth["Auth & Onboarding"]
    end

    subgraph Backend["API & Service Layer"]
        API["Next.js Route Handlers (/api/*)"]
        PlatformPub["Platform Publisher Service"]
        AgentOrch["Agent Orchestrator (Job Queue)"]
        AIEngine["AI Optimization Engine"]
        GrowthEng["Growth Engine & Analytics"]
        Vault["Secure Credential Vault"]
    end

    subgraph Automation["Browser Automation"]
        Playwright["Playwright Browser Agent"]
    end

    subgraph Data["Database & Storage"]
        Prisma["Prisma ORM (SQLite / PostgreSQL)"]
        Firebase["Firebase Auth & Cloud Storage"]
    end

    Client --> API
    API --> PlatformPub
    API --> AgentOrch
    API --> AIEngine
    API --> GrowthEng
    API --> Vault
    AgentOrch --> Playwright
    API --> Prisma
    API --> Firebase
```

---

## 📱 Supported Platforms

| Native OAuth 2.0 API | Browser Agent Automation | Media & Creator Networks |
| :--- | :--- | :--- |
| • YouTube / Google | • Pinterest | • Dribbble |
| • Meta (Facebook & Instagram) | • Reddit | • Behance |
| • X (Twitter) v2 | • Medium | • Vimeo |
| • LinkedIn | • Tumblr | • Dailymotion |
| • TikTok Open API | • Telegram & Discord | • Imgur |

---

## 📂 Project Structure

```text
├── functions/                     # Firebase Cloud Functions (SSR integration)
├── prisma/
│   └── schema.prisma              # Database schema definition (12 relational models)
├── public/                        # Static assets, SVG icons, brand assets
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── (auth)/                # Login, register, verify-email routes
│   │   ├── (dashboard)/           # Dashboard, accounts, calendar, create, analytics
│   │   ├── api/                   # REST API routes (OAuth, posts, AI, agent, dev)
│   │   ├── developer/             # Developer portal pages
│   │   ├── layout.tsx             # Root layout with theme providers
│   │   └── page.tsx               # Landing page
│   ├── components/                # Reusable UI components & feature modules
│   │   ├── agent/                 # Real-time job stream & logs
│   │   ├── analytics/             # Charts, metrics & AI suggestions
│   │   ├── calendar/              # Drag-and-drop scheduling grid
│   │   ├── create/                # Post editor, platform selector, media uploader
│   │   ├── dashboard/             # Overview charts & activity feeds
│   │   ├── developer/             # Developer API key & system status components
│   │   ├── layout/                # Sidebar, TopBar & navigation
│   │   └── ui/                    # UI primitives (Cards, Buttons, Modals, etc.)
│   ├── hooks/                     # Custom React hooks
│   ├── lib/                       # Auth, Prisma client, Firebase, utility functions
│   ├── services/                  # Business logic, social API connectors & agent runners
│   ├── store/                     # Zustand state management stores
│   ├── types/                     # TypeScript types and interfaces
│   └── workers/                   # Background agent workers
├── .env.example                   # Environment configuration template
├── firebase.json                  # Firebase Hosting and Functions configuration
├── next.config.ts                 # Next.js configuration
├── package.json                   # Project dependencies and npm scripts
└── tsconfig.json                  # TypeScript compiler settings
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js**: `v18.18.0` or higher (Node 20+ recommended)
- **npm**, **yarn**, or **pnpm**
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/abidali72/Saas-app.git
cd Saas-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Fill in your configuration keys (Firebase credentials, database URL, OAuth secrets, etc.).

### 4. Initialize the Database

Run Prisma migrations and generate the client:

```bash
npx prisma db push
npx prisma generate
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🛠️ Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack / Webpack |
| `npm run build` | Builds the production bundle |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint checks across the codebase |
| `npx prisma studio` | Opens the visual database editor |
| `npx prisma db push` | Pushes schema changes directly to SQLite / PostgreSQL |

---

## 🔒 Security & Best Practices

- **Never commit `.env` files**: All secrets, private keys, and OAuth credentials must remain in local `.env` or CI secret management.
- **Database Safety**: Local SQLite databases (`*.db`) are excluded by `.gitignore`.
- **Role-Based Protection**: Admin and Developer API endpoints validate user permissions before processing requests.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
