# Rep Republic — Design System, Motion Inventory & Asset Manifest

> Extracted directly from `https://rep-republic-gym.framer.website/` (including `/design-system`, `/about`, `/gym-clubs`, `/blog`, `/contact`, and `/privacy`) via production HTML/CSS/JS inspection and Headless Chrome CDP across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`).

---

## 1. Design Tokens

### 1.1 Color Palette (`:root` CSS Variables)

| Semantic Name | Framer Token | Hex | RGB | Usage |
|---|---|---|---|---|
| **Brand Yellow** | `--token-0c35c7d3-21de-4070-8046-4a3fa0c5baf0` | `#FFF569` | `rgb(255, 245, 105)` | Page canvas background, sticky navbar, stat cards, yellow program cards, gym club card frames, hero headline, footer wordmark |
| **Brand Orange** | `--token-7ec95c0f-b04a-42ae-a158-91566b52197d` | `#FF4400` | `rgb(255, 68, 0)` | Primary CTA buttons, orange tickers, `Our Gym Clubs` section background, footer background, `®` brand mark, eyebrow icons, card indices, ratings |
| **Neutral Black** | `--token-7d02c183-c0db-43bb-8dd0-45785f5a79d2` | `#090909` | `rgb(9, 9, 9)` | Headings, primary text on yellow/white, dark FAQ/Process card surfaces, dark borders, Ask CEO dark card |
| **Pure Black** | `--token-445b92e6-4f0f-46cf-a5b7-4aa6c01cc198` | `#000000` | `rgb(0, 0, 0)` | Overlays, shadows, nav links, high-contrast strokes |
| **Dark Gray** | `--token-f79d02c7-1774-42e8-8ffe-88585b6d572d` | `#1E1E1E` | `rgb(30, 30, 30)` | Dark card surfaces, secondary dark containers |
| **Gray** | `--token-bf3b78f1-7c89-4ecd-bba4-77c1a4c7b347` | `#5E5E5E` | `rgb(94, 94, 94)` | Muted body copy, card descriptions, secondary metadata |
| **Light Gray** | `--token-312c9bcb-539b-4978-99ac-bc5eeb4842f5` | `#FCFCFC` | `rgb(252, 252, 252)` | Light neutral cards & dividers |
| **White** | `--token-fac3e362-d5a8-4c25-bfe1-42e341fce682` | `#FFFFFF` | `rgb(255, 255, 255)` | Hero Talk-to-CEO card, alternating Program cards (`02`, `04`), text on dark image cards |

### 1.2 Typography & Font Stack

Loaded locally via `next/font/local` from `public/fonts/`:
- **Display / Headings**: `Clash Grotesk` (`600` Semibold, `700` Bold)
- **Body / UI**: `Inter Display` (`400` Regular, `500` Medium, `600` Semibold, `700` Bold, `800` Extrabold, `900` Black)

