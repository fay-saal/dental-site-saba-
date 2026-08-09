# Dental Clinic Template — Design System

## 1. Brand Feel
Trust + hygiene + calm. Not flashy, not corporate-cold. The site should feel like
"a doctor who actually cares" — clean, warm-white, a little premium.

## 2. Color System
```
--color-primary:      #0F6E5C   /* deep teal — trust, medical, calm */
--color-primary-light:#E6F4F1   /* section backgrounds */
--color-accent:       #D4A855   /* warm gold — CTA highlights, premium touch */
--color-ink:          #0B1F1C   /* near-black text */
--color-muted:        #5C6B68   /* secondary text */
--color-bg:           #FFFFFF
--color-bg-alt:       #F7FAF9
--color-success:      #2E9E6E
--color-border:       #E3E9E7
```
Avoid pure white-on-blue (looks like a generic template). Teal + warm gold is the
differentiator from the 7 scraped competitors — most of them use flat blue/white.

## 3. Typography
- Headings: a humanist sans with a little warmth (e.g. "Sora" or "Manrope")
- Body: "Inter" or "IBM Plex Sans" — Bangla support if bilingual (Bangla + English)
- Scale: 12 / 14 / 16 / 20 / 28 / 40 / 56 (px) — modular, not random
- Bangla headings need +10% line-height vs English (conjunct clusters need room)

## 4. Core Components (build once, reuse across every clone)
1. **Hero** — clinic name, one-line trust statement, primary CTA ("বুকিং করুন" /
   "Book Appointment"), secondary CTA (Call/WhatsApp). Subtle Framer Motion fade-up
   on load, no looping animation (looks unstable on a medical site).
2. **Trust Bar** — BMDC registration no., years active, patients treated, awards.
   Horizontal strip right under hero.
3. **Services Grid** — icon + name + 1-line desc + "Learn more". Skiper UI card
   with hover-lift (subtle, 4-6px translate, 150ms).
4. **Doctor Profile Card** — photo, name, degree, specialization, short bio.
   This is the weakest part of all 7 competitor sites — make it strong here.
5. **Before/After or Gallery** — lightbox, lazy-loaded.
6. **Testimonials** — carousel, real names/photos > generic stock quotes.
7. **Appointment Form** — name, phone, service, preferred date/time, WhatsApp
   fallback button (higher conversion in BD than web forms alone).
8. **Location Block** — embedded map + address + hours, sticky "Call Now" on
   mobile scroll.
9. **Footer** — services list, socials, quick contact.

## 5. Motion Principles (Framer Motion)
- Scroll-triggered fade/slide-up for sections (once, not repeating)
- Hover states: subtle scale (1.02) or shadow-lift, never bounce/spring on
  medical content — feels unprofessional
- Page transitions: simple crossfade, 200-250ms
- CTA buttons: micro-interaction on click (scale 0.97) for tactile feedback

## 6. Component Sourcing
- **21st.dev** — pull base component shapes (cards, nav, forms), then restyle
  with the color tokens above so clones don't look copy-pasted
- **Skiper UI** — motion-heavy pieces (hero, testimonial carousel)
- Keep all components in one shared `/components/ui` folder in the template repo
  so every clinic clone imports from the same base and only swaps content + theme

## 7. Per-Clone Customization Knobs
Only these should change between clinic clones — everything else stays identical
so the template stays maintainable:
- Primary/accent color (swap teal for clinic's brand color if they have one)
- Logo + clinic name
- Content (services, doctors, testimonials) — pulled from content-schema.json
- Hero image
