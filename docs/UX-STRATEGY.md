# UX Strategy & Information Architecture

## Brand Positioning

Clínica do Mármore competes with Salvatori, Antolini, Lithos Design — not construction or cleaning companies. The website must communicate **craftsmanship, precision, and luxury** through visual storytelling.

## Target Audiences

1. **Luxury homeowners** — emotional, aspirational content
2. **Architects & interior designers** — technical credibility, portfolio
3. **Commercial clients** (hotels, banks, offices) — trust, scale, process
4. **Product buyers** — premium e-commerce experience

## Information Architecture

```
Home
├── Empresa (About)
│   ├── História
│   ├── Valores
│   ├── Processo
│   └── Timeline
├── Projetos (Portfolio)
│   └── [Project Detail]
├── Pedras (Stone Types)
│   └── [Stone Detail]
├── Tratamentos (Services)
│   ├── Lavagem
│   ├── Impermeabilização
│   ├── Polimento
│   ├── Recuperação
│   └── Manutenção
├── Produtos (Shop)
│   └── [Product Detail]
└── Contacto
```

## UX Principles

1. **Photography first** — text supports images, never the reverse
2. **Progressive disclosure** — accordions for technical details
3. **Editorial pacing** — generous whitespace, large typography
4. **Conversion paths** — "Orçamento Grátis" CTA on every service page
5. **Mobile-first** — sticky filters, full-screen hero, touch-friendly

## Wireframe Summary

### Home
- Fullscreen hero with cinematic photography
- Featured projects (3-column grid)
- Stone categories (visual cards)
- Services list (editorial index style)
- Process (5-step dark section)
- Why us + stats
- Before/After comparison
- Testimonials (3 cards)
- Partners strip
- Featured products
- CTA banner

### Treatments
- Hero intro
- Alternating image/text sections per treatment
- Benefits, process timeline, FAQ accordion
- CTA per section

### Products
- Sticky sidebar filters (desktop)
- Premium product cards (no WooCommerce grid)
- Search + category filters
- Product detail with specs table

### Projects
- Masonry grid with category pills
- Project detail with hero, gallery, sidebar info

## Conversion Strategy

| Touchpoint | Action |
|------------|--------|
| Hero | Ver Projetos / Orçamento Grátis |
| Service sections | Pedir orçamento |
| Product pages | Adicionar ao carrinho / Pedir informação |
| Contact | Form + WhatsApp + Map |
| Footer | Phone, email, address |

## Accessibility

- Semantic landmarks (header, main, footer, nav)
- Focus rings on interactive elements
- Alt text on all images
- Form labels and error messages
- Sufficient color contrast (WCAG AA)

## Animation Guidelines

- Fade-up reveals on scroll (Framer Motion)
- Image zoom on hover (CSS transform)
- Staggered children in grids
- No excessive parallax or motion
- Respect `prefers-reduced-motion`