| Style | Font Family | Weight | Desktop (`>=1200px`) | Tablet (`810–1199px`) | Mobile (`<=809px`) | Line Height | Tracking | Usage |
|---|---|---|---|---|---|---|---|---|
| **Hero Wordmark** | Clash Grotesk | 700 | `clamp(72px, 11.7vw, 172px)` | `clamp(56px, 11vw, 120px)` | `clamp(48px, 14vw, 84px)` | `0.9` | `-0.04em` | `REP®REPUBLIC` Hero & Footer |
| **Heading 2** | Clash Grotesk | 600 | `88px` (or `70px` on subpages) | `64px` / `48px` | `44px`–`56px` | `0.98` | `-0.04em` | Section titles (`Find Your Program`, `Floor to Form`, `Our Gym Clubs`, `Members' Words`, `Got Questions?`, `Read. Train. Repeat.`) |
| **Heading 3** | Clash Grotesk | 600 | `48px` | `38px` | `30px` | `1.05` | `-0.03em` | Program card titles (`Beginner Fitness Bootcamp`, etc.) |
| **Heading 4** | Clash Grotesk | 600 | `28px` | `26px` | `24px` | `1.15` | `-0.02em` | Process titles, Gym Club titles, Yellow ticker phrases |
| **Ticker** | Clash Grotesk | 600 | `25px` | `22px` | `20px` | `1.0` | `-0.02em` | Orange scrolling marquee (`PUSH YOUR LIMITS`, `SHOW UP • LIFT • REPEAT`, `JOIN THE REPUBLIC`) |
| **Body L** | Inter Display | 500 | `20px` | `18px` | `16px` | `1.35` | `-0.01em` | Testimonial quotes, FAQ questions, Blog titles |
| **Body M** | Inter Display | 500 | `16px` | `15px` | `14px` | `1.5` | `-0.01em` | Default body copy, card descriptions, nav links, button labels |
| **Body S** | Inter Display | 400 | `14px` | `14px` | `13px` | `1.4` | `0` | Badges (`Flagship`, `Powerlifting`), blog indices (`005`, `© 2026`), testimonial tags |
| **Caption** | Inter Display | 500 | `12px` | `12px` | `12px` | `1.3` | `0` | CEO card subtitle (`Alicia J. / CEO, ACE-CPT`) |

### 1.3 Breakpoints, Layout Grid & Spacing

- **Desktop**: `>= 1200px` (max content container `1120px`–`1280px`, horizontal padding `32px`–`48px`)
- **Tablet**: `810px` to `1199.98px` (horizontal padding `24px`)
- **Mobile**: `<= 809.98px` (horizontal padding `16px`)
- **Radii**:
  - Buttons (`Get Started`, `Enroll Now`, `Learn More`, `Explore Blog`): `8px`
  - CEO Card: `8px` (avatar inside: `6px`)
  - Program Cards, Process Cards, Gym Club Cards, Testimonial Cards, Video frames, Blog thumbnails: `10px`–`12px`
  - Category Pills (`Flagship`, `Powerlifting`, `Wellness`, `Cardio`): `9999px` (full pill)
- **Borders**:
  - Program & Process yellow cards: `1px solid rgba(9, 9, 9, 0.35)`
  - FAQ accordion rows: `2px solid #090909` bottom border (first row also `2px solid #090909` top border)
  - Experience section horizontal dividers: `1px solid rgba(9, 9, 9, 0.25)`

---

## 2. Section-by-Section Structure (Homepage Top to Bottom)

1. **Sticky Header (`64px` height, `#FFF569` bg)**
   - Left: Brand wordmark SVG (`Ⓡ Rep Republic`, `172×24`)
   - Center: 4 rolling-text nav links (`About` → `/about`, `Our Gyms` → `/gym-clubs`, `Blog` → `/blog`, `Testimonials` → `/#testimonials`)
   - Right: Orange primary CTA button (`Get Started` → `/contact`) with dual-text vertical roll hover; on Mobile/Tablet: 2-line hamburger toggle opening a full-width yellow dropdown menu (Radix Dialog / accessible drawer).

2. **Hero Section (`100vh`, min `760px`, full-bleed dark photo `/images/img-02.png`)**
   - Top: Full-width `REP®REPUBLIC` display wordmark (`#FFF569` text with `#FF4400` `®` badge). On tablet/mobile wraps cleanly to `REP®` / `REPUBLIC`.
   - Sub-bar left: 5 yellow stars (`15×15`) + `5 / 5` + `Best Rated Gym Club`.
   - Sub-bar right: `35 Certified Coaches` + `New York, NY | Miami, FL`.
   - Decorative `+` crosshair markers positioned over the hero canvas.
   - Mid-right floating card (Desktop): White `Talk to CEO` card (`/images/img-01.jpg` `64×64` avatar, `Talk to CEO`, `Alicia J.`, `CEO, ACE-CPT`, rolling `Ⓡ` icon top-right) linking to `/contact`.
   - Bottom-left: Lead statement (`Built for people who want more than a gym membership. Expert coaching and a plan that works.`), primary orange `Get Started` button + secondary yellow-outline `Explore Blog` button, and looping yellow scroll-down arrow (`31×30`).

