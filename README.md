# Next.js 16 Starter Template

Ein vollständiges, produktionsreifes Starter-Template für Next.js 16 mit allen wichtigen Tools und Bibliotheken für einen schnellen Projektstart.

## 🚀 Tech Stack

- **Next.js 16** - React Framework mit Turbopack, Cache Components
- **React 19.2** - UI Library mit View Transitions
- **TypeScript** - Type Safety
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - UI Komponenten
- **Framer Motion** - Animationen
- **Supabase** - Database, Auth, Storage (All-in-One)
- **Zod** - Schema Validation
- **React Hook Form** - Form Management

## ✨ Features

- ✅ Dark/Light Mode mit System-Präferenz
- ✅ Responsive Layout-Komponenten (Header, Footer)
- ✅ Page Transitions mit Framer Motion
- ✅ Toast Notifications (Sonner)
- ✅ Form Validation mit Zod + React Hook Form
- ✅ Supabase Auth (Email/Password + OAuth ready)
- ✅ Supabase Database + Storage ready
- ✅ SEO-optimierte Metadata
- ✅ Loading States und Error Boundaries
- ✅ TypeScript Strict Mode
- ✅ Turbopack File System Caching

## 📦 Installation

1. **Dependencies installieren:**

```bash
npm install
```

2. **Umgebungsvariablen konfigurieren:**

Kopiere `.env.example` zu `.env.local` und fülle die Supabase-Credentials aus:

```bash
cp .env.example .env.local
```

3. **Supabase Projekt erstellen:**

- Gehe zu [supabase.com](https://supabase.com)
- Erstelle ein neues Projekt
- Kopiere die `Project URL` und `anon public` Key aus den Project Settings
- Füge sie in `.env.local` ein

4. **Entwicklungsserver starten:**

```bash
npm run dev
```

Öffne [http://localhost:3000](http://localhost:3000) im Browser.

## 📁 Projektstruktur

```
default/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth-Routen (Login, Register)
│   ├── auth/              # Auth Callback Route
│   ├── layout.tsx         # Root Layout
│   ├── page.tsx           # Homepage
│   ├── loading.tsx       # Loading State
│   ├── error.tsx         # Error Boundary
│   └── not-found.tsx     # 404 Seite
├── components/
│   ├── ui/               # shadcn/ui Komponenten
│   ├── layout/           # Layout-Komponenten
│   ├── providers/        # Context Provider
│   └── shared/           # Shared Komponenten
├── lib/
│   ├── supabase/         # Supabase Clients
│   ├── utils.ts          # Utility Functions
│   └── validations.ts    # Zod Schemas
├── hooks/                # Custom Hooks
├── types/                # TypeScript Types
├── proxy.ts              # Next.js 16 Proxy (Auth-Schutz)
└── vercel.json           # Vercel Deployment Config
```

## 🔧 Konfiguration

### Supabase Auth Setup

1. In deinem Supabase Dashboard:
   - Gehe zu Authentication > URL Configuration
   - Füge deine Redirect URLs hinzu:
     - `http://localhost:3000/auth/callback` (Development)
     - `https://yourdomain.com/auth/callback` (Production)

2. Für OAuth Provider (optional):
   - Gehe zu Authentication > Providers
   - Aktiviere GitHub, Google, etc.
   - Füge die Client IDs und Secrets hinzu

### Next.js 16 Features

- **Turbopack**: Automatisch aktiviert als Default Bundler
- **Cache Components**: Aktivierbar in `next.config.ts`
- **proxy.ts**: Ersetzt `middleware.ts` für Request-Interception

## 🚢 Deployment

### Vercel (Empfohlen)

1. Verbinde dein GitHub Repository mit Vercel
2. Füge die Umgebungsvariablen in Vercel hinzu
3. Deploy automatisch bei jedem Push

```bash
vercel
```

### Andere Plattformen

Das Projekt kann auf jeder Platform deployed werden, die Next.js unterstützt:
- Netlify
- Railway
- Render
- AWS Amplify

## 📚 Nützliche Links

- [Next.js Dokumentation](https://nextjs.org/docs)
- [Supabase Dokumentation](https://supabase.com/docs)
- [shadcn/ui Dokumentation](https://ui.shadcn.com)
- [Framer Motion Dokumentation](https://www.framer.com/motion/)

## 🤝 Beitragen

Dieses Template ist als Basis für neue Projekte gedacht. Passe es nach deinen Bedürfnissen an!

## 📄 Lizenz

MIT
