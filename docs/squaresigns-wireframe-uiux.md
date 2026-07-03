# Square Signs — Wireframe & UI/UX Scrape

> Source: [squaresigns.com](https://www.squaresigns.com)  
> Scraped: July 2, 2026  
> Stack: React SSR, styled-components, Tailwind CSS v4, custom 24-column grid, Inter font

---

## 1. Site Overview

**Square Signs** is a B2B/B2C e-commerce platform for custom sign printing. The core value proposition is a **3-step flow**: choose product → design online (or upload) → order with shipping across US/Canada.

| Attribute | Value |
|-----------|-------|
| Primary CTA | "Design Now" / "Choose Your Sign" |
| Secondary CTA | "Get a Quote" (corporate) |
| Trust signals | Trustpilot 4.7★ (3,947 reviews), INC 5000 badge, brand logos (Facebook, Pepsi, Amazon, Google, Pixar, Adobe) |
| Promotions | Free shipping $99+, 10% off first order, product-level discount badges |
| Support | +1 (844) 833-4455, Mon–Fri 7:00 AM–3:30 PM PST |

---

## 2. Information Architecture

```
squaresigns.com
├── Home (/)
├── Products (/product/*, /category/*, /custom-signs/)
├── Design Tool (/designer/)
├── Templates (/templates/)
├── Resources
│   ├── Blog
│   ├── Help Center / FAQ
│   └── Design Tool docs
├── Corporate
│   ├── Get a Quote
│   ├── Corporate Offers
│   └── Affiliate / Referral
├── Account
│   ├── Sign In
│   ├── My Projects
│   └── Cart / Checkout
└── Company
    ├── About Us
    ├── Contact Us
    └── Terms, Shipping, Returns
```

### Top Navigation (Mega Menu)

| Column | Categories |
|--------|-----------|
| **Signs & Banners** | Plastic Signs, Metal Signs, Custom Banners, Custom Flags, Accessories |
| **Adhesives & Clings** | Stickers/Magnets/Clings, Fleet Branding, Custom Decals, Vinyl Lettering |
| **Business Signs** | Banners With Stands, SEG Products, Real Estate, Sandwich Boards, Yard Signs, Table Throws, Tents |
| **Stationery, Photo & Decor** | Business Cards, Custom Stationery, Custom Wall Art, Canvas Prints |
| **Event Displays** | Event Banners, Trade Show Signs, Tabletop Signs, Pedestal Signs |
| **Industries & Occasions** | Signs by Industry, Holiday Signage, Signs by Occasion |
| **Design Templates** | Business, Decoration, Event, Law/Safety/Political, Informative, Holiday, Real Estate, Education, Church, Stationery |
| **Resources** | All Products, Blog, Design Tool, Affiliate, Get a Quote, Referral, About, Contact, Help Center |

---

## 3. Global Layout Wireframe

### 3.1 Desktop (≥1200px)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PROMO BAR (rotating)                                                        │
│  "FREE SHIPPING ON ORDERS OVER $99"  |  "10% OFF YOUR FIRST ORDER"         │
├─────────────────────────────────────────────────────────────────────────────┤
│ HEADER                                                                      │
│  [Logo]  Deals | Signs&Banners▾ | Adhesives▾ | Business▾ | ... | Resources▾ │
│          Need Help? +1(844)833-4455                                         │
│          [Design Online] [My Projects] [Sign In] [🔍] [Cart(0)]             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                         MAIN CONTENT AREA                                   │
│                    (max-width container, 24-col grid)                       │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                      │
│  [INC5000 badge]  |  Pages links  |  Payment icons  |  Trust badges        │
│  Address, phone, email  |  Social icons (FB, IG, Trustpilot, LI, Pin, YT, X)│
│  © 2026 Square Signs LLC                                                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Mobile (≤768px)

```
┌──────────────────────────┐
│ PROMO BAR (65px height)  │
├──────────────────────────┤
│ [☰] [Logo]  [🔍][Cart]   │
├──────────────────────────┤
│ MAIN CONTENT (stacked)   │
├──────────────────────────┤
│ STICKY BOTTOM NAV (70px) │
└──────────────────────────┘
```

**Header CSS variables:**
- `--header-content-height`: 40px (desktop) → 50px (mobile)
- `--header-bottom-nav-height`: 29–58px
- `--checkout-header-height`: 74px
- `--promotion-header-height`: 65px (mobile)

---

## 4. Homepage Wireframe

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ HERO                                                                        │
│  H1: "Make and Print Your Custom Sign Online with Square Signs"             │
│  Sub: "Your one-stop-shop for all your sign printing needs."                │
│  [Choose Your Sign]  [Design Now]                                           │
│  Trustpilot: Excellent 4.7 / 5 (3,947 reviews)                            │
│  Pills: Images & Templates | AI Design Tool | Dedicated Support             │
├─────────────────────────────────────────────────────────────────────────────┤
│ TOP CATEGORIES (3×3 or 4×2 card grid)                                       │
│  [img] Custom Signs    [img] Metal Signs     [img] Plastic Signs            │
│  [img] Custom Banners  [img] Trade Show      [img] Tabletop Signs           │
│  [img] Wall Art        [img] Business Cards  [img] Stationery                 │
│  [img] Real Estate Signs                                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│ NEW ARRIVALS (horizontal product cards, 4-up)                               │
│  Counter Cards | Custom Flyers | Bumper Stickers | Pennant Banners           │
├─────────────────────────────────────────────────────────────────────────────┤
│ BEST-SELLERS (horizontal product cards, 4-up)                               │
│  Acrylic Signs | Aluminum Signs | Foam Board | Yard Signs                     │
│  Badges: "Best Seller"                                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ DECORATIVE SIGN PRINTING (4-up cards)                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ EVENT SIGN PRINTING (4-up cards)                                            │
│  Badges: "Best Seller", "15% OFF", "New"                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│ REVIEWS CAROUSEL (auto-scroll, quote cards)                                 │
│  ← [review card] [review card] [review card] →                              │
│  Trustpilot summary repeated                                                │
├─────────────────────────────────────────────────────────────────────────────┤
│ 3-STEP PROCESS                                                              │
│  1. Pick Templates or Upload Designs                                        │
│  2. Fully Customize Your Signs                                              │
│  3. Click to Order Your Product                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ TRUSTED BY PROFESSIONALS (logo strip)                                       │
│  Facebook | Pepsi | Amazon | Google | Pixar | Adobe                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ FEATURE BLOCKS (alternating image + text, 6 sections)                       │
│  Free Design Tool | 100+ Types of Signs | Corporate Offers                  │
│  3,000+ Templates | Customer Service | Customizable Sizes                   │
│  Each: image left/right + H3 + body + CTA button                            │
├─────────────────────────────────────────────────────────────────────────────┤
│ GET STARTED (4 icon cards)                                                  │
│  Free Design Tool | Customizable Options | 3,000+ Templates | Flex Sizes    │
├─────────────────────────────────────────────────────────────────────────────┤
│ SEO CONTENT BLOCK                                                           │
│  H2: "SquareSigns.com is a Leading Sign Maker Online"                       │
│  Long-form paragraph content                                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Product Page Wireframe

**Example:** `/product/acrylic-signs`

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ BREADCRUMB + PRODUCT HERO                                                   │
├──────────────────────────────┬──────────────────────────────────────────────┤
│ PRODUCT GALLERY (left ~40%)  │ PRODUCT CONFIGURATOR (right ~60%)            │
│  - Main image carousel       │  H1: Custom Acrylic Signs                  │
│  - Thumbnail strip           │  ★ 4.8 (164 reviews)                       │
│                              │  Short description + "Read More"             │
│                              │  Qty stepper                                 │
│                              │  "starting at $41"                           │
│                              │  ─────────────────────────────────           │
│                              │  Promo bullet list (discount code, features) │
│                              │  ─────────────────────────────────           │
│                              │  [Custom Size] [Set Standard Size] tabs      │
│                              │  W [___] H [___] Unit [Inch▾|Feet▾]          │
│                              │  Material: [Clear Acrylic▾]                  │
│                              │  Thickness: ( ) 1/8" (•) 1/4" +$28 ( ) 3/8"   │
│                              │  Shape: Square/Rectangle Cut                 │
│                              │  Print Sides: Single | Double (Same) | Double│
│                              │  Drilled Holes: No Drilled Holes             │
│                              │  Standoffs: No Standoffs                     │
│                              │  Accessories: [Select Accessories▾]          │
│                              │  Quantity: [−] 1 [+]  "Buy more, save more"  │
│                              │  Price: $41                                  │
│                              │  [Upload design]  [Design online]            │
│                              │  "Artwork not ready? Buy Now and Design Later"│
│                              │  [Share Product]                             │
├──────────────────────────────┴──────────────────────────────────────────────┤
│ CONTENT SECTIONS (stacked, full width)                                      │
│  What are Acrylic Signs? (H2 + long copy)                                   │
│  Benefits (icon row: Lightweight, Versatile, Durable, Modern, Effortless)  │
│  Types of Acrylic Signs (6 sub-cards with H3)                               │
│  Templates carousel (All Templates + template cards)                        │
│  Specifications table                                                       │
│  Printing / Material details                                                │
│  Use Cases grid                                                             │
│  FAQ accordion                                                              │
│  Related products                                                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Design System

### 6.1 Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| **Primary Blue** | `#0194D3` | Primary buttons, links, brand accent |
| **Primary Blue Dark** | `#0176A8` | Button hover/active |
| **Secondary Teal** | `#00B495` | Secondary buttons, accent links, promo highlights |
| **Secondary Teal Dark** | `#008F76` | Secondary hover |
| **Text Primary** | `#333333` | Body text (`--text-primary-main-800`) |
| **Text Muted** | `#8B8B8B` | Secondary text (`--text-primary-main-500`) |
| **Text Dark** | `#131313` | Headings (`--text-primary-main-900`) |
| **Background** | `#FFFFFF` | Page background |
| **Background Subtle** | `#F7F7F7` | Cards, sections (`--background-primary-main-50`) |
| **Border** | `#E3E3E3` | Dividers (`--border-primary-main-200`) |
| **Success** | `#288D3D` | Success states |
| **Warning** | `#F19B19` | Promo/warning badges |
| **Error** | `#D11313` | Error states, sale accents |
| **Accent Red** | `#B61124` | Deals/promotional accent |
| **Accent Orange** | `#ED8936` | Warm accent |
| **Hero Warm BG** | `#E9E5DE` | Featured content blocks |

### 6.2 Typography

| Element | Desktop | Mobile | Weight |
|---------|---------|--------|--------|
| H1 (Hero) | 32px / 38px lh | 20px / 30px lh | 700 |
| H2 (Section) | ~24–28px | ~20px | 700 |
| H3 (Card title) | 18px / 28px lh | 16px / 24px lh | 600–700 |
| Body | 16px / 24px lh | 14px / 20px lh | 400 |
| Small / Labels | 12px | 12px | 400 |
| Promo bar | 10px | 10px | 400 |

**Font family:** [Inter](https://fonts.google.com/specimen/Inter) (100–900, variable)  
**Icon font:** Custom `ss-icons` webfont

### 6.3 Spacing & Radius

| Property | Value |
|----------|-------|
| Base radius | `0.625rem` (10px) — `--radius` |
| Card radius | `10px` |
| Pill buttons | `100px` (fully rounded) |
| Section margin | `15–40px` vertical |
| Card padding | `16px` inline/block |
| Grid gutter | 24-column Bootstrap-like grid (`col-lg-*`, `col-md-*`, `col-sm-*`) |
| Container | Centered, responsive breakpoints at 576, 768, 992, 1200px |

### 6.4 Buttons

| Variant | Background | Text | Usage |
|---------|------------|------|-------|
| **Primary** | `#0194D3` | White | "Design Now", "Add to Cart", main CTAs |
| **Secondary** | `#00B495` | White | "Choose Your Sign", alternate actions |
| **Tertiary** | `#EEEEEE` / transparent | `#333` | Ghost/outline actions |
| **Thin** | — | — | `border-radius: 15px` variant |
| **Iconed** | — | — | Arrow suffix on links |

### 6.5 Badges & Labels

- **Best Seller** — green/success tone
- **New** — accent highlight
- **% OFF** — red/orange promotional (e.g. "15% OFF", "25% OFF")
- **Trustpilot** — star rating inline with score

---

## 7. Component Library

### 7.1 Navigation

- **Mega menu dropdown** — multi-column with featured products sidebar, category groups, "View All" links
- **Mobile drawer** — full-screen `position: fixed` slide-in menu
- **Search** — icon trigger, aria-label="Search"
- **Cart** — icon with count badge, aria-label="Cart"

### 7.2 Cards

**Product category card:**
```
┌─────────────────┐
│                 │
│   [Product Img] │
│                 │
├─────────────────┤
│ Title           │
│ Description     │
│ [Badge]         │
└─────────────────┘
border-radius: 10px 10px 0 0 (image)
min-height text: 123px (categories) / 203px (product blocks)
```

**Feature block (home):**
- Alternating 50/50 image + text layout
- CTA button at bottom of text column

### 7.3 Carousels / Sliders

- `customSlider` — header with arrows, body track with slides
- Reviews carousel — auto-scroll, quote icon, author + date
- Marketing slider — large hero banners with overlay text
- Template carousel — horizontal scroll of template thumbnails

### 7.4 Forms & Inputs

- **Custom size inputs** — W/H fields with unit dropdown (Inch/Feet)
- **Radio pill groups** — thickness, print sides, shape options with price modifiers (+$28.24)
- **Dropdown selects** — material, accessories, standoffs
- **Quantity stepper** — [−] n [+] with volume discount hint
- **Tab toggle** — Custom Size / Set Standard Size
- **Accordion** — FAQ, template navigation, designer options
- **File upload** — "Upload design" with drag area

### 7.5 Trust & Social Proof

- Trustpilot micro combo widget (stars + review count)
- Review quote cards with `reviewQuotesAlt` icon
- Brand logo strip (grayscale partner logos)
- INC 5000 badge in footer

### 7.6 Footer

4-column layout (collapses on mobile):
1. INC 5000 + logo
2. Pages (13 links)
3. Payment methods + trust badges
4. Contact info + social links

---

## 8. User Flows

### 8.1 Primary Purchase Flow

```mermaid
flowchart LR
    A[Homepage] --> B[Browse Category / Search]
    B --> C[Product Page]
    C --> D{Has artwork?}
    D -->|Yes| E[Upload Design]
    D -->|No| F[Design Online]
    D -->|Later| G[Buy Now Design Later]
    E --> H[Configure Options]
    F --> H
    G --> H
    H --> I[Add to Cart]
    I --> J[Checkout]
    J --> K[Order Confirmation]
```

### 8.2 Design Tool Flow

```mermaid
flowchart TD
    A[Click Design Now] --> B[Select Product Type]
    B --> C[Open Designer /designer/]
    C --> D[Choose Template or Blank]
    D --> E[Customize: text, icons, images, size]
    E --> F[Preview]
    F --> G[Add to Cart]
```

### 8.3 Corporate Quote Flow

```mermaid
flowchart LR
    A[Corporate Offers / Get a Quote] --> B[Quote Form]
    B --> C[Product selection + quantity]
    C --> D[Contact details + notes]
    D --> E[Submit]
    E --> F[Sales follow-up]
```

---

## 9. UX Patterns & Principles

### Conversion Optimization
- **Dual CTAs on hero** — "Choose Your Sign" (browse) vs "Design Now" (direct action)
- **Starting price** shown early on product pages ("starting at $41")
- **Live price updates** as options change (thickness, accessories add +$XX)
- **Volume discounts** — "Buy more, save more" near quantity
- **Buy now, design later** — reduces friction for users without artwork

### Trust Building
- Trustpilot prominently in hero and reviews section
- Real customer quotes with names and dates
- Phone number visible in header ("Need Help?")
- Free shipping threshold communicated in promo bar
- Professional brand logos (enterprise social proof)

### Navigation UX
- Deep mega menu organizes 100+ products into 8 top-level categories
- Featured products in each dropdown column (3 product cards)
- "Best Seller" and "% OFF" badges guide attention
- Breadcrumbs on product/category pages

### Content Strategy
- Long-form SEO sections at page bottom
- Benefit-driven bullet lists above the fold on product pages
- Template gallery on every product page for inspiration
- FAQ accordions for spec-heavy products

### Accessibility
- `aria-label` on icon buttons (Cart, Search, Sign In, social links)
- `data-testid` attributes throughout for automated testing
- Semantic headings (H1 → H2 → H3 hierarchy)
- Keyboard-navigable mega menu and accordions

---

## 10. Page Templates Summary

| Template | URL Pattern | Key Sections |
|----------|-------------|--------------|
| Homepage | `/` | Hero, category grids, product rows, reviews, features, SEO |
| Product | `/product/{slug}` | Gallery, configurator, specs, templates, FAQ, related |
| Category | `/category/{slug}` | Category hero, product grid, filters |
| All Products | `/custom-signs/` | Full product catalog grid |
| Templates | `/templates/` | Sidebar nav + template grid |
| Design Tool | `/designer/` | Canvas editor (separate app) |
| Blog | `/blog/` | Article listing + posts |
| Account | `/account/*` | Orders, designs, downloads |
| Cart/Checkout | `/cart`, `/checkout` | Line items, shipping, payment |
| Quote | `/get-a-quote` | Multi-step quote form |
| Static | `/about-us`, `/contact-us`, `/faq` | Content pages |

---

## 11. Tech Stack Notes (for rebuild reference)

| Layer | Technology |
|-------|-----------|
| Framework | React (SSR with react-helmet) |
| Styling | styled-components 6.1 + Tailwind CSS v4 (`@tailwindcss/browser`) |
| CSS | Legacy CSS (`:where(.legacy_css)`) + new Tailwind utility classes (`tw:*`) |
| Grid | Custom 24-column responsive grid |
| Bundling | Code-split chunks (`pages-home`, `vendor`, `main`) |
| CDN | `cdn.squaresigns.com` for images |
| Notifications | react-toastify |
| Carousels | Swiper |
| Icons | Custom ss-icons font + SVGs |

---

## 12. Key Screens Checklist

- [ ] Global header (desktop mega menu + mobile drawer)
- [ ] Promo bar with rotation
- [ ] Homepage hero with dual CTAs
- [ ] Product category card grid
- [ ] Product listing rows (New Arrivals, Best Sellers)
- [ ] Review carousel
- [ ] 3-step process section
- [ ] Feature blocks (image + text alternating)
- [ ] Product detail page with configurator
- [ ] Design tool integration
- [ ] Cart + checkout
- [ ] Account dashboard
- [ ] Footer with 4 columns
- [ ] Quote form
- [ ] Template browser

---

*This document is a structural/UI reference scraped from the live site. Visual assets (images, exact spacing pixels, animations) should be validated against the production site during implementation.*