3. **Orange Marquee Ticker (`64px` height, `#FF4400` bg, `#FFF569` text & duotone icons)**
   - Infinite seamless horizontal loop: `PUSH YOUR LIMITS` + Thunder icon • `SHOW UP • LIFT • REPEAT` + Dumbbell icon • `JOIN THE REPUBLIC` + Boxing Glove icon.

4. **Experience Rep® Republic Section (`#FFF569` bg, 2-column split)**
   - Left column: Display heading (`Experience` in `#FF4400`, `Rep® Republic` in `#090909`), divider, `Who We Are` (with orange dumbbell icon) + copy, divider, `What Drives Us` (with orange target icon) + copy, divider, orange `Learn More` CTA → `/about`.
   - Right column: Rounded (`12px`) looping autoplay muted vertical video (`/videos/video-01.webm`).

5. **Stats & Photos Infinite Marquee (`180px` height, `#FFF569` bg with horizontal border lines)**
   - Alternating `268×180` yellow stat tiles (`45+ Certified Coaches`, `645+ Members Trained`, `7+ Registered Gyms`) and full-bleed `268×180` gym photos (`/images/img-03.png`, `/images/img-04.webp`, `/images/img-05.webp`).

6. **Full-Bleed Visual Break #1 (Fighter on orange backdrop, `/images/img-06.webp`)**
   - Full-viewport-width cinematic image band with subtle scroll parallax.

7. **Find Your Program — Sticky Split + Stacking Cards (`#programs`, `#FFF569` bg)**
   - Left sticky column (`top: 100px`): Orange eyebrow (`Programs` + icon), `Find Your Program` H2, description, dark `#090909` `Ask CEO` card (`Alicia J. / CEO, ACE-CPT`).
   - Right column: 5 sticky-stacking cards (`01` Beginner Fitness Bootcamp, `02` Strength & Conditioning, `03` Advanced Training, `04` Weight Loss Program, `05` Group Classes) alternating yellow (`#FFF569`) and white (`#FFFFFF`) cards with `1px solid` dark borders, orange index, H3 title, description, metadata line, horizontal rule, 5 orange stars + `Trusted by XXX+ members`, and orange `Enroll Now` button.
   - Includes an interactive **Plan / Program Priority Reorder Drawer** (Radix Dialog + `@dnd-kit/core` & `@dnd-kit/sortable`) accessible from "Customize Your Training Stack" / "Enroll Now" so members can drag-and-drop to prioritize their training programs before booking, while keeping the default layout 100% faithful to the reference.

8. **Full-Bleed Visual Break #2 (Boxer with heavy bags, `/images/img-04.webp`)**

9. **Process — Floor to Form (`#FFF569` bg, 3×2 grid)**
   - Centered eyebrow (`Process` + stairs icon), `Floor to Form` H2, subtitle (`We make getting fit easy, safe, and fun, no experience needed.`).
   - 6 cards in a 3-column × 2-row grid (`1fr 1fr 1fr`), alternating **Dark full-bleed image cards** (`01 Assessment`, `03 Foundation`, `05 Coaching`) and **Yellow bordered cards with inset photo** (`02 Goal Setting`, `04 Programming`, `06 Results`). Each card has its exact duotone icon top-left and two-digit index (`01`–`06`) top-right.

