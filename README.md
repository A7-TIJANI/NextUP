<div align="center">

# NextUp

### Digital Marketing & KNX Training Platform

**In a world that never stops evolving, you need a partner who is one step ahead.**
At NextUp, we combine the power of knowledge with marketing creativity.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.12-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.13.0-CA4245?logo=reactrouter&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-supported-F69220?logo=pnpm&logoColor=white)

</div>

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Live Site Map](#live-site-map)
5. [Project Structure](#project-structure)
6. [Getting Started](#getting-started)
7. [Available Scripts](#available-scripts)
8. [Environment Variables](#environment-variables)
9. [Architecture](#architecture)
10. [Routing](#routing)
11. [Pages in Detail](#pages-in-detail)
12. [Components in Detail](#components-in-detail)
13. [Design System](#design-system)
14. [Styling Architecture](#styling-architecture)
15. [Animation and Motion](#animation-and-motion)
16. [Accessibility](#accessibility)
17. [SEO](#seo)
18. [Analytics and Tracking](#analytics-and-tracking)
19. [Newsletter Signup](#newsletter-signup)
20. [Contact Form](#contact-form)
21. [Build and Performance](#build-and-performance)
22. [Deployment](#deployment)
23. [Content Management Guide](#content-management-guide)
24. [Code Quality](#code-quality)
25. [Known Limitations and Roadmap](#known-limitations-and-roadmap)
26. [Troubleshooting](#troubleshooting)
27. [Contributing](#contributing)
28. [FAQ](#faq)
29. [Contact](#contact)
30. [License](#license)

---

## Overview

**NextUp** is a modern, responsive marketing website for an education and marketing company that offers two main product lines:

- **Digital Marketing training**: SEO, social media marketing, content strategy, analytics and ROI, campaign management.
- **KNX training**: courses on KNX, the open standard for home and building automation, covering protocol basics, system design, programming, installation, integration and troubleshooting.

The company also offers **marketing solutions and consulting** to businesses looking for innovative advertising support. The site's job is to present the brand, showcase upcoming courses, publish blog content, introduce the team, and give visitors a way to get in touch or join the newsletter.

The project is a **single-page application (SPA)** built with React, TypeScript, Vite and Tailwind CSS v4. It uses client-side routing through React Router v7, animations through Motion, and icons from Lucide. The project was originally scaffolded in Figma Make (see [Figma Make Notes](#figma-make-notes)), and the repository still includes a small Vite plugin that resolves `figma:asset/` imports.

### Who is this for?

| Audience | What they get |
| --- | --- |
| **Prospective students** | Course catalog with start dates, durations, levels and learning highlights |
| **Businesses** | Information about marketing solutions, consulting and partnerships |
| **Readers** | Blog posts on digital marketing and course announcements |
| **Developers** | A clean, strictly typed React codebase that is easy to extend |

---

## Features

### Product and content features

- **Multi-page marketing site** with Home, About, Courses, Blog, Team, Contact and 404 pages.
- **Course catalog** with four courses spanning beginner to advanced levels, including category and level badges, start dates, durations and "what you'll learn" highlights.
- **Blog** with a listing page, category tags, read-time estimates and two fully written long-form articles.
- **Team page** introducing six team members with roles, short bios and LinkedIn and email buttons.
- **Contact page** with a validated form, topic selector, contact details and office hours.
- **Newsletter signup** component reused across the Home page and blog pages, with a Mailchimp integration hook.

### Technical features

- **React 18 + TypeScript** in strict mode.
- **Vite 6** for fast development and optimized production builds.
- **Tailwind CSS v4** using the new `@tailwindcss/vite` plugin and CSS-first `@theme` configuration.
- **React Router 7** data router (`createBrowserRouter`) with a shared layout route.
- **Motion** (the successor to Framer Motion) for scroll-triggered and entrance animations.
- **Reduced-motion support** on the Home page through a `prefers-reduced-motion` hook.
- **Per-page SEO** through a reusable `SEO` component that manages title, description, keywords, Open Graph, Twitter Card and canonical tags.
- **Structured data (JSON-LD)** for courses on the Home page.
- **Analytics integration** for Google Analytics 4, Google Tag Manager and Meta Pixel, all opt-in through environment variables.
- **Error boundary** so a runtime error shows a friendly fallback instead of a blank screen.
- **Image fallback** component that swaps broken images for a placeholder.
- **Honeypot spam protection** on the newsletter form.
- **Manual chunk splitting** in the production build (vendor, motion and icons).
- **Source maps** enabled for production debugging.
- **`robots.txt` and `sitemap.xml`** included in `public/`.

---

## Tech Stack

### Runtime dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `react` | 18.3.1 | UI library |
| `react-dom` | 18.3.1 | DOM renderer |
| `react-router` | 7.13.0 | Client-side routing |
| `motion` | 12.23.24 | Animations (`motion/react`) |
| `lucide-react` | 0.487.0 | Icon set |
| `tailwind-merge` | 3.2.0 | Merge conflicting Tailwind classes |
| `clsx` | 2.1.1 | Conditional class names |
| `class-variance-authority` | 0.7.1 | Variant-based component styling |
| `tw-animate-css` | 1.3.8 | Tailwind animation utilities |

### Development dependencies

| Package | Version | Purpose |
| --- | --- | --- |
| `vite` | 6.3.5 | Build tool and dev server |
| `@vitejs/plugin-react` | 4.7.0 | React Fast Refresh and JSX transform |
| `tailwindcss` | 4.1.12 | Utility-first CSS framework |
| `@tailwindcss/vite` | 4.1.12 | Tailwind v4 Vite plugin |
| `typescript` | 5.8.3 | Static typing |
| `eslint` | 9.24.0 | Linting (flat config) |
| `typescript-eslint` | 8.30.0 | TypeScript lint rules |
| `@eslint/js` | 9.24.0 | ESLint recommended rules |
| `globals` | 16.0.0 | Global variable definitions |
| `@types/react` | 18.3.24 | React type definitions |
| `@types/react-dom` | 18.3.7 | React DOM type definitions |
| `@types/node` | 22.19.21 | Node type definitions (used by `vite.config.ts`) |

> The `pnpm.overrides` field in `package.json` pins `vite` to `6.3.5` so every transitive dependency resolves to the same version.

### Fonts

- **Bebas Neue** (Google Fonts) for headings, navigation, buttons and badges.
- **System font stack** (`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `Oxygen`, `Ubuntu`, `Cantarell`, `sans-serif`) for body text.

---

## Live Site Map

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Home | Hero, benefits, course preview, newsletter CTA |
| `/about` | About | Mission, story, values, key stats |
| `/courses` | Courses | Full upcoming course catalog |
| `/blog` | Blog | Article listing |
| `/blog/what-is-digital-marketing` | Blog post | Complete guide to digital marketing |
| `/blog/digital-marketing-course-announcement` | Blog post | Announcement of the 8-week course |
| `/team` | Team | Team member profiles |
| `/contact` | Contact | Contact details and inquiry form |
| `*` | 404 | Not found page |

---

## Project Structure

```
NextUP-main/
├── public/
│   ├── robots.txt                  # Crawler rules + sitemap reference
│   └── sitemap.xml                 # Static sitemap for all main routes
├── src/
│   ├── main.tsx                    # Application entry point
│   ├── vite-env.d.ts               # Vite client type references
│   ├── app/
│   │   ├── App.tsx                 # Root: ErrorBoundary + Suspense + RouterProvider
│   │   ├── routes.tsx              # Route table (createBrowserRouter)
│   │   ├── components/
│   │   │   ├── Analytics.tsx       # GA4 / GTM / Meta Pixel loader + page view tracking
│   │   │   ├── EmailSignup.tsx     # Newsletter form (Mailchimp, honeypot, validation)
│   │   │   ├── ErrorBoundary.tsx   # Top-level error fallback UI
│   │   │   ├── Logo.tsx            # SVG triangle mark + NEXTUP wordmark
│   │   │   ├── RootLayout.tsx      # Header, mobile menu, footer, <Outlet />
│   │   │   ├── SEO.tsx             # Meta tag manager
│   │   │   ├── TrianglePattern.tsx # Decorative generative triangle background
│   │   │   └── figma/
│   │   │       └── ImageWithFallback.tsx  # <img> with error fallback
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   ├── CoursesPage.tsx
│   │   │   ├── BlogPage.tsx
│   │   │   ├── BlogPostDigitalMarketing.tsx
│   │   │   ├── BlogPostCourseAnnouncement.tsx
│   │   │   ├── TeamPage.tsx
│   │   │   ├── ContactPage.tsx
│   │   │   └── NotFoundPage.tsx
│   └── styles/
│       ├── index.css               # Style entry (imports the files below)
│       ├── fonts.css               # Google Fonts import (Bebas Neue)
│       ├── tailwind.css            # Tailwind v4 + tw-animate-css setup
│       ├── theme.css               # Design tokens, dark theme, base typography
│       └── globals.css             # Reserved for global overrides (currently empty)
├── .env.example                    # Template for environment variables
├── .gitignore
├── eslint.config.js                # ESLint flat config
├── index.html                      # HTML shell
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.18+ (Node 20 LTS or newer is recommended).
- **pnpm** (recommended, since the repo ships a `pnpm-lock.yaml`). npm and yarn also work, but you will not get the locked versions.

Install pnpm if you do not have it:

```bash
npm install -g pnpm
```

### 1. Get the code

```bash
git clone <your-repository-url> NextUP
cd NextUP
```

Or, if you downloaded the ZIP, unzip it and enter the `NextUP-main` folder.

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Then fill in whichever values you need. Every variable is optional, and the site runs fine with all of them empty. See [Environment Variables](#environment-variables).

### 4. Start the dev server

```bash
pnpm dev
```

Vite prints a local URL (by default `http://localhost:5173`). Open it in your browser. Hot module replacement is enabled, so edits show up instantly.

### 5. Build for production

```bash
pnpm build
```

The optimized output is written to `dist/`.

### 6. Preview the production build

```bash
pnpm preview
```

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Starts the development server with HMR |
| `build` | `vite build` | Creates an optimized production build in `dist/` |
| `preview` | `vite preview` | Serves the built `dist/` folder locally |
| `type-check` | `tsc --noEmit` | Runs the TypeScript compiler without emitting files |
| `lint` | `eslint .` | Lints the project with ESLint |

Run any of them with `pnpm <script>` (for example `pnpm type-check`).

A good pre-commit routine:

```bash
pnpm type-check && pnpm lint && pnpm build
```

---

## Environment Variables

All variables are read through `import.meta.env`, so they **must be prefixed with `VITE_`** to be exposed to the browser. They are baked into the bundle at build time.

Copy `.env.example` to `.env` and fill in your values:

```env
# Analytics
VITE_GA_MEASUREMENT_ID=
VITE_GTM_ID=
VITE_META_PIXEL_ID=

# Email
VITE_MAILCHIMP_URL=

# Site
VITE_SITE_URL=https://nextup.com
```

| Variable | Required | Used by | Description |
| --- | --- | --- | --- |
| `VITE_GA_MEASUREMENT_ID` | No | `Analytics.tsx` | Google Analytics 4 measurement ID (looks like `G-XXXXXXXXXX`) |
| `VITE_GTM_ID` | No | `Analytics.tsx` | Google Tag Manager container ID (looks like `GTM-XXXXXXX`) |
| `VITE_META_PIXEL_ID` | No | `Analytics.tsx` | Meta (Facebook) Pixel ID |
| `VITE_MAILCHIMP_URL` | No | `EmailSignup.tsx` | Mailchimp form action URL that receives newsletter signups |
| `VITE_SITE_URL` | No | Reserved | Canonical site URL (see note below) |

> **Security note:** Anything with a `VITE_` prefix ends up in the public JavaScript bundle. Never put secret API keys in these variables. Analytics IDs and Mailchimp form URLs are designed to be public, so they are safe here. The `.gitignore` already excludes `.env`, `.env.local` and `.env.*.local`.

> **Note on `VITE_SITE_URL`:** it is declared in `.env.example`, but the current `SEO.tsx` component uses a hard-coded default of `https://nextup.com`. If your production domain is different, either update those defaults or wire the SEO component up to `import.meta.env.VITE_SITE_URL`. See [Known Limitations and Roadmap](#known-limitations-and-roadmap).

### Behavior when variables are missing

| Variable missing | What happens |
| --- | --- |
| GA / GTM / Pixel IDs | The matching script is simply never injected. No errors. |
| `VITE_MAILCHIMP_URL` | The newsletter form simulates a successful signup after an 800 ms delay so the UI can be developed and tested. |

---

## Architecture

### Application bootstrap

```
index.html
  └── src/main.tsx             createRoot(...).render(<App />)
        └── App.tsx
              ├── <ErrorBoundary>        catches render-time errors
              │     └── <Suspense>       "Loading..." fallback
              │           └── <RouterProvider router={router} />
              │                 └── RootLayout
              │                       ├── <Analytics />
              │                       ├── <header> (sticky nav + mobile menu)
              │                       ├── <main id="main-content">
              │                       │     └── <Outlet />   ← current page
              │                       └── <footer>
```

### Key design decisions

1. **Shared layout route.** `RootLayout` wraps every page, so the header, footer and analytics only live in one place.
2. **Pages are self-contained.** Each page file defines its own data (courses, team members, posts) and sections. This keeps the project easy to read and edit without a CMS, at the cost of some duplication (see [Content Management Guide](#content-management-guide)).
3. **Per-page SEO.** Every page renders `<SEO />` with its own title, description and keywords.
4. **Defensive third-party code.** Analytics initialization is wrapped in `try/catch` so a blocked or failing tracker can never crash the app.
5. **CSS-first design tokens.** Colors, radii and typography live as CSS variables in `theme.css` and are exposed to Tailwind through `@theme inline`.
6. **Brand colors used directly.** Many components use Tailwind arbitrary values like `bg-[#155079]` for brand colors. See [Design System](#design-system).

### Path alias

`@` maps to the `src/` directory in both `vite.config.ts` and `tsconfig.json`:

```ts
import { Something } from "@/app/components/Something";
```

Existing files mostly use relative imports, but the alias is available.

### Figma Make Notes

The repository was generated with Figma Make and keeps a few artifacts of that workflow:

- The package name is `@figma/my-make-file`.
- `vite.config.ts` contains a `figmaAssetResolver` plugin that resolves imports of the form `figma:asset/<filename>` to `src/assets/<filename>`.
- `src/app/components/figma/ImageWithFallback.tsx` is a Figma Make helper component.
- A comment in `vite.config.ts` says the React and Tailwind plugins are required for Make, even if Tailwind is not actively used. Do not remove them.
- The Vite config warns never to add `.css`, `.tsx` or `.ts` to `assetsInclude`.

The `src/assets/` directory does not currently exist in the repository, because all imagery is loaded from remote URLs. If you start importing local assets through `figma:asset/...`, create that folder first.

---

## Routing

Routes are declared in `src/app/routes.tsx` using React Router v7's `createBrowserRouter`:

```tsx
export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "courses", Component: CoursesPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/what-is-digital-marketing", Component: BlogPostDigitalMarketing },
      { path: "blog/digital-marketing-course-announcement", Component: BlogPostCourseAnnouncement },
      { path: "team", Component: TeamPage },
      { path: "contact", Component: ContactPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
```

### Adding a new page

1. Create `src/app/pages/MyNewPage.tsx` and export a component (`export function MyNewPage() { ... }`).
2. Import it in `routes.tsx` and add `{ path: "my-new-page", Component: MyNewPage }` to the `children` array.
3. Add a link in the `navigation` array in `RootLayout.tsx` if it should appear in the header.
4. Add the URL to `public/sitemap.xml`.
5. Render `<SEO ... />` at the top of the page with unique metadata.

### Active link logic

`RootLayout` highlights the current nav item with this helper:

```tsx
const isActive = (href: string) => {
  if (href === "/") return location.pathname === "/";
  return location.pathname.startsWith(href);
};
```

The Home link only matches exactly `/`, while other links match any path that starts with their prefix (so `/blog/what-is-digital-marketing` keeps "Blog" highlighted).

---

## Pages in Detail

### Home (`/`)

The landing page, built from these sections:

1. **Hero**: a full-height deep blue section with the headline *"Level Up Your Digital Future"*, a short pitch, two calls to action (**Explore Courses** and **Get Started**) and a framed hero image.
2. **Why Choose NextUp**: four feature cards: *Expert Instructors*, *Practical Training*, *Career Growth* and *Community*.
3. **Upcoming Courses preview**: two course cards (Advanced Digital Marketing, KNX Fundamentals) with a "View All" link to `/courses`.
4. **Newsletter CTA**: a teal section hosting the `EmailSignup` component.

Technical notes:

- Includes a custom `usePrefersReducedMotion` hook that listens to `(prefers-reduced-motion: reduce)` and disables entrance animations accordingly.
- Embeds **JSON-LD structured data** (`ItemList` of `Course` items) for rich search results.
- The hero image intentionally avoids lazy loading, since it is above the fold, and declares explicit `width` and `height` to limit layout shift. The course preview images use `loading="lazy"`.

### About (`/about`)

- **Hero** with the company mission statement.
- **Our Story**: explains the belief that quality education and innovative marketing should be accessible to everyone, with a supporting image.
- **Our Values**: three cards: *Excellence*, *Integrity* and *Innovation*.
- **Stats**: *500+ Students Trained*, *50+ Companies Served*, *15+ Expert Instructors*, *95% Satisfaction Rate*.
- A closing section with calls to action.

### Courses (`/courses`)

Displays four courses in a two-column grid. Each card shows an image, category badge, level badge, description, start date, duration, level and a "What you'll learn" list.

| Course | Category | Level | Duration | Starts |
| --- | --- | --- | --- | --- |
| Advanced Digital Marketing | Marketing | Intermediate | 8 weeks | May 15, 2026 |
| KNX Fundamentals | Technology | Beginner | 6 weeks | June 1, 2026 |
| Digital Marketing Masterclass | Marketing | Advanced | 12 weeks | May 22, 2026 |
| KNX Advanced Programming | Technology | Advanced | 8 weeks | June 15, 2026 |

Highlights per course:

- **Advanced Digital Marketing**: SEO Strategy, Social Media Marketing, Content Creation, Analytics & ROI.
- **KNX Fundamentals**: KNX Protocol Basics, System Design, Programming, Installation.
- **Digital Marketing Masterclass**: Marketing Strategy, Campaign Management, Data Analysis, Team Leadership.
- **KNX Advanced Programming**: Complex Systems, Integration, Troubleshooting, Best Practices.

### Blog (`/blog`)

A listing of articles with image, category, date, read time and excerpt, plus a newsletter signup. Current posts:

| Title | Category | Date | Read time | Full article? |
| --- | --- | --- | --- | --- |
| What is Digital Marketing? Your Complete Guide for 2026 | Marketing | May 1, 2026 | 8 min | Yes |
| New Course Alert: Master Digital Marketing in 8 Weeks | Courses | April 28, 2026 | 6 min | Yes |
| 5 Essential Skills Every Digital Marketer Needs | Marketing | April 5, 2026 | 6 min | No (listing only) |
| Getting Started with KNX: A Beginner's Guide | Technology | April 1, 2026 | 8 min | No (listing only) |
| Success Stories: How Our Students Are Transforming Their Careers | Success Stories | March 28, 2026 | 10 min | No (listing only) |
| The ROI of Professional Development in 2026 | Career | March 25, 2026 | n/a | No (listing only) |

Only posts with a `slug` link through to a full article page. The rest are placeholders awaiting content.

### Blog post: What is Digital Marketing? (`/blog/what-is-digital-marketing`)

A long-form educational article covering what digital marketing is and why it matters, with a breakdown of the main channels (SEO, social media, content marketing, email, paid advertising and analytics), tips for getting started, a call-to-action block and a newsletter signup.

### Blog post: Course announcement (`/blog/digital-marketing-course-announcement`)

An announcement article for the 8-week digital marketing course. It covers a course overview, a week-by-week curriculum breakdown, benefits (certificate, lifetime access to materials, alumni community), a "who should enroll" list and a call to action with a newsletter signup.

### Team (`/team`)

A three-column grid of six profiles, each with image, name, role, bio and LinkedIn and email icon buttons, followed by a "Join Our Team" call-to-action section.

| Name | Role |
| --- | --- |
| Sarah Mitchell | Founder & CEO |
| James Rodriguez | Head of KNX Training |
| Emily Chen | Digital Marketing Lead |
| Michael Zhang | Senior KNX Consultant |
| Olivia Thompson | Social Media Strategist |
| David Anderson | Technical Director |

> The names, bios and photos are placeholder content. Replace them with your real team before launch.

### Contact (`/contact`)

Two-column layout:

- **Left**: email (`upnext29@gmail.com`), Instagram (`@up_next_platform`), office (*Available Online, Worldwide Service*) and office hours (Mon to Fri 9:00 AM to 6:00 PM, Sat 10:00 AM to 4:00 PM, Sun closed).
- **Right**: a form with **Name**, **Email**, **Phone**, **Topic** and **Message** fields. Topic options are *Course Inquiry*, *Marketing Services*, *Partnership* and *General Question*. A success state ("Message Sent!") appears after submission.

### Not Found (`*`)

A branded 404 page with a large "404", a short explanation and a *Back to Home* button.

---

## Components in Detail

### `RootLayout`

The app shell. Responsibilities:

- Renders `<Analytics />` so tracking is initialized once and page views are tracked on every navigation.
- **Sticky header** with the logo, desktop navigation and a hamburger button for mobile.
- **Skip-to-content link** (`Skip to main content`) that becomes visible on keyboard focus.
- **Animated mobile menu** using `AnimatePresence`, which closes on link click and on the **Escape** key.
- `aria-current="page"` on the active link, plus `aria-expanded` and `aria-controls` on the menu button.
- **Footer** with company blurb, email and Instagram links, quick links, a services list and a dynamic copyright year (`new Date().getFullYear()`).

### `Logo`

A pure SVG and text logo made of three overlapping triangles (lime `#dae794`, teal `#32a3a7`, deep blue `#155079`) plus a **NEXT UP** wordmark in Bebas Neue.

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `"color"`, `"white"`, `"black"` | `"color"` |
| `size` | `"sm"`, `"md"`, `"lg"` | `"md"` |
| `className` | any string | `""` |

```tsx
<Logo variant="white" size="md" className="mb-4" />
```

### `TrianglePattern`

A decorative, generative background of outlined triangles with random position, size, rotation and stroke opacity.

| Prop | Values | Default |
| --- | --- | --- |
| `color` | any CSS color | `"#155079"` |
| `opacity` | `0` to `1` | `0.1` |
| `density` | `"light"` (30), `"medium"` (50), `"dense"` (80) | `"medium"` |
| `className` | any string | `""` |

It is absolutely positioned with `pointer-events-none`, so it never blocks clicks. Place it inside a `relative overflow-hidden` parent.

> Triangle positions are generated with `Math.random()` on every render, so the pattern shifts whenever the component re-renders. This is fine as a decorative effect, but memoizing it (`useMemo`) or seeding the generator would keep it stable.

### `SEO`

Sets `document.title` and creates or updates meta tags in `<head>` on mount and whenever props change.

| Prop | Default |
| --- | --- |
| `title` | `NextUp - Digital Marketing & KNX Courses` |
| `description` | Expert-led Digital Marketing and KNX courses blurb |
| `keywords` | digital marketing, KNX training, marketing courses, ... |
| `image` | `https://nextup.com/og-image.jpg` |
| `url` | `https://nextup.com` |
| `type` | `website` |

Tags managed: `description`, `keywords`, `author`, `robots`, `viewport`, `og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:site_name`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`, `application-name`, `theme-color`, `<html lang>` and `<link rel="canonical">`.

```tsx
<SEO
  title="Upcoming Courses | NextUp"
  description="Browse our upcoming Digital Marketing and KNX courses."
  keywords="digital marketing classes, knx certification"
/>
```

### `Analytics`

Mounted once in `RootLayout`. It:

1. Injects the **GA4** `gtag.js` script and configures it when `VITE_GA_MEASUREMENT_ID` is set.
2. Injects the **GTM** snippet when `VITE_GTM_ID` is set.
3. Injects the **Meta Pixel** snippet and fires `PageView` when `VITE_META_PIXEL_ID` is set.
4. On every route change, sends a `page_view` event to GA4, a `PageView` to Meta Pixel and a `pageview` event to the GTM data layer.

Each script is guarded by a unique element ID (`ga-script`, `gtm-script`, `fb-script`) so it is never injected twice.

It also exports a helper for custom events:

```tsx
import { trackEvent } from "../components/Analytics";

trackEvent("course_click", { course: "KNX Fundamentals" });
```

`trackEvent` forwards to `gtag("event", ...)` and `fbq("track", ...)` when they exist, so it is safe to call even when no trackers are configured.

### `EmailSignup`

A reusable newsletter form.

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `"light"`, `"dark"` | `"light"` |
| `buttonText` | string | `"Subscribe"` |
| `placeholder` | string | `"Enter your email"` |

Behavior:

- Validates the address against a regular expression before submitting.
- Includes a **honeypot** field (`name="website"`) hidden from real users. If a bot fills it in, the submission is silently dropped.
- Sends a `FormData` POST with an `EMAIL` field to `VITE_MAILCHIMP_URL` using `mode: "no-cors"`.
- If no Mailchimp URL is configured, it simulates success after 800 ms for local development.
- On success, fires `newsletter_signup` (GA4) and `Lead` (Meta Pixel) events, shows a thank-you message and resets after 3 seconds.
- On failure, shows an error message that also clears after 3 seconds.
- Uses `role="status"` with `aria-live="polite"` for success messages and `aria-invalid` on the input for errors.

```tsx
<EmailSignup variant="dark" buttonText="Join the list" />
```

### `ErrorBoundary`

A class component that catches errors thrown while rendering its children. It shows a full-screen branded fallback with the error message in a collapsible `<details>` block and a **Reload Page** button.

### `ImageWithFallback`

A drop-in `<img>` replacement that listens for the `error` event. If the image fails to load, it swaps in a gray placeholder with a generic image icon and keeps the original URL in a `data-original-url` attribute for debugging.

```tsx
<ImageWithFallback src={url} alt="Descriptive alt text" className="w-full h-full object-cover" />
```

---

## Design System

### Brand colors

| Name | Hex | Usage |
| --- | --- | --- |
| **Deep Blue** (primary) | `#155079` | Headers, hero backgrounds, primary buttons, text accents |
| **Teal** (secondary) | `#32a3a7` | Secondary buttons, borders, icons, active nav state |
| **Lime** (accent) | `#dae794` | Highlights, badges, links on dark backgrounds |
| Light Blue | `#1a6a9c` | Gradient partner for Deep Blue |
| Dark Teal | `#2a8b8f` | Hover state for Teal; gradient partner |
| Dark Blue | `#0f3d5c` | Hover state for Deep Blue buttons |
| Neutral grays | Tailwind `neutral-*` | Body copy and borders |

### Typography

- **Headings (`h1` to `h6`)**: Bebas Neue, uppercase, `letter-spacing: 0.02em`. This is set globally in `theme.css`.
- **Body text**: the system UI font stack.
- **Buttons, labels, badges and nav links**: Bebas Neue, uppercase with tracking, set inline via `style={{ fontFamily: "'Bebas Neue', cursive" }}`.

### Recurring UI patterns

| Pattern | Implementation |
| --- | --- |
| Section hero | `bg-gradient-to-br from-[#155079] to-[#1a6a9c]` plus `TrianglePattern` |
| Card | `rounded-2xl`, `shadow-lg`, `border-4 border-[#32a3a7]` or `border-t-4` |
| Primary button | `bg-[#155079]` / `bg-[#32a3a7]`, white text, `rounded-lg`, uppercase Bebas Neue |
| Outline button | `border-2 border-[#dae794] text-[#dae794]` with a fill on hover |
| Badge | `rounded-full`, small uppercase Bebas Neue |
| Container | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` |
| Section spacing | `py-20` |

### Responsive breakpoints

The site follows Tailwind's default breakpoints (`sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px). Notable behavior:

- Navigation switches from hamburger to inline links at `md`.
- Card grids go 1 column to 2 (`md`) to 3 or 4 (`lg`).
- The hero splits into two columns at `lg`.
- The newsletter form stacks vertically on mobile and goes horizontal at `sm`.

### Theme tokens

`src/styles/theme.css` defines CSS variables for both light (`:root`) and dark (`.dark`) themes: `--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--accent`, `--muted`, `--destructive`, `--border`, `--input`, `--ring`, `--chart-1` to `--chart-5`, `--radius` and a full `--sidebar-*` set. These are mapped to Tailwind utilities (`bg-primary`, `text-muted-foreground`, and so on) inside `@theme inline`.

> A `.dark` palette is defined, but the site does not currently include a dark-mode toggle, and the dark values are the stock shadcn-style neutrals rather than the NextUp brand colors. If you add dark mode, tune those values to the brand.

---

## Styling Architecture

Style entry point `src/styles/index.css` imports three files in order:

```css
@import './fonts.css';     /* Bebas Neue from Google Fonts */
@import './tailwind.css';  /* Tailwind v4 + tw-animate-css */
@import './theme.css';     /* Tokens, dark variant, base typography */
```

Tailwind v4 specifics used here:

- `@import 'tailwindcss' source(none);` disables automatic source detection, and an explicit `@source '../**/*.{js,ts,jsx,tsx}';` tells Tailwind where to look for class names.
- `@custom-variant dark (&:is(.dark *));` enables class-based dark mode.
- `@theme inline { ... }` maps CSS variables to Tailwind color and radius tokens.
- `@layer base` sets default border and outline colors, body background and text color, heading fonts and base sizes for form controls.

There is no `tailwind.config.js` file, because Tailwind v4 is configured entirely in CSS.

`globals.css` exists but is currently empty and is not imported by `index.css`.

---

## Animation and Motion

Animations use the `motion` package (`import { motion } from "motion/react"`):

- **Entrance animations** on hero sections: fade in and slide up (`opacity: 0 to 1`, `y: 20 to 0`, 0.6 s).
- **Scroll-triggered reveals** using `whileInView` with `viewport={{ once: true }}`, so each element animates only the first time it enters the viewport.
- **Staggered cards** by passing `delay: index * 0.1`.
- **Side slides** (`x: -20` or `x: 20`) in two-column layouts.
- **Hover lift** on course cards (`whileHover={{ y: -4 }}`).
- **Mobile menu** height and opacity transitions through `AnimatePresence`.
- **Form success state** scale-in animation.

On the Home page, all of these respect the user's OS-level **reduced motion** preference.

---

## Accessibility

Accessibility features already present in the codebase:

- Skip-to-main-content link, visible on focus.
- Semantic landmarks: `<header>`, `<nav>`, `<main id="main-content">`, `<footer>`.
- `aria-current="page"` on active navigation links.
- `aria-label`, `aria-expanded` and `aria-controls` on the mobile menu toggle.
- Escape key closes the mobile menu.
- External links use `target="_blank"` with `rel="noopener noreferrer"` and announce "(opens in new tab)" in their label.
- Form fields have associated `<label htmlFor>` elements.
- Newsletter status messages use `role="status"` and `aria-live="polite"`.
- Decorative SVG backgrounds use `pointer-events-none`.
- Images have descriptive `alt` text.
- `prefers-reduced-motion` is honored on the Home page.
- `lang="en"` is set on the document.

**Suggested improvements:** respect reduced motion on every page, add visible focus styles to all custom buttons, mark decorative SVGs with `aria-hidden="true"`, and run an automated audit (Lighthouse or axe) before launch.

---

## SEO

### On-page

- A unique title, description and keyword set per page through `<SEO />`.
- Open Graph and Twitter Card metadata for rich social previews.
- Canonical URL tag.
- JSON-LD `ItemList` of `Course` entries on the Home page.
- Semantic heading hierarchy (`h1` once per page).

### Files in `public/`

- **`robots.txt`**: allows all crawlers and points to `https://nextup.com/sitemap.xml`.
- **`sitemap.xml`**: lists the home, about, courses, blog, both blog posts, team and contact pages with change frequencies and priorities.

### Pre-launch SEO checklist

- [ ] Replace every `https://nextup.com` reference with your real domain (`SEO.tsx`, `robots.txt`, `sitemap.xml`).
- [ ] Add a real Open Graph image (1200x630) at the URL referenced by `SEO.tsx` (default `/og-image.jpg`).
- [ ] Add a favicon and `apple-touch-icon` to `public/` and reference them in `index.html`.
- [ ] Update `lastmod` values in the sitemap, or generate it at build time.
- [ ] Add new blog posts to the sitemap as you publish them.
- [ ] Consider prerendering or SSR (see below).

### SPA caveat

Because this is a client-rendered SPA, meta tags are set by JavaScript after the page loads. Google generally handles this, but many social crawlers (Facebook, LinkedIn, Slack, X) **do not execute JavaScript** and will only see the static tags in `index.html`. If rich link previews matter to you, consider static prerendering (for example with `vite-plugin-ssg` or `react-snap`) or migrating to a framework with SSR/SSG.

---

## Analytics and Tracking

Three trackers are supported, all opt-in:

| Tracker | Env var | What is sent |
| --- | --- | --- |
| Google Analytics 4 | `VITE_GA_MEASUREMENT_ID` | Config on load, `page_view` on route change, `newsletter_signup` |
| Google Tag Manager | `VITE_GTM_ID` | GTM container, `pageview` data layer events |
| Meta Pixel | `VITE_META_PIXEL_ID` | `PageView` on load and route change, `Lead` on newsletter signup |

### Setup

1. Create the property or container in the relevant platform.
2. Copy the ID into your `.env` (or into your hosting provider's environment settings).
3. Rebuild, since Vite inlines env vars at build time.
4. Verify with Google Tag Assistant, GA4 DebugView or the Meta Pixel Helper extension.

### Tip: avoid double counting

If you load GA4 **through GTM**, leave `VITE_GA_MEASUREMENT_ID` empty so page views are not counted twice.

### Privacy and consent

The current implementation loads trackers as soon as an ID is configured, with no consent step. Depending on your audience (for example the EU/UK under GDPR/ePrivacy, or California under CCPA), you may need a **cookie consent banner** and to delay loading trackers until consent is given. You should also publish a privacy policy page.

---

## Newsletter Signup

The `EmailSignup` component posts to a Mailchimp form endpoint.

### Getting your Mailchimp URL

1. In Mailchimp, go to **Audience > Signup forms > Embedded forms**.
2. Copy the `action` URL from the generated HTML form. It looks like `https://yourdomain.us1.list-manage.com/subscribe/post?u=XXXX&id=YYYY`.
3. Set it as `VITE_MAILCHIMP_URL` in your `.env`.

### Notes

- The request uses `mode: "no-cors"`, so the browser can send the request but cannot read the response. The UI therefore shows "success" whenever the request does not throw, even if Mailchimp rejected the address (for example a duplicate or a blocked domain).
- The form field name is `EMAIL`, which is Mailchimp's default merge tag.
- For stricter confirmation and error handling, route signups through a small backend or serverless function that calls the Mailchimp API and returns a readable result.

---

## Contact Form

The contact form on `/contact` collects name, email, phone, topic and message, and shows a success screen after submission.

> **Important:** in its current form the handler only runs `console.log("Form submitted:", formData)` and displays the success state. **Messages are not actually delivered anywhere.** Before going live, connect it to a real backend or form service.

### Options for wiring it up

| Option | Effort | Notes |
| --- | --- | --- |
| [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), [Getform](https://getform.io) | Low | POST the form to a hosted endpoint; no server needed |
| Netlify Forms / Vercel serverless function | Low to medium | Good if you already host there |
| Own API (Node, Python, etc.) | Medium | Full control; add rate limiting and validation |
| EmailJS | Low | Sends email directly from the browser |

Example replacement for `handleSubmit` using a hosted endpoint:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const res = await fetch("https://your-form-endpoint.example/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (!res.ok) throw new Error("Request failed");
    setSubmitted(true);
  } catch {
    // show an error state to the user
  }
};
```

Also consider adding a honeypot field, as `EmailSignup` does, and a visible error state.

---

## Build and Performance

### Production build configuration

From `vite.config.ts`:

```ts
build: {
  sourcemap: true,
  rollupOptions: {
    output: {
      manualChunks: {
        vendor: ["react", "react-dom", "react-router"],
        motion: ["motion"],
        icons: ["lucide-react"],
      },
    },
  },
},
```

- **Vendor chunk** keeps React and the router in a long-lived, cacheable bundle.
- **Motion chunk** and **icons chunk** are split out so they cache independently.
- **Source maps** are generated for easier debugging in production. Remove or set `sourcemap: false` if you do not want them public.

### Performance practices already in place

- Hero image is eagerly loaded, with explicit dimensions.
- Below-the-fold images use `loading="lazy"` where applied.
- `preconnect` hints for Google Fonts in `index.html`.
- `display=swap` on the Bebas Neue font request to avoid invisible text.
- `once: true` on scroll animations to avoid re-running them.

### Performance ideas

- Add `loading="lazy"` and `width`/`height` to remaining images (About, Courses, Team, Blog).
- Self-host the font and images, or serve Unsplash images at smaller sizes for thumbnails.
- Add route-level code splitting with `React.lazy` or React Router's lazy route loading. `App.tsx` already wraps the router in `<Suspense>`, so the groundwork is in place.
- Memoize `TrianglePattern` to avoid regenerating random shapes on re-render.
- Run Lighthouse and aim for green Core Web Vitals scores.

---

## Deployment

The build output is a static site (`dist/`), so it can be hosted almost anywhere. Because the app uses **client-side routing with clean URLs** (`createBrowserRouter`), your host must be configured to serve `index.html` for unknown paths, otherwise refreshing `/about` returns a 404.

### Vercel

1. Import the repository in Vercel.
2. Framework preset: **Vite**. Build command: `pnpm build`. Output directory: `dist`.
3. Add environment variables in **Project Settings > Environment Variables**.
4. Add a `vercel.json` for SPA fallback:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

### Netlify

1. Build command: `pnpm build`. Publish directory: `dist`.
2. Add a `public/_redirects` file containing:

```
/*    /index.html   200
```

### Cloudflare Pages

1. Build command: `pnpm build`. Output directory: `dist`.
2. Cloudflare Pages serves `index.html` for unknown routes by default for SPAs when there is no top-level `404.html`.

### GitHub Pages

GitHub Pages does not natively support SPA fallbacks. Either copy `index.html` to `404.html` after building, or switch to hash-based routing. If you deploy under a sub-path (`https://user.github.io/repo/`), set `base: "/repo/"` in `vite.config.ts` and a matching `basename` in the router. The current config uses `base: "/"`.

### Nginx

```nginx
server {
  listen 80;
  server_name nextup.com;
  root /var/www/nextup/dist;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location ~* \.(js|css|png|jpg|jpeg|gif|svg|woff2?)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
}
```

### Docker (example)

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

### Pre-deployment checklist

- [ ] `pnpm type-check`, `pnpm lint` and `pnpm build` all pass.
- [ ] Environment variables set in the hosting dashboard.
- [ ] SPA fallback configured on the host.
- [ ] Domain URLs updated in `SEO.tsx`, `robots.txt` and `sitemap.xml`.
- [ ] Contact form connected to a real endpoint.
- [ ] Mailchimp URL configured and tested.
- [ ] Placeholder team members, images and statistics replaced with real ones.
- [ ] Favicon and social share image added.
- [ ] Privacy policy and cookie consent in place if using trackers.
- [ ] HTTPS enabled.

---

## Content Management Guide

There is no CMS. All content lives in the React source files. This section explains where to change things.

### Update a course

Edit the `courses` array at the top of `CoursesPage` in `src/app/pages/CoursesPage.tsx`:

```tsx
{
  title: "Advanced Digital Marketing",
  category: "Marketing",
  description: "Master SEO, social media marketing, content strategy, and analytics to drive business growth.",
  duration: "8 weeks",
  level: "Intermediate",
  startDate: "May 15, 2026",
  image: "https://...",
  highlights: ["SEO Strategy", "Social Media Marketing", "Content Creation", "Analytics & ROI"],
}
```

The Home page has its **own** short list of preview courses and a `courseStructuredData` object for JSON-LD, so if you rename or change a course, update those too.

### Update team members

Edit the `team` array in `src/app/pages/TeamPage.tsx` (`name`, `role`, `bio`, `image`). The LinkedIn and email buttons are currently plain buttons without links. Turn them into `<a href>` elements with real URLs.

### Add a blog post

1. Create `src/app/pages/BlogPostMyTopic.tsx`. Copy one of the existing posts as a starting template.
2. Register the route in `routes.tsx`, for example `blog/my-topic`.
3. Add an entry to the `posts` array in `BlogPage.tsx` with a matching `slug`: `{ title, excerpt, date, category, image, readTime, slug: "my-topic" }`.
4. Add the URL to `public/sitemap.xml`.

### Change contact details

Contact information appears in two places: `RootLayout.tsx` (footer) and `ContactPage.tsx`. Update both. Current values are `upnext29@gmail.com` and `@up_next_platform` on Instagram.

### Change statistics and claims

Marketing claims such as "500+ Students Trained", "50+ Companies Served", "15+ Expert Instructors" and "95% Satisfaction Rate" (About page) and "Join 500+ professionals" (Home page SEO description) are hard-coded. Make sure they reflect reality before publishing.

### Change brand colors

Brand hex values are used inline across many files (for example `#155079`, `#32a3a7`, `#dae794`). To rebrand quickly, update `--primary`, `--secondary` and `--accent` in `theme.css`, then search the codebase for the old hex values. A worthwhile refactor is replacing the inline hex values with the semantic Tailwind tokens (`bg-primary`, `text-secondary`, `bg-accent`) that already exist in `@theme inline`.

### Change images

All images are remote Unsplash URLs. For production, download or replace them with your own, place them under `src/assets/` or `public/images/`, and reference them accordingly. Local assets load faster and do not depend on a third party.

---

## Code Quality

### TypeScript

`tsconfig.json` enables `strict` mode, `noFallthroughCasesInSwitch`, `isolatedModules` and `forceConsistentCasingInFileNames`. It targets ES2022 with `moduleResolution: "bundler"` and `jsx: "react-jsx"`. Run:

```bash
pnpm type-check
```

### Linting

`eslint.config.js` uses the flat config format with `@eslint/js` recommended rules and `typescript-eslint` recommended rules for all `.ts` and `.tsx` files, with browser globals. The `dist` folder is ignored.

```bash
pnpm lint
```

### Conventions observed in the codebase

- Components and pages use **named exports** (`export function HomePage()`), except `App` which is the default export.
- One component per file, named after the file.
- Props are typed with `interface`s.
- Styling is done with Tailwind utility classes in JSX.
- Page-level data is declared as local constants.

### Suggested additions

- Prettier (with `prettier-plugin-tailwindcss`) for consistent formatting.
- Husky + lint-staged to run lint and type-check before commits.
- Vitest and React Testing Library for unit tests.
- Playwright for end-to-end tests of navigation, the contact form and newsletter signup.
- A CI workflow (GitHub Actions) to run `type-check`, `lint` and `build` on every pull request.

---

## Known Limitations and Roadmap

### Known limitations

| Area | Limitation |
| --- | --- |
| Contact form | Only logs to the console; no message is sent |
| Newsletter | `no-cors` mode means the UI cannot detect Mailchimp errors |
| Social previews | Meta tags are injected client-side, so non-JS crawlers see only the static `index.html` tags |
| `VITE_SITE_URL` | Declared in `.env.example` but not yet used; `SEO.tsx` hard-codes `https://nextup.com` |
| `theme-color` | `index.html` uses `#155079`, but `SEO.tsx` overwrites it with `#171717` at runtime |
| Blog | Four of six listed posts have no article page yet |
| Team | Placeholder names and bios; LinkedIn and email buttons have no links |
| Images | Remote Unsplash URLs; several images are reused across pages |
| Content duplication | Course data is duplicated between `HomePage` and `CoursesPage` |
| Course CTAs | Courses have no enrollment or checkout flow |
| Dates | Course start dates and blog dates are hard-coded and will go stale |
| Sitemap | Static; must be updated by hand |
| Dark mode | Tokens defined but no toggle and no brand-tuned palette |
| Tests | No automated tests included |
| i18n | English only |
| Consent | No cookie consent management |
| Pattern stability | `TrianglePattern` re-randomizes on every render |

### Roadmap ideas

- [ ] Connect the contact form to a real email or form service.
- [ ] Move course, team and blog data into shared data files (or a headless CMS such as Sanity, Contentful or Strapi) and render from them.
- [ ] Generate blog pages from Markdown/MDX.
- [ ] Add enrollment: course detail pages, a registration form, and optional online payments.
- [ ] Add static prerendering or SSR for better SEO and link previews.
- [ ] Wire `VITE_SITE_URL` into the SEO component and sitemap generation.
- [ ] Add a cookie consent banner and privacy policy.
- [ ] Add testimonials and student success stories.
- [ ] Add a dark mode toggle with a brand-tuned dark palette.
- [ ] Add Arabic (RTL) or other language support if targeting additional markets.
- [ ] Add automated tests and a CI pipeline.
- [ ] Add a course search and filter by category and level.
- [ ] Add RSS for the blog.

---

## Troubleshooting

**`pnpm: command not found`**
Install it with `npm install -g pnpm`, or enable Corepack with `corepack enable`.

**Blank page after deploy; refreshing a route shows 404**
Your host is not serving `index.html` for unknown paths. Add the SPA fallback for your provider (see [Deployment](#deployment)).

**Analytics not firing**
Check that the env var is set at **build time** (not just at runtime), that an ad blocker is not stopping the request, and look for `Analytics init error:` in the console.

**Newsletter says "Thank you" but nobody shows up in Mailchimp**
Because of `mode: "no-cors"`, the app cannot see Mailchimp's response. Verify the form `action` URL, check for double opt-in settings, and test with the browser's network tab.

**Images are broken**
Remote Unsplash links may expire or be blocked. The `ImageWithFallback` component will show a placeholder. Replace with local images for reliability.

**Tailwind classes are not applying**
Tailwind v4 is configured with `source(none)` and an explicit `@source` glob in `src/styles/tailwind.css`. New files outside `src/` will not be scanned. Keep components inside `src/`, or extend the `@source` path.

**`Cannot find module 'figma:asset/...'`**
Create `src/assets/` and place the referenced file there. The Vite plugin resolves `figma:asset/<name>` to `src/assets/<name>`.

**Type errors for `import.meta.env`**
Make sure `src/vite-env.d.ts` exists (it does) and that new env vars are prefixed with `VITE_`. To get typed env vars, extend `ImportMetaEnv` in that file.

**Port 5173 already in use**
Run `pnpm dev --port 3000`, or stop the other process.

**Fonts look wrong**
Confirm the Google Fonts request is not blocked. Bebas Neue has fallbacks to `cursive`, so headings will look different if it fails to load.

---

## Contributing

Contributions are welcome.

1. **Fork** the repository and create a feature branch:
   ```bash
   git checkout -b feature/my-improvement
   ```
2. **Make your changes**, following the conventions in [Code Quality](#code-quality).
3. **Verify** everything passes:
   ```bash
   pnpm type-check && pnpm lint && pnpm build
   ```
4. **Commit** with a clear message (for example `feat: add course detail page`).
5. **Push** and open a **pull request** describing what changed and why, with screenshots for UI changes.

### Guidelines

- Keep pages and components focused and typed.
- Reuse existing components (`SEO`, `TrianglePattern`, `EmailSignup`, `ImageWithFallback`) instead of duplicating logic.
- Preserve accessibility features (labels, aria attributes, keyboard support, reduced motion).
- Do not commit `.env` files or secrets.
- Add new routes to `public/sitemap.xml`.

---

## FAQ

**Is there a backend?**
No. This is a static front-end. Newsletter signups go directly to Mailchimp, and the contact form currently has no backend.

**Do I need all the environment variables?**
No. All are optional, and the site works without any of them.

**Can I use npm or yarn instead of pnpm?**
Yes, but pnpm is recommended because `pnpm-lock.yaml` pins exact versions. If you switch, delete the lockfile you are not using.

**Why does the project name say `@figma/my-make-file`?**
It was generated by Figma Make. You can rename the `name` field in `package.json` to `nextup` or similar.

**Why are there no Tailwind or PostCSS config files?**
Tailwind CSS v4 is configured in CSS (`src/styles/*.css`) and loaded through the `@tailwindcss/vite` plugin.

**How do I add a new course?**
Add an object to the `courses` array in `CoursesPage.tsx`. See [Content Management Guide](#content-management-guide).

**How do I turn on dark mode?**
Add the `dark` class to `<html>` (or a wrapper). The tokens exist, but there is no toggle yet and the palette would need tuning for the brand.

**What is KNX?**
KNX is an open, internationally standardized protocol (ISO/IEC 14543-3) for home and building automation, covering lighting, shutters, HVAC, security and energy management. The NextUp KNX courses teach its fundamentals and advanced programming.

---

## Contact

| Channel | Details |
| --- | --- |
| Email | [upnext29@gmail.com](mailto:upnext29@gmail.com) |
| Instagram | [@up_next_platform](https://instagram.com/up_next_platform) |
| Location | Available online, worldwide service |
| Hours | Mon to Fri 9:00 AM to 6:00 PM, Sat 10:00 AM to 4:00 PM, Sun closed |

---

## License

No license file is included in this repository, and `package.json` marks the project as `"private": true`. All rights are reserved by the project owner unless a license is added. If you intend to open-source the project, add a `LICENSE` file (for example MIT) and update this section.

Third-party content note: the images referenced in the site are loaded from [Unsplash](https://unsplash.com) and are subject to the Unsplash License. Fonts are loaded from Google Fonts (Bebas Neue, SIL Open Font License).

---

<div align="center">

**NextUp**: *Level up your digital future.*

Built with React, TypeScript, Vite, Tailwind CSS and a lot of triangles.

</div>
