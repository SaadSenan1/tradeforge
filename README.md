# TradeForge — Elite Prop Trading Website + Dashboard

A full-stack-style frontend for a proprietary trading firm, built with React, Vite, TailwindCSS, Framer Motion, Zustand, and Recharts.

## Quick Start

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**

## Demo Login

On the `/login` page, any email and password will work.  
Pre-filled credentials: `demo@tradeforge.io` / `demo1234`

## Features

### Public Website
- **Landing page** — animated hero with live equity chart, features, testimonials, CTA
- **About** — mission, vision, team, stats
- **Pricing** — 5 plan tiers ($10K–$200K) with full rules table
- **FAQ** — animated accordion
- **Contact** — form with success state

### Dashboard (authenticated)
- **Overview** — equity curve, monthly P&L, active challenge progress, recent trades
- **Challenges** — phase tracking, progress bars, passed accounts
- **Accounts** — funded & challenge account overview
- **Trade History** — searchable/filterable table with P&L summary
- **Analytics** — radar chart, win/loss donut, instrument performance table
- **Billing** — transaction history, payment method
- **Profile** — editable personal info, password change
- **Settings** — theme, language, notifications, security toggles

### Cross-cutting
- 🌙 Dark / Light mode (persisted in localStorage)
- 🌍 Full English + Arabic (RTL) i18n
- ⚡ Lazy-loaded pages with code splitting
- 🎨 Glassmorphism + gradient design system
- ✨ Framer Motion animations throughout
- 📱 Fully responsive (mobile → desktop)
- 🔒 Protected routes via Zustand auth store
- 📊 Recharts equity curves, bar charts, radar, pie charts
- 🌐 Particle canvas background

## Tech Stack

| Package | Version | Purpose |
|---|---|---|
| React | 18 | UI framework |
| Vite | 5 | Build tool |
| TailwindCSS | 3 | Styling |
| Framer Motion | 11 | Animations |
| Zustand | 4 | State management |
| React Router | 6 | Routing |
| Recharts | 2 | Charts |
| Lucide React | latest | Icons |

## Project Structure

```
src/
├── App.jsx                  # Root router
├── main.jsx                 # Entry point
├── index.css                # Tailwind + global styles
├── components/
│   ├── layout/              # Navbar, Footer
│   └── ui/                  # Logo, StatCard, Badge, ThemeToggle, …
├── data/
│   └── mockData.js          # All fake trading data
├── features/                # (reserved for future feature modules)
├── hooks/                   # (reserved for custom hooks)
├── i18n/
│   ├── useTranslation.js    # i18n hook
│   └── locales/
│       ├── en.json
│       └── ar.json
├── layouts/
│   ├── PublicLayout.jsx
│   ├── DashboardLayout.jsx
│   └── DashboardSidebar.jsx
├── pages/
│   ├── public/              # HomePage, AboutPage, PricingPage, FAQPage, ContactPage, LoginPage
│   ├── dashboard/           # OverviewPage, ChallengesPage, AccountsPage, TradesPage,
│   │                        # AnalyticsPage, BillingPage, ProfilePage, SettingsPage
│   └── NotFoundPage.jsx
└── store/
    ├── appStore.js          # Theme + language (persisted)
    └── authStore.js         # Auth state (persisted)
```
