# Developer Portfolio & Dynamic Admin CMS

A lavender-themed personal developer portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Supabase** (PostgreSQL, Auth, Storage). Every public section is managed dynamically through a protected admin dashboard at `/admin` with no code edits required.

---

## Features

### Public Portfolio
- **Home**: Animated hero with floating lavender shapes, word-reveal intro, portrait frame, magnetic CTAs, social links, top skills preview, and featured projects.
- **About**: Editable biography, interests, animated career journey timeline (work + education), animated count-up statistics, and downloadable resume PDF.
- **Skills**: Categorized skill cards with optional uploaded icons and animated proficiency bars.
- **Projects**: Live search and animated category filtering, detail pages (`/projects/[slug]`) with screenshot gallery & lightbox viewer, and related projects.
- **Experience & Education**: Scroll-linked animated vertical timelines.
- **Certifications & Achievements**: Cards with certificate images and credential links.
- **Services**: Configurable service cards with icons and CTAs.
- **Contact**: Validated form (React Hook Form + Zod) with rate limiting, honeypot spam protection, Supabase persistence, and optional Resend email notifications.
- **Extras**: Light/dark mode with zero-flash initialization, responsive mobile nav, desktop custom cursor, custom 404 page, error boundary, dynamic SEO/Open Graph metadata, `sitemap.xml`, and `robots.txt`.

### Admin Dashboard (`/admin`)
- Protected by Supabase Auth + `proxy.ts` session checks + server-side `requireAdmin()` + PostgreSQL Row Level Security (RLS).
- **Dashboard Overview**: Totals, Recharts analytics (14-day messages chart, skills by category), profile completion meter, recent messages, and recent admin activity log.
- **Full CRUD CMS**:
  - Profile Management (including avatar upload)
  - About Me (bio, interests, stats)
  - Skills Management (create, edit, delete, reorder, visibility toggle, optional icon upload)
  - Projects Management (thumbnail + multi-image gallery uploads with reorder, tech tags, featured/published toggles, auto-slug, reorder)
  - Experience & Education Management
  - Certifications & Achievements (certificate image upload)
  - Services Management
  - Contact Messages (search, filter All/Unread/Read, pagination, view modal, mark read/unread, delete, quick mailto reply)
  - Social Links Management
  - Resume Management (upload, replace, delete, inline PDF preview, automatic public link update)
  - Website Settings (title, description, logo, favicon, footer text, default theme)
  - SEO Settings (meta title, description, keywords, Open Graph image)
  - Admin Profile (account details + in-dashboard password update)

---

## Project Structure

```text
src/
├── actions/          # Server Actions (auth, content CRUD, uploads, resume, contact)
├── app/
│   ├── (public)/     # Public portfolio pages, layout, template transitions, loading
│   ├── (admin)/      # Protected /admin panel and /admin/login
│   ├── error.tsx     # Global error boundary
│   ├── not-found.tsx # Custom 404 page
│   ├── robots.ts     # Dynamic robots.txt
│   └── sitemap.ts    # Dynamic sitemap.xml
├── components/
│   ├── admin/        # Admin shell, tables, forms, modals, charts, uploaders
│   ├── layout/       # Navbar, Footer, ThemeToggle
│   ├── motion/       # MotionConfig provider, Reveal, Stagger, Magnetic, Cursor, etc.
│   ├── sections/     # Public sections (Hero, Cards, Explorer, Gallery, ContactForm)
│   └── ui/           # Shared primitives (Container, Section, ButtonLink, Tag, Timeline)
├── lib/
│   ├── supabase/     # Client, server, middleware, public (anon), and admin clients
│   ├── entities.ts   # Entity registry for dynamic CRUD Server Actions
│   ├── mappers.ts    # Database row -> domain model mappers
│   ├── storage.ts    # Bucket rules, limits, and URL parsing/validation
│   └── ...           # Auth helpers, rate limiter, activity logger, utilities
├── services/         # Tagged/cached public queries & request-time admin queries
├── types/            # Shared TypeScript interfaces (public, database, admin, actions)
├── validations/      # Zod schemas shared between forms and Server Actions
└── proxy.ts          # Next.js 16 route guard for /admin/*
supabase/
└── migrations/
    ├── 001_schema.sql   # Tables, indexes, constraints, triggers, RLS policies
    └── 002_storage.sql  # Storage buckets, MIME/size limits, storage RLS policies
```

---

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Supabase
1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor** in your Supabase dashboard and run:
   - [`supabase/migrations/001_schema.sql`](supabase/migrations/001_schema.sql)
   - [`supabase/migrations/002_storage.sql`](supabase/migrations/002_storage.sql)
3. This creates all tables, indexes, triggers, Row Level Security policies, and the 5 public Storage buckets (`avatars`, `project-images`, `certificates`, `site-assets`, `resumes`).

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your Supabase credentials:
```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon/publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only service role key (never expose to client) |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical URL (`http://localhost:3000` locally) |
| `RESEND_API_KEY` | No | Optional Resend API key for contact email notifications |
| `CONTACT_NOTIFY_EMAIL` | No | Email address to receive contact form alerts |
| `CONTACT_FROM_EMAIL` | No | Verified sender address for Resend |

### 4. Initialize the Admin Account
1. In **Supabase Dashboard → Authentication → Users**, create a user with your email and a strong password (check **Auto Confirm User**).
2. Copy the user's UUID from the Users table.
3. Run this in the **SQL Editor** (replace the UUID with yours):
```sql
insert into public.admin_users (user_id, role)
values ('00000000-0000-0000-0000-000000000000', 'admin');
```
Only users listed in `public.admin_users` with `role = 'admin'` can access `/admin` or modify content/storage.

### 5. Run Locally
```bash
npm run dev
```
- Public portfolio: `http://localhost:3000`
- Admin dashboard: `http://localhost:3000/admin/login`

---

## Managing Portfolio Content

1. Sign in at `/admin/login`.
2. Start with **Profile Management** (avatar, name, title, intro, contact details) — this creates your profile row so Resume Management can link your PDF.
3. Fill out **About Me**, **Skills**, **Projects**, **Experience**, **Education**, **Certifications**, **Services**, and **Social Links**.
4. Upload your PDF under **Resume Management**.
5. Customize your site title, logo, favicon, footer, default theme, and metadata under **Website Settings** and **SEO Settings**.
6. Every save immediately updates the tagged Next.js cache so changes appear right away on the public website.

---

## Verification & Quality Checks

```bash
npx tsc --noEmit   # TypeScript type check
npm run lint       # ESLint check
npm run build      # Production build
```

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Add the environment variables from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your production domain, e.g. `https://yourdomain.com`).
4. Deploy!
5. Note on rate limiting: the built-in limiter in `src/lib/rate-limit.ts` is in-memory per server instance. For multi-region/high-traffic production deployments, consider swapping it for Upstash Redis / Vercel KV.
