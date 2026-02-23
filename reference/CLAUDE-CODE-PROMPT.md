Read the file "kanna-complete-site-specification.docx" in this directory. It contains the complete website specification for Kanna Spatial — a spatial technology and building performance consultancy.

Build the entire website from this specification. Here are the key requirements:

## Stack
- **Astro** (latest stable) as the framework
- **Tailwind CSS** for styling
- **Deployed on Vercel** (add vercel adapter)
- **Google Fonts**: Instrument Serif + DM Sans

## Design System (CRITICAL — follow exactly)
- Background: #FAFAF8 (off-white)
- Primary dark: #1A1A2E
- Teal accent (Digital Capture pillar): #0F7173
- Teal light: #D6F0F0
- Terracotta accent (Building Performance pillar): #E07A5F
- Terracotta light: #FDF0EC
- Headings: Instrument Serif (serif), italic for emphasis words
- Body: DM Sans (sans-serif), weight 300 for body, 500-600 for UI
- The design should feel like a premium architectural studio website — light, clean, spacious, confident. NOT a generic template.

## Pages to Build
1. **Homepage** (/) — Hero with "See Buildings Differently", two service pillar cards, why Kanna section, case studies preview, how it works, sectors grid, CTA banner
2. **Digital Capture** (/digital-capture) — Teal-themed service page with 6 service cards, equipment section, use cases
3. **Building Performance** (/building-performance) — Terracotta-themed service page with 6 service cards, performance gap stats, standards strip
4. **Case Studies** (/case-studies) — Filterable grid with 3 placeholder case studies, individual case study template
5. **About** (/about) — Founder story, credentials grid, values
6. **Contact** (/contact) — Split layout: form (left) + contact info (right) with Calendly placeholder
7. **Blog** (/blog) — Card grid index page, individual post template using Astro content collections

## SEO Landing Pages
8. /3d-scanning-scotland
9. /airtightness-testing-glasgow
10. /drone-thermography
11. /matterport-3d-tours
12. /scan-to-bim

## Global Components
- **Nav**: Fixed top, transparent → frosted glass on scroll, "Kanna" in Instrument Serif + "Spatial" label in teal
- **Footer**: Dark (#151525), 4-column layout
- **CTA Banner**: Reusable dark section with headline + two buttons

## Content Collections
Set up Astro content collections for:
- Blog posts (markdown with frontmatter: title, description, date, category, image, tags)
- Case studies (markdown with frontmatter: title, client, location, services, category, image, stats)

## Forms
Use Formspree or a simple mailto fallback for the contact form.

## Important Notes
- All copy is in the specification document — use it word for word
- Use placeholder image divs with subtle gradient backgrounds (matching pillar colours) where images would go
- Add proper SEO meta tags, Open Graph tags, and structured data (LocalBusiness schema on homepage)
- Generate a sitemap via @astrojs/sitemap
- Ensure PageSpeed score targets 95+ (optimise fonts, use display:swap)
- Make everything fully responsive (mobile-first)
- Add smooth scroll-triggered animations using CSS (intersection observer for fade-ins)

Build the complete project, make sure it runs with `npm run dev`, and ensure it's ready to deploy to Vercel.
