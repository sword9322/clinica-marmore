# Clínica do Mármore — Luxury Website Redesign

Complete redesign of the Clínica do Mármore website as a premium European luxury brand.

## Quick Start

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- **Next.js 16** (App Router, Server Components)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** (scroll reveals, transitions)
- **Radix UI** + custom shadcn-style components
- **React Hook Form** + **Zod** (contact form)
- **next-themes** (optional dark mode)

## Project Structure

```
web/
├── public/images/          # Brand & project photography
├── src/
│   ├── app/                # Pages (App Router)
│   ├── components/
│   │   ├── layout/         # Header, Footer
│   │   ├── sections/       # Page sections
│   │   ├── shared/         # Reveal, SectionHeader
│   │   └── ui/             # Button, Accordion
│   ├── data/               # Content layer (CMS-ready)
│   └── lib/                # Utilities
└── docs/                   # UX strategy & design system
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, projects, stones, services, process, testimonials, CTA |
| `/empresa` | About — story, values, process, timeline, gallery |
| `/projetos` | Portfolio — masonry grid with category filters |
| `/projetos/[slug]` | Project detail — gallery, materials, services |
| `/produtos` | Products — premium catalog with search & filters |
| `/produtos/[slug]` | Product detail — specs, related products |
| `/tratamentos` | Treatments — editorial sections with accordions |
| `/pedras` | Stone types overview |
| `/pedras/[slug]` | Stone detail — characteristics, products, gallery |
| `/contacto` | Contact — map, form, office info, WhatsApp |

## Design System

### Colors
- **Primary:** Stone White `#FAF8F5`, Warm White, Travertine, Soft Sand
- **Secondary:** Charcoal `#2C2C2E`, Dark Graphite, Natural Black
- **Accent:** Brass `#B8956A`, Bronze, Stone Grey

### Typography
- **Font:** Manrope (Google Fonts)
- **Display headings:** 2.5rem–5rem, weight 300, tight tracking
- **Labels:** Uppercase, 0.2em letter-spacing, brass color

### Components
- Glass panels with backdrop blur
- Rounded corners (1–2rem)
- Soft shadows, image zoom on hover
- Staggered scroll reveals

## SEO

- Semantic HTML5 structure
- Schema.org LocalBusiness JSON-LD
- Open Graph metadata per page
- Dynamic sitemap.xml and robots.txt
- Optimized headings and internal linking

## WooCommerce Integration

The product catalog is currently powered by a static data layer (`src/data/products.ts`) with a premium UI designed to replace default WooCommerce templates.

**To connect WooCommerce:**
1. Use WooCommerce REST API or WPGraphQL
2. Map product fields to the existing `Product` interface
3. Replace static imports with API calls in Server Components
4. Style cart/checkout with the same design tokens

## CMS Recommendations

| Option | Best For |
|--------|----------|
| **Sanity** | Rich editorial content, treatments, projects |
| **Contentful** | Enterprise, multi-locale |
| **WordPress + WPGraphQL** | Existing WooCommerce integration |
| **Payload CMS** | Self-hosted, TypeScript-native |

## Deployment

### Vercel (Recommended)

```bash
cd web
npx vercel
```

### Docker

```bash
docker build -t clinica-marmore .
docker run -p 3000:3000 clinica-marmore
```

### Environment Variables

```env
NEXT_PUBLIC_SITE_URL=https://clinicadomarmore.pt
# WooCommerce (optional)
WOOCOMMERCE_URL=
WOOCOMMERCE_KEY=
WOOCOMMERCE_SECRET=
```

## Performance Targets

- Lighthouse Performance: 95+
- Image optimization via Next/Image (AVIF/WebP)
- Server Components for static content
- Lazy loading for below-fold images
- Font display: swap

## License

Proprietary — Clínica do Mármore © 2026
