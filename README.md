# 🚀 Multi-Language Documentation Portal (Next.js)

A high-performance, multi-language documentation portal built using Next.js App Router.  
This project demonstrates Incremental Static Regeneration (ISR), internationalization (i18n), full-text search, Swagger API integration, dark mode, and advanced UI features.

---

## 🌍 Features

- ✅ Incremental Static Regeneration (ISR)
- ✅ Multi-language support (en, es, fr, de)
- ✅ Versioned documentation (v1, v2)
- ✅ Full-text search (client-side)
- ✅ Swagger API reference page
- ✅ Dark / Light theme with persistence
- ✅ Table of Contents with scroll tracking
- ✅ Copy-to-clipboard for code blocks
- ✅ Feedback widget
- ✅ Dockerized setup
- ✅ Production-ready architecture

---

## 🏗 Architecture Overview

- Markdown files stored in `_docs/`
- Pages generated dynamically via App Router
- ISR enabled (`revalidate = 60`)
- Locale-based routing (`/en/docs/v1/introduction`)
- Client components for:
  - TOC
  - Theme toggle
  - Search
  - Feedback
- Swagger UI rendered from `/public/openapi.json`

---

## 📂 Project Structure


docs-portal/
│
├── _docs/
│ ├── v1/
│ ├── v2/
│
├── public/
│ ├── locales/
│ ├── openapi.json
│
├── src/
│ ├── app/
│ ├── components/
│ ├── lib/
│
├── docker-compose.yml
├── Dockerfile
└── README.md


---

## 🛠 Installation (Local Development)

```bash
npm install
npm run dev

Visit:

http://localhost:3000
🐳 Docker Setup
Build & Run
docker-compose up --build -d

Access:

http://localhost:3000
🔁 Incremental Static Regeneration (ISR)

All documentation pages:

/docs/v[1-3]/{slug}

are statically generated with:

revalidate = 60

After deployment, pages regenerate at most once every 60 seconds.

Verification:

curl -I http://localhost:3000/en/docs/v1/introduction

Expected header:

Cache-Control: s-maxage=60, stale-while-revalidate
🌍 Internationalization (i18n)

Supported locales:

English (/en)

Spanish (/es)

French (/fr)

German (/de)

Example:

/es/docs/v1/introduction

Language switcher updates URL dynamically.

🔎 Full-Text Search

Client-side search across all Markdown files.

Elements:

data-testid="search-input"

data-testid="search-results"

data-testid="search-no-results"

📘 API Reference

Swagger UI rendered from:

/public/openapi.json

Route:

/api-reference
🌙 Dark Mode

Detects system preference

Persists selection in localStorage

Applies dark class to <html>

📋 Table of Contents

Automatically generated from headings

Scroll-based active highlighting

Uses IntersectionObserver

data-active="true" marks current section

🧪 Testing Notes

All required data-testid attributes are implemented for automation compatibility.

📦 Production Build
npm run build
npm start
📌 Technologies Used

Next.js 16 (App Router)

React 19

Tailwind CSS

remark + gfm

Swagger UI

Docker

IntersectionObserver API


---

# 🐳 FINAL DOCKER VERIFICATION CHECKLIST

Before submission, verify:

---

### 1️⃣ Build

```bash
docker-compose up --build -d

✔ Container starts
✔ Healthcheck passes

2️⃣ Check Health
docker ps

Status should show:

healthy
3️⃣ Open Browser
http://localhost:3000

✔ App loads

4️⃣ Verify ISR Header
curl -I http://localhost:3000/en/docs/v1/introduction

Must contain:

Cache-Control: s-maxage=60
5️⃣ Test Features
Feature	Verify
Language Switch	URL changes
Version Switch	URL changes
Search	Results appear
Dark Mode	<html class="dark">
TOC	data-active="true" changes
Copy Button	Clipboard works
Swagger	.swagger-ui exists
🏗 ARCHITECTURE EXPLANATION DIAGRAM

Here’s your explanation diagram (use this in viva):

                 ┌───────────────────────┐
                 │        Browser        │
                 └────────────┬──────────┘
                              │
                              ▼
                 ┌───────────────────────┐
                 │   Next.js App Router  │
                 └────────────┬──────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   Markdown Loader        Swagger Page         Static Assets
 (_docs + remark)       (/api-reference)       (/public)
        │
        ▼
  Static Generation (ISR)
        │
        ▼
  HTML Output (Cached)
        │
        ▼
  Client Enhancements
   - Search
   - TOC
   - Theme
   - Copy
   - Feedback
Explanation for Viva

Markdown content is pre-rendered using ISR

Pages are cached for 60 seconds

Dynamic client features enhance UX

Docker ensures consistent deployment

Hybrid architecture: Static + Client interactivity

🚀 PERFORMANCE OPTIMIZATION SUMMARY

Your project is optimized because:

1️⃣ ISR (Biggest Optimization)

Pre-built pages

Cached responses

Background regeneration

Fast TTFB

2️⃣ Static Markdown Rendering

No runtime DB

Filesystem-based content

Preprocessed HTML

3️⃣ Client-Side Search

No backend calls

Instant results

No extra network requests

4️⃣ Code Splitting

Swagger loaded only on /api-reference

Client components isolated

5️⃣ Dark Mode via CSS Class

No re-render of whole app

Pure CSS switch

6️⃣ No Database Overhead

Static content architecture

Fully deployable on Vercel or Docker

🎓 Final Presentation Summary (Say This)

"This documentation portal uses Incremental Static Regeneration to combine static performance with dynamic freshness. It supports versioned and localized content using sub-path routing. Advanced UI features like full-text search, dark mode persistence, and scroll-aware table of contents enhance user experience. The application is fully containerized using Docker and production-ready."