10. **Our Gym Clubs (`#FF4400` full orange section, sticky split)**
    - Left sticky column: Yellow eyebrow (`Gym Locations` + pin icon), yellow `Our Gym Clubs` H2, subtitle, yellow `Talk to CEO` card.
    - Right column: 4 sticky-stacking yellow-framed club cards (`Downtown Hub` [Flagship], `Westside Arena` [Powerlifting], `Eastside Studio` [Wellness], `Northgate Sport Center` [Cardio]) with large rounded photo, top-right yellow category pill with exact icon, H4 title, and description.

11. **Full-Bleed Visual Break #3 (Sled push, `/images/img-17.webp`) + Orange Ticker**

12. **Testimonials — Members' Words (`#testimonials`, `#FFF569` bg)**
    - Sticky centered header (`Testimonials` heart eyebrow, `Members' Words` H2, subtitle) that stays centered while 5 dark photo-backed testimonial cards (`370×402`) scroll over it in a staggered left/right editorial rhythm.
    - Each card has: top-left yellow quote icon, quote text in `#FFF569`, member name & city, thin divider, bottom-left yellow verified badge + program/duration tag.

13. **Full-Bleed Visual Break #4 (Team huddle with orange `®` logo, `/images/img-22.webp`)**

14. **FAQs — Got Questions? (`#FFF569` bg, 2-column split)**
    - Left column: Orange eyebrow (`FAQs` + question circle icon), `Got Questions?` H2, and 8 interactive accordion rows built with `@radix-ui/react-accordion` (`2px solid #090909` borders, rotating `+` → `×` exact SVG icon, all 8 verbatim Q&As).
    - Right column: Tall rounded vertical video (`/videos/video-02.mp4`) with centered giant yellow `Ⓡ` SVG mark (`210×202`) overlay.

15. **Orange Ticker + Our Blogs — Read. Train. Repeat. (`#FFF569` bg)**
    - Centered eyebrow (`Our Blogs` + book icon), `Read. Train. Repeat.` H2.
    - 4-column staggered-height blog grid (`238px`, `298px`, `382px`, `462px` image heights):
      - `005` Group vs Personal Training (`Training`, `© 2026`)
      - `006` Protein for muscle Growth (`Nutrition`, `© 2026`)
      - `007` Strength vs Cardio (`Training`, `© 2026`)
      - `008` How to start Gym? (`Training`, `© 2026`)

16. **Full-Bleed Video Break #5 (Slam ball / kettlebell workout, `/videos/video-03.webm`)**

17. **Dual Footer Tickers + Orange Footer (`#FF4400` bg)**
    - Top ticker: Orange (`#FF4400`) `PUSH YOUR LIMITS • SHOW UP • LIFT • REPEAT • JOIN THE REPUBLIC`
    - Second ticker: Yellow (`#FFF569`) `FREE 3-DAY TRIAL - NO CARD NEEDED` + Star icon • `ONLY 12 SPOTS LEFT` + Dumbbell icon
    - Footer body (`#FF4400`): Giant yellow `REP®REPUBLIC` wordmark on the left, 5 right-aligned rolling nav links (`About`, `Programs`, `Testimonials`, `Locations`, `Gallery`) on the right.
    - Footer bottom bar: `Made by Openfile`, `Privacy Policy`, `© 2026 All rights reserved`, `Based in NYC`, and a live ticking `UTC` clock (`HH:MM AM/PM UTC`).

### Subpages Included
- `/about` — Hero photo, orange ticker, `WE ARE REP® REPUBLIC.`, story & philosophy, stats marquee, coaches grid.
- `/gym-clubs` — Split hero imagery, `Your City. Your Gym.` 4 club location cards with hours, addresses, spots left, and CTA, plus FAQs.
- `/blog` & `/blog/[slug]` — `REP® REPUBLIC JOURNAL` 9-post editorial grid + article detail pages.
- `/contact` — Interactive membership / CEO inquiry form + drag-and-drop training goal prioritizer (`@dnd-kit`) + club selector (`@radix-ui/react-select`).
- `/privacy` — Clean Rep Republic privacy policy page.

---

## 3. Motion Inventory

