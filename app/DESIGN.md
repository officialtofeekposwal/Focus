# Focus 2027 — Design System (`DESIGN.md`)

> Derived directly from the existing source styles (`src/styles/base.css`, `src/styles/app.css`, `src/theme.js`, `src/scene.js`).  
> This document is the visual and interaction contract for every future addition to Focus 2027.

---

## 1. Visual Identity & Core Principle

**Every day paints its own sunrise.**  
Instead of charts full of percentages or generic card dashboards, Focus 2027 uses one memorable, procedural landscape canvas (`SCENE.draw`) as its living progress meter:
- **Sun altitude** = habits & Top 3 completion (`0 → 1`)
- **Sky palette** = mood (`1–5`)
- **Clouds** = sleep quality (fewer clouds at `≥ 7h`)
- **Lake level** = water glasses logged
- **Birds** = training logged
- **Sun glow** = focus minutes logged
- **Stars** = reading goal reached

Keep chrome quiet and disciplined around the art. **Made by [@aiandashish](https://www.instagram.com/aiandashish/)** stays visible in the footer of every copy.

---

## 2. Color Tokens & The 10 Themes

Every theme defines surface tokens (`--bg`, `--card`, `--well`, `--line`), text tokens (`--ink`, `--mute`, `--on`, `--bk`), accent tokens (`--hot`, `--sun`, `--g1`, `--g2`, `--grad`, `--peach`), control tokens (`--rb`, `--dim`, `--pot`), sky overlays (`--fg0`, `--ov1`, `--ov2`, `--nx`, `--po1`, `--po2`), 5 calendar block colors (`--k0`–`--k4`), and an 8-stop painted sky palette (`sc`).

Any canvas/SVG drawing authored in the base sunrise palette is automatically tinted by `THEME.tint()` / `THEME.ctx()` / `THEME.str()` / `THEME.art()`. **Always route new SVG/canvas colors through `THEME` or CSS variables so all 10 themes stay harmonious.**

| Theme Key | Name | Mode | `--bg` | `--card` | `--well` | `--ink` | `--hot` / `--sun` | Display Font (`--num`) |
|---|---|---|---|---|---|---|---|---|
| `lime` *(default)* | `@aiandashish` | dark | `#0a0a0b` | `#17181b` | `#232529` | `#ffffff` | `#ddff5c` | Barlow Condensed |
| `rise` | Golden hour | light | `#f5eee4` | `#fffdf9` | `#f2e8da` | `#2d1b1a` | `#8e2f3c` | Instrument Serif |
| `victory` | Velvet | dark | `#1a0f1c` | `#281a2b` | `#37253a` | `#fbf1e8` | `#e2b475` / `#edc68d` | Instrument Serif |
| `sunrise` | Terracotta | dark | `#160e0c` | `#221815` | `#30231e` | `#fbf1e8` | `#e58a5f` / `#efa57a` | Instrument Serif |
| `morning` | Porcelain | light | `#eef1f2` | `#ffffff` | `#e4eaed` | `#16283a` | `#1f4566` | Instrument Serif |
| `ocean` | Midnight | dark | `#0b1420` | `#14212f` | `#1f3042` | `#f5f1e8` | `#dcbb83` / `#e7cb99` | Instrument Serif |
| `forest` | Emerald | dark | `#0c1714` | `#15241f` | `#20342d` | `#f6f2e6` | `#d8b878` / `#e4c98f` | Instrument Serif |
| `aurora` | Amethyst | dark | `#120e20` | `#1e1832` | `#2b2346` | `#f7f1f7` | `#e0a9b8` / `#ebbdc8` | Instrument Serif |
| `blossom` | Rosewood | light | `#f7edeb` | `#fffbfa` | `#f4e3e1` | `#3a1a26` | `#8a2f4b` | Instrument Serif |
| `mono` | Ink | dark | `#0c0c0d` | `#17171a` | `#242428` | `#fafaf8` | `#ffffff` | Instrument Serif |

### Dark-over-Media Scoped Tokens
Elements floating over painted canvases/photos (`#hero`, `#zen`, `#film`, `.po`, `.top`, `.stay`) always scope ink to light:
```css
--ink: #fbf3ee; --mute: #d3c6bd; --well: #2b2320; color: #fbf3ee;
```

### Focus & Selection
- Keyboard focus ring: `outline: 2px solid var(--sun); outline-offset: 2px;` (`:focus-visible` only)
- Selected pill/toggle: `outline: 3px solid var(--sun)` or `var(--hot)`, or `background: var(--grad); color: var(--on);`

---

## 3. Typography

All three families are self-hosted via `@fontsource` (100% offline):
- **UI & Body:** `Barlow` (`400`, `500`, `600`) — `16px / 1.5` base, `font-synthesis: none`
- **Display & Numerals (`--num`):**
  - Default (`lime` theme): `"Barlow Condensed", "Arial Narrow", sans-serif` (`600`, `700`)
  - All other 9 themes: `"Instrument Serif", "Playfair Display", Georgia, serif` (`400`, `400 italic`)
- **Numerals:** Always apply `font-variant-numeric: tabular-nums` on clocks, timers, counters, weights, reps, and streaks.

| Role | Size / Line-height | Font | Notes |
|---|---|---|---|
| Hero headline (`.line`) | `clamp(64px, 10.6vw, 132px) / 0.88` | `--num` | `letter-spacing: -0.022em`, `text-wrap: balance` |
| Big KPI / Timer (`.big`) | `54px / 1` (tiles `38px`, `≤420px`: `26px`) | `--num` | `small` = `26px`, `--mute` |
| Section title (`h3`) | `29px / 1.08` (dialogs `32–36px`) | `--num` | `letter-spacing: -0.005em` |
| Header title (`header h1`) | `clamp(20px, 7vw, 30px) / 1.15` | `--num` | Single line with ellipsis |
| Card label (`h2`) | `16px / 1.5`, weight `600` | `Barlow` | `--mute` |
| Body / habit row | `16–17px / 1.4` | `Barlow` | `overflow-wrap: anywhere` |
| Helper / meta (`.sm`) | `14px / 1.35` | `Barlow` | `--mute` |
| Tiny labels | `13px` minimum floor | `Barlow` | Never below `13px` |

---

## 4. Layout, Grid & Spacing

- **Container width:** `width: min(1120px, 100% - 32px); margin-inline: auto;` (`16px` horizontal gutter on `390px` mobile → `358px` content width).
- **12-column responsive grid (`.g`, `.two2`, `.vb`):**
  - Gap: `14px` between cards (`10px` between inner tiles/chips, `12px` inside card sections).
  - Mobile breakpoint `≤ 760px`: all `.g > .card` and `.two2 > .card` collapse to full width (`span 12`).
  - Narrow phone `≤ 600px`: `.bd` and `.rv2` and `.pots` are 2-column grids; `.hw` wraps habit name above 7 day cells; `.st27` is 3 columns.
  - Very narrow `≤ 420px`: compact header gaps (`6px` / `4px`), smaller `.bd` padding (`14px 7px 12px`).
- **Sticky nav header:** `header` sticks with `-var(--hh)` offset so only the 4-tab pill `nav` remains visible on scroll with translucent frosted surface (`backdrop-filter: blur(18px)`) and a `2px` scroll progress bar (`#sp`).
- **Safe areas:** Full-screen overlays (`#world`, `#zen`, `#film`) use `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`.

---

## 5. Border Radius & Surface Hierarchy

No arbitrary grey drop shadows on resting cards — depth comes from surface step (`--bg` → `--card` → `--well` → `--rb`).

| Element | Radius | Surface |
|---|---|---|
| Hero (`#hero`) | `32px` (`26px` on `≤600px`) | `--fg0` |
| Strip (`.strip`) | `26px` | `--card` |
| Cards (`.card`), Posters (`.po`), Dialogs (`dialog`) | `24px` | `--card` |
| Month cards (`.m12 button`) | `20px` | `--well` |
| Inner tiles (`.bd > div`, `.pots button`, `.cs`, `.q4 > div`, `.sw button`) | `18px` | `--well` |
| Schedule slot (`.sl button`) | `16px` | `--well` |
| Inputs, radios (`.wh4 span`), mood tiles (`.mood button`) | `12–14px` | `--well` |
| Buttons (`.btn`), Nav (`nav`, `nav a`), Toast (`#toast`), Segmented toggle (`.seg`) | `99px` (pill) | `--well` / `--grad` |
| Icon buttons (`.ic`), Step buttons (`.rnd`), Check dot (`.dot`) | `50%` (circle) | `--well` / `--rb` |

---

## 6. Component Library (Reuse These)

- **`.card`** — `padding: 20px; border-radius: 24px; gap: 12px; background: var(--card);`
- **`.btn` / `.btn.hot`** — `min-height: 44px; padding: 8px 18px; border-radius: 99px; font-weight: 600;` (`.hot` uses `--grad` with `--on` text)
- **`.rnd`** — `46×46px` circular stepper button (`44×44px` inside `.bd`)
- **`.ic`** — `46×46px` circular icon button (`22×22px` stroke icon, `stroke-width: 2`, round caps/joins)
- **`.txt`** — low-emphasis inline action button in `--sun`, `min-height: 44px`
- **`.hab` + `.dot`** — `min-height: 52px` full-row toggle with `34×34px` circular checkbox and CSS checkmark; `[aria-pressed=true]` fills `--grad` and strikes `.l` in `--mute`
- **`.seg`** — pill segmented control (`padding: 3px`, `min-height: 42px` buttons, `[aria-pressed=true]` uses `--grad`)
- **`.ring`** — SVG progress ring (`66px` or `.lg2` `92px`, `stroke-width: 5`, round cap, `--rb` track + `--hot` progress)
- **`.meter`** — `9px` horizontal bar (`--well` track, `--grad` fill)
- **`.ag`** — auto-growing borderless-feeling textarea (`min-height: 44px`, `resize: none`)
- **`dialog`** — `width: min(560px, calc(100% - 24px)); max-height: 90vh; padding: 22px; border-radius: 24px;` with sticky top-right `.cx` close button
- **`#toast`** — floating bottom pill (`z-index: 9`, `--fg0` surface, optional `Undo` button, auto-dismiss 6s)

---

## 7. Motion & Accessibility

- **Global reduced motion:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
  ```
  Plus JS checks `calm = matchMedia('(prefers-reduced-motion: reduce)').matches` to skip canvas loops, spark particles, scroll reveals, view transitions, and smooth scrolling.
- **Easing:** Expressive spring-out (`cubic-bezier(.16, 1, .3, 1)` for reveals/rings, `cubic-bezier(.2, 1.6, .4, 1)` for playful button pops/swatches).
- **Theme switch:** Circular reveal via `document.startViewTransition` originating from tap coordinates (instant when `calm`).
- **Touch targets:** Minimum `44×44px` interactive height everywhere (`touch-action: manipulation`).
- **Haptics:** Optional light `navigator.vibrate?.(12)` on drag lift (silent no-op where unsupported).

---

## 8. Voice & Copy Guidelines

- **Plain, warm, human sentences.** No corporate jargon, no ALL-CAPS eyebrows, no emoji clutter.
- **Second person, active voice:** `"Pick your sky"`, `"Keep this sunrise"`, `"Export backup"`, `"Done, stamp it"`.
- **Empty states invite action:** never show dead zeros or blank boxes — explain what goes there and offer one clear tap.
- **Errors say what to do next:** never blame the user or show raw error codes.
- **Honest privacy:** always remind clearly that data stays on this device.

---

## 9. Guardrails for Upcoming Additions

Every new feature (Onboarding, Habit types/schedules/vacation, Per-habit page, Gym log + original body map, Daily reminders, Polish) **must**:
1. Reuse `.card`, `.btn`, `.seg`, `.hab`/`.dot`, `.ring`, `.meter`, `dialog`, `#toast`, and existing CSS variables.
2. Route all custom SVG/canvas strokes and fills through `THEME` so all **10 themes** (dark and light) pass contrast checks.
3. Never introduce horizontal overflow at `390px` width.
4. Preserve all existing `localStorage` keys and IndexedDB store (`focus2027`) with backward-compatible defaults.
5. Tie training & body-map completions directly into `SCENE` / sunrise progress (`day.gym` + birds/glow).
6. Respect `prefers-reduced-motion` in both CSS and JS.
7. Include every new data key in the single-file backup Export/Import + `wash()` validator.
