# NexaAI — Premium 3D Landing Page Template

**Version:** 1.0.0  
**License:** Commercial (Ready for Creative Market)  
**Recommended Price:** $39–$79

---

## What's Included

```
NexaAI-Template/
├── index.html      — Main HTML (all sections)
├── style.css       — Full stylesheet with CSS variables
├── main.js         — Three.js 3D + all JS interactions
└── README.md       — This file
```

---

## Features

- **3D Interactive Hero** — Three.js animated icosahedron, torus, octahedron, tetrahedron with floating particles and connecting lines
- **Mouse Parallax** — Camera moves with cursor for immersive depth
- **Glassmorphism Cards** — Feature, testimonial, and pricing cards with blur/border effects
- **Custom Cursor** — Animated dual-cursor with hover states
- **Scroll Animations** — IntersectionObserver-powered reveal on scroll
- **Card Tilt Effect** — 3D perspective tilt on hover for all cards
- **Animated Ticker** — Infinite-scroll logo/brand strip
- **Pricing Toggle** — Monthly/Annual switcher with animated price updates
- **FAQ Accordion** — Smooth open/close with max-height animation
- **Contact Form** — With toast notification on submit
- **Fully Responsive** — Mobile, tablet, desktop breakpoints
- **Dark Theme** — Deep navy/black with teal + purple neon accents
- **Premium Typography** — Syne (display) + DM Sans (body) from Google Fonts

---

## Sections

1. **Hero** — 3D canvas, badge, headline, CTA buttons, stats strip, scroll indicator
2. **Logo Ticker** — Trusted brands marquee
3. **Features** — 6-card bento grid with icon, title, description, hover glow
4. **Testimonials** — 5-card grid with quotes, avatars, star ratings
5. **Pricing** — 3 tiers (Starter / Pro / Enterprise) with billing toggle
6. **FAQ** — 6 accordion questions
7. **Contact** — Split-panel with form and social links
8. **Footer** — Brand, navigation columns, legal links

---

## Quick Customization

### Colors (in `style.css` `:root`)
```css
--teal:   #00f5c4;   /* Primary accent */
--purple: #7b5ea7;   /* Secondary accent */
--blue:   #00c9ff;   /* Tertiary */
--bg:     #04050a;   /* Background */
```

### Fonts
Replace the Google Fonts `<link>` in `index.html` and update:
```css
--font-display: 'Syne', sans-serif;
--font-body:    'DM Sans', sans-serif;
```

### 3D Objects
In `main.js`, find the `initThreeHero` function. You can swap geometries, change colors, or adjust positions and speeds.

---

## Browser Support

- Chrome 90+ ✓
- Firefox 88+ ✓
- Safari 14+ ✓
- Edge 90+ ✓
- Mobile (touch, responsive) ✓

---

## Dependencies

All loaded via CDN (no install needed):
- **Three.js r128** — `cdnjs.cloudflare.com`
- **Google Fonts** — Syne, DM Sans

---

## License

This template is licensed for commercial use. You may:
- Use in unlimited personal and client projects
- Modify and customize freely
- Resell to end clients as part of a larger project

You may NOT:
- Resell the template itself as a standalone item
- Redistribute the source files

---

*Built with precision. © 2025 NexaAI Template.*