| Element / Section | Trigger | Animation | Easing / Spring | Duration / Stagger |
|---|---|---|---|---|
| **Rolling Text Buttons & Nav Links** | Hover | Primary label translates `Y: 0 -> -100%`, duplicate label translates `Y: 100% -> 0` inside `overflow: hidden` mask | `cubic-bezier(0.44, 0, 0.34, 0.98)` | `0.35s` |
| **CEO Card `Ⓡ` Corner Icon** | Hover | Dual `Ⓡ` icons roll vertically (`Y: 0 -> -100%`) | `cubic-bezier(0.44, 0, 0.34, 0.98)` | `0.35s` |
| **Hero Scroll Down Arrow** | Mount (loop) | Vertical bounce loop `translateY(0 -> 8px -> 0)` | `ease-in-out` | `1.6s infinite` |
| **Hero Content Reveal** | Mount | Staggered fade + translateY (`20px -> 0`) | `cubic-bezier(0.44, 0, 0.56, 1)` | `0.5s–0.6s`, delays `0.1s–0.6s` |
| **Orange & Yellow Marquee Tickers** | Continuous | Seamless CSS `@keyframes` horizontal translate `0 -> -50%` | `linear` | `24s–30s infinite` |
| **Stats & Photos Marquee** | Continuous | Seamless horizontal translate `0 -> -50%` (pauses smoothly on hover) | `linear` | `32s infinite` |
| **Program Cards (`01`–`05`)** | Scroll | CSS `position: sticky` with incremental `top` offsets (`100px`, `120px`, `140px`, `160px`, `180px`) so cards stack cleanly | Native scroll | Scroll-linked |
| **Gym Club Cards (`1`–`4`)** | Scroll | CSS `position: sticky` with incremental `top` offsets (`100px`, `124px`, `148px`, `172px`) | Native scroll | Scroll-linked |
| **Testimonials Header** | Scroll | Sticky centered heading (`position: sticky; top: 38vh`) while staggered cards scroll past | Native scroll | Scroll-linked |
| **Scroll Section Reveals** | `IntersectionObserver` (`threshold: 0.12`) | Opacity `0 -> 1` + `translateY(24px -> 0)` | `cubic-bezier(0.44, 0, 0.56, 1)` | `0.55s`, stagger `0.06s` |
| **FAQ Accordion** | Click (Radix Accordion) | Smooth height expand/collapse + `+` SVG rotates `45deg -> 0deg` to `×` | `cubic-bezier(0.44, 0, 0.34, 0.98)` | `0.3s` |

---

## 4. Local Asset Manifest (`public/`)

### 4.1 Images (`public/images/`) — Exact Intrinsic Dimensions

