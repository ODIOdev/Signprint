# Square Signs — UI/UX Style & Functions Build Guide

> Scraped from [squaresigns.com](https://www.squaresigns.com) for building your own sign-printing site.  
> Companion files: `design-system/tokens.css`, `design-system/components.css`, `design-system/functions.js`

---

## Quick Start

```html
<link rel="stylesheet" href="design-system/tokens.css" />
<link rel="stylesheet" href="design-system/components.css" />
<script type="module">
  import { initSquareSignsUI } from './design-system/functions.js';
  initSquareSignsUI();
</script>
```

---

## 1. Visual Identity

### Color System

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Primary (Blue) | `#0194D3` | `--brand-primary` | Main CTAs, links, active states |
| Primary Hover | `#0176A8` | `--brand-primary-hover` | Button hover |
| Secondary (Teal) | `#00B495` | `--brand-secondary` | Secondary CTAs, promo links |
| Secondary Hover | `#008F76` | `--brand-secondary-hover` | Secondary hover |
| Text Body | `#333333` | `--color-gray-800` | Paragraphs, labels |
| Text Heading | `#131313` | `--color-gray-900` | H1–H3 |
| Text Muted | `#8B8B8B` | `--color-gray-500` | Meta, captions |
| Background | `#FFFFFF` | `--color-white` | Page |
| Surface | `#F7F7F7` | `--color-gray-50` | Cards, review bg |
| Border | `#E3E3E3` | `--color-gray-200` | Dividers, inputs |
| Success | `#288D3D` | `--color-success` | Best Seller badge |
| Warning | `#F19B19` | `--color-warning` | Promo highlights |
| Error/Sale | `#D11313` | `--color-error` | % OFF badges |
| Deal Red | `#B61124` | `--color-deal` | Deals nav item |
| Hero Warm | `#E9E5DE` | `--color-hero-warm` | Feature block backgrounds |

**Gradient (icons, accents):** `linear-gradient(135deg, #0194D3, #00B495)`

### Typography

| Element | Desktop | Mobile |
|---------|---------|--------|
| H1 Hero | 32px / 38px, weight 700 | 20px / 30px |
| H2 Section | 20px, weight 700 | 20px |
| H3 Card | 18px / 28px | 16px / 24px |
| Body | 16px / 24px | 14px / 20px |
| Small/Label | 12px | 12px |
| Promo bar | 10px | 10px |

**Font:** Inter (variable, 100–900)  
**Links:** `#0194D3`, underline on hover

### Spacing & Shape

- **Border radius:** 10px cards, 22px pill buttons, 6px inputs, 100px pill tags
- **Button height:** 43px standard, 30px thin variant
- **Section gaps:** 20–40px between blocks
- **Card padding:** 16px
- **Grid:** 24-column, max container ~1320px

---

## 2. Component Catalog

### 2.1 Promo Bar
- **Behavior:** Rotates between promos every ~5s; prev/next arrows
- **Content:** "FREE SHIPPING ON ORDERS OVER $99" + "10% OFF YOUR FIRST ORDER — Sign Up Now!"
- **Style:** Dark bg (`#131313`), white text, teal links

### 2.2 Header (Sticky)
```
[Logo]  Deals | Nav Items... | Need Help? +1(844)833-4455
        [Design Online] [My Projects] [Sign In] [Search] [Cart(0)]
```
- **Sticky** at `z-index: 101`
- **Cart badge** shows item count
- **Mobile:** hamburger → full-screen drawer (`slideInLeft` animation)

### 2.3 Mega Menu
- **Trigger:** Hover on nav items (Signs & Banners, etc.)
- **Layout:** 4–5 columns + 273px featured products sidebar
- **Each column:** Group title (H4) + link list
- **Featured sidebar:** 3 product cards with image + name
- **Animation:** `slideInTop 0.3s ease-in-out`

### 2.4 Buttons

| Class | Background | Text | Use Case |
|-------|-----------|------|----------|
| `.btn-primary` | `#0194D3` | White | Design Now, Add to Cart |
| `.btn-secondary` | `#00B495` | White | Choose Your Sign |
| `.btn-outline` | White | `#333` | Secondary actions |
| `.btn-ghost` | Transparent | `#0194D3` | Sign In, nav actions |
| `.btn-thin` | Any | Any | Compact inline CTAs |

All buttons: `border-radius: 22px`, `height: 43px`, `transition: 0.3s`

### 2.5 Product Card
```
┌─────────────────┐
│   [Image 1:1]   │
├─────────────────┤
│ Title           │
│ Description     │
│ [Badge]         │
└─────────────────┘
```
- Hover: box-shadow lift
- Category cards: `min-height: 203px` text area
- Product row cards: `min-height: 123px` text area

### 2.6 Badges
| Badge | Colors | When |
|-------|--------|------|
| Best Seller | Green bg `#E7F5E9` | Top products |
| New | Teal bg `#EBFAF7` | New arrivals |
| 15% OFF | Red bg `#FFECEC` | Active promos |
| Deals | Red text `#B61124` | Nav item |

### 2.7 Hero Section
- Centered H1 + subtitle
- **Dual CTAs:** primary + secondary side by side
- Trustpilot widget inline (stars + score + count)
- **Feature pills:** Images & Templates | AI Design Tool | Dedicated Support

### 2.8 Review Carousel
- Auto-scroll horizontal track (pauses on hover)
- Cards: quote text + author + date
- Seamless loop (duplicate track content)
- Trustpilot summary below

### 2.9 3-Step Process
Three equal columns with illustration + title + description:
1. Pick Templates or Upload Designs
2. Fully Customize Your Signs
3. Click to Order Your Product

### 2.10 Feature Blocks (Alternating)
Image left / text right, then reversed. Six sections:
- Free Design Tool → Design Now
- 100+ Types of Signs
- Corporate Offers → Get a Quote
- 3,000+ Templates
- Customer Service → Contact Us
- Customizable Sizes

---

## 3. Product Page Functions

### 3.1 Configurator State Machine

```
User selects options → Price recalculates → Display updates
```

**Option groups (in order):**
1. Size variant tab: Custom Size | Set Standard Size
2. Dimensions: W × H + Unit (Inch/Feet)
3. Material dropdown
4. Thickness radio pills (with +$price modifiers)
5. Shape radio
6. Print sides radio (single/double)
7. Drilled holes dropdown
8. Standoffs dropdown
9. Accessories multi-select
10. Quantity stepper

### 3.2 Live Price Calculator

```js
import { createPriceCalculator } from './design-system/functions.js';

const calc = createPriceCalculator(41, {
  thickness: { '1/4"': 28.24, '3/8"': 65.12 },
  printSides: { double: 15.00 },
});

calc.setSelection('thickness', '1/4"');  // → 69.24
calc.setQuantity(5);                      // → 328.90 (with volume discount)
```

### 3.3 CTAs on Product Page

| Button | Action |
|--------|--------|
| Upload design | Opens file picker / drag-drop zone |
| Design online | Redirects to `/designer/` with product context |
| Buy Now and Design Later | Adds to cart without artwork |
| Share Product | Native share or copy link |
| Add to Cart | Validates options → cart |

### 3.4 Quantity Stepper
- `[−]` input `[+]` with min value 1
- Shows "Buy more, save more" hint
- Triggers price recalculation on change

---

## 4. Site-Wide Functions

### 4.1 Navigation

| Function | Behavior |
|----------|----------|
| Mega menu | Hover open, 150ms close delay |
| Mobile menu | Full-screen overlay, body scroll lock |
| Search | Modal/overlay search input |
| Cart drawer | Slide-in from right on cart icon click |
| Sign In / Sign Up | Modal popups (not separate pages) |

### 4.2 Authentication Modals
- Login and registration open as overlays
- Triggered by `data-modal="loginIsOpen"` / `registrationIsOpen`
- Ghost button style for "Sign In" in header

### 4.3 Cart Store
```js
import { createCartStore } from './design-system/functions.js';

const cart = createCartStore();
cart.subscribe((items) => {
  document.querySelector('.cart-count').textContent = cart.getCount();
});
cart.add({ id: 'acrylic-sign', name: 'Acrylic Sign', price: 41, quantity: 1 });
```

### 4.4 Toast Notifications
Used for: add to cart, upload success, form errors, copy link
```js
import { showToast } from './design-system/functions.js';
showToast('Added to cart!', 'success');
```

### 4.5 File Upload
- Accepts: images + PDF
- Drag-and-drop zone with visual `dragover` state
- Error toast for invalid file types

### 4.6 Accordions
Used in: FAQ, template sidebar, designer options, footer mobile
- Single-open mode (close others when one opens)
- Chevron rotates 180° on open
- Background changes to `#515151` on active (designer accordion)

### 4.7 Loaders
- Full-page preloader on route change
- Skeleton shimmer (`shine` animation) for lazy content
- Triple spinner for async actions

---

## 5. Page Templates to Build

### Homepage Sections (in order)
1. Promo bar
2. Header
3. Hero
4. Top Categories (9 cards, 3×3 grid)
5. New Arrivals (4-card slider)
6. Best Sellers (4-card slider)
7. Decorative Sign Printing (4 cards)
8. Event Sign Printing (4 cards)
9. Reviews carousel
10. 3-step process
11. Trusted by logos strip
12. 6 feature blocks (alternating)
13. Get Started (4 icon cards)
14. SEO content block
15. Footer

### Product Page Sections
1. Breadcrumb
2. Gallery + Configurator (2-column)
3. What is [Product]? (SEO H2)
4. Benefits (icon row)
5. Types/Variants (sub-cards)
6. Templates carousel
7. Specifications table
8. Use cases grid
9. FAQ accordion
10. Related products

### Category Page
- Category hero (title + description)
- Product grid (4 per row desktop, 2 tablet, 1 mobile)
- Optional filters sidebar

---

## 6. Responsive Breakpoints

| Breakpoint | Behavior |
|------------|----------|
| ≥1200px | Full mega menu, 4-col product grids |
| 992–1199px | Condensed nav, 3-col grids |
| 768–991px | 2-col grids, hamburger menu |
| ≤767px | Single column, bottom nav (70px), promo bar 65px |

---

## 7. Animations Reference

| Name | Duration | Use |
|------|----------|-----|
| `fadeIn` | 0.3s | Modals, toasts |
| `slideInTop` | 0.3s | Mega menu, dropdowns |
| `slideInLeft` | 0.3s | Mobile menu |
| `slideInRight` | 0.3s | Cart drawer |
| `shine` | 1.5s loop | Skeleton loaders |
| `scaleUp` | — | Modal entrance |
| Button hover | 0.3s | All interactive elements |

---

## 8. Key User Flows

### Purchase Flow
```
Browse → Product Page → Configure → Upload OR Design Online → Add to Cart → Checkout
```

### Design-First Flow
```
Design Now → Designer Tool → Pick Template → Customize → Add to Cart → Checkout
```

### Corporate Flow
```
Get a Quote → Form (products, qty, contact) → Sales follow-up
```

### Buy Later Flow
```
Product Page → Buy Now and Design Later → Checkout → Upload artwork later from account
```

---

## 9. Third-Party Integrations (reference)

| Service | Purpose |
|---------|---------|
| Trustpilot | Review widget + star rating |
| Google Fonts | Inter typeface |
| CDN | `cdn.squaresigns.com` for product images |
| reCAPTCHA | Form protection (badge hidden) |
| Toastify | Toast notification library |
| Swiper | Touch carousels |

---

## 10. Implementation Checklist

### Design System
- [x] Color tokens (`tokens.css`)
- [x] Component styles (`components.css`)
- [x] JS interaction library (`functions.js`)

### Pages to Build
- [ ] Homepage (15 sections)
- [ ] Product page with configurator
- [ ] Category listing
- [ ] Cart + checkout
- [ ] Design tool page (or embed)
- [ ] Templates browser
- [ ] Account dashboard
- [ ] Quote form
- [ ] Static pages (About, Contact, FAQ)

### Functions to Wire
- [ ] Mega menu hover
- [ ] Mobile drawer
- [ ] Product price calculator
- [ ] Quantity stepper
- [ ] Cart localStorage store
- [ ] Review auto-scroll
- [ ] Promo bar rotation
- [ ] File upload dropzone
- [ ] Accordion FAQ
- [ ] Toast notifications
- [ ] Auth modals

---

## File Map

```
code/
├── design-system/
│   ├── tokens.css        ← Color, type, spacing variables
│   ├── components.css    ← All UI component styles
│   └── functions.js      ← Interactive behavior (ES modules)
└── docs/
    ├── squaresigns-wireframe-uiux.md   ← Layout wireframes
    └── squaresigns-ui-functions-guide.md  ← This file
```

Use the design system files as your starting point, swap in your own brand name/colors, and build page by page using the section order above.