| File | Intrinsic (`W × H`) | Slot / Usage |
|---|---|---|
| `/images/img-01.jpg` | `736 × 780` | CEO Alicia J. avatar (Hero, Programs, Gym Clubs) |
| `/images/img-02.png` | `1690 × 1028` | Hero background — fit woman on pull-up bar |
| `/images/img-03.png` | `1712 × 1324` | Stats marquee photo #1 & About hero |
| `/images/img-04.webp` | `2048 × 1365` | Stats marquee photo #2 & Visual Break #2 (boxer with heavy bags) |
| `/images/img-05.webp` | `1262 × 905` | Stats marquee photo #3 (gym floor) |
| `/images/img-06.webp` | `2048 × 1366` | Visual Break #1 (fighter knee strike on orange) & Testimonial #2 |
| `/images/img-07.jpg` | `1200 × 1500` | Process 01 Assessment (dark bg card) |
| `/images/img-08.jpg` | `1200 × 731` | Process 02 Goal Setting (inset photo) |
| `/images/img-09.jpg` | `736 × 920` | Process 03 Foundation (dark bg card) |
| `/images/img-10.webp` | `2048 × 1316` | Process 04 Programming (inset photo) |
| `/images/img-11.jpg` | `681 × 795` | Process 05 Coaching (dark bg card) |
| `/images/img-12.jpg` | `1200 × 985` | Process 06 Results (inset photo) |
| `/images/img-13.webp` | `1276 × 990` | Gym Club #1 — Downtown Hub (Flagship) |
| `/images/img-14.webp` | `2048 × 1365` | Gym Club #2 — Westside Arena (Powerlifting) |
| `/images/img-15.webp` | `2048 × 1448` | Gym Club #3 — Eastside Studio (Wellness) |
| `/images/img-16.webp` | `1712 × 1324` | Gym Club #4 — Northgate Sport Center (Cardio) |
| `/images/img-17.webp` | `2048 × 1186` | Visual Break #3 — Sled push workout |
| `/images/img-18.webp` | `1146 × 920` | Testimonial #1 — Brittany H. |
| `/images/img-19.jpg` | `500 × 625` | Testimonial #3 — Steve J. |
| `/images/img-20.jpg` | `1199 × 1809` | Testimonial #4 — Travis R. |
| `/images/img-21.jpg` | `1920 × 1280` | Testimonial #5 — Brittany H. (Strength & Conditioning) |
| `/images/img-22.webp` | `2048 × 1365` | Visual Break #4 — Smiling team huddle with orange R logo |
| `/images/img-23.webp` | `2048 × 1365` | Blog 005 — Group vs Personal Training |
| `/images/img-24.jpg` | `1920 × 1280` | Blog 006 — Protein for muscle Growth |
| `/images/img-25.jpg` | `1920 × 1080` | Blog 007 — Strength vs Cardio |
| `/images/img-26.webp` | `2048 × 1462` | Blog 008 — How to start Gym? |

### 4.2 Videos (`public/videos/`)

| File | Size | Slot / Usage |
|---|---|---|
| `/videos/video-01.webm` | `843 KB` | Experience Rep® Republic right-column portrait video |
| `/videos/video-02.mp4` | `595 KB` | FAQs right-column vertical video (with `Ⓡ` mark overlay) |
| `/videos/video-03.webm` | `859 KB` | Full-bleed pre-footer workout video break |

### 4.3 Fonts (`public/fonts/`)

- `clash-grotesk-600.woff2`, `clash-grotesk-700.woff2`
- `inter-display-400.woff2`, `inter-display-500.woff2`, `inter-display-600.woff2`, `inter-display-700.woff2`, `inter-display-800.woff2`, `inter-display-900.woff2`

### 4.4 Exact Extracted SVG Icons (`src/components/icons.tsx`)

All 29 functional SVG icons and brand marks are extracted verbatim from the live reference DOM (`viewBox`, `<path>` geometry, `opacity="0.2"` duotone layers, and stroke widths preserved identically):
- `BrandWordmark` (`172×24`), `BrandMarkSmall` (`19×19`), `BrandMarkLarge` (`209.356×201.789`)
- `StarFillIcon` (`256×256`), `ArrowDownIcon` (`31×30`), `PlusCloseIcon` (`24×24`)
- `BoxingGloveIcon`, `ThunderIcon`, `DumbbellDuotoneIcon`, `StarDuotoneIcon`
- `DumbbellBoldIcon`, `TargetIcon`, `ProgramsTabIcon`, `ProcessTabIcon`, `LocationTabIcon`, `HeartTabIcon`, `FaqTabIcon`, `BlogTabIcon`
- `ProcessAssessmentIcon`, `ProcessGoalIcon`, `ProcessFoundationIcon`, `ProcessProgrammingIcon`, `ProcessResultsIcon`
- `ClubFlagIcon`, `ClubPowerliftingIcon`, `ClubWellnessIcon`, `ClubCardioIcon`
- `QuoteFillIcon`, `VerifiedBadgeIcon`, `ArrowRightSmallIcon`
