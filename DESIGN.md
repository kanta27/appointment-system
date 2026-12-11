---
name: KeshavSoft Clinic
description: Clinic appointment queue, a light front-desk screen and a dark waiting-room token board.
colors:
  ground: "#f4f8fa"
  panel: "#ffffff"
  panel-2: "#eef4f7"
  ink: "#0f2a37"
  ink-2: "#3f5866"
  ink-3: "#536a77"
  line: "#d6e3ea"
  line-strong: "#b8cbd6"
  teal: "#0e7490"
  teal-hover: "#0b5f77"
  teal-deep: "#0b3d4d"
  teal-tint: "#e3f4f8"
  green: "#047857"
  green-hover: "#03644a"
  green-tint: "#e6f5ef"
  waiting-bg: "#fef3c7"
  waiting-ink: "#8a3d06"
  waiting-dot: "#d97706"
  called-bg: "#dbeafe"
  called-ink: "#1d4ed8"
  called-dot: "#2563eb"
  done-bg: "#edf1f3"
  done-ink: "#4b5f6b"
  error: "#b42318"
  error-tint: "#fdecea"
  board-field: "#062a33"
  board-strip: "#0a3a46"
  board-ink: "#f2fbfd"
  board-accent: "#5fd3ea"
  board-muted: "#9fc7d1"
  board-soft: "#c9e6ed"
  board-done: "#8fb6c0"
typography:
  board-token:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(64px, min(20vw, 34vh), 40vh)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  board-label:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(18px, 2.4vw, 44px)"
    fontWeight: 700
    letterSpacing: "0.18em"
  display:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(44px, 4.4vw, 64px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(30px, 4vw, 44px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.5
  caption:
    fontFamily: "Atkinson Hyperlegible, system-ui, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "7px"
  md: "10px"
  board: "12px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  panel: "22px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.panel}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.teal-hover}"
  button-success:
    backgroundColor: "{colors.green}"
    textColor: "{colors.panel}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-success-hover:
    backgroundColor: "{colors.green-hover}"
  button-outline:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-sm:
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  input-field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "46px"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "36px"
  chip-active:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.panel}"
  badge-waiting:
    backgroundColor: "{colors.waiting-bg}"
    textColor: "{colors.waiting-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px 3px 8px"
  badge-called:
    backgroundColor: "{colors.called-bg}"
    textColor: "{colors.called-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px 3px 8px"
  badge-completed:
    backgroundColor: "{colors.done-bg}"
    textColor: "{colors.done-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px 3px 8px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.md}"
    padding: "{spacing.panel}"
  serving-card:
    backgroundColor: "{colors.teal-tint}"
    textColor: "{colors.teal-deep}"
    typography: "{typography.display}"
    rounded: "{rounded.sm}"
    padding: "16px 18px"
  topbar:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.panel}"
    padding: "12px 32px"
  board-upnext-item:
    textColor: "{colors.board-ink}"
    rounded: "{rounded.board}"
    padding: "0.1em 0.55em"
---

# Design System: KeshavSoft Clinic

## Overview

**Creative North Star: "The Clinic Front Desk and Its Board"**

This is the category standard for clinic queue software, executed carefully rather than reinvented. Two rooms share one system. The front desk is a light, cool, clinical workspace for a receptionist working fast while talking to a patient: white panels on a pale blue-grey ground, deep teal-navy ink, one teal for actions. The waiting-room board is the same family turned dark: a deep teal-navy field with white token numerals large enough to read from about 5 m away.

Density is moderate on the desk (a two-column workspace with a register card, a now-serving card and a full appointments table) and minimal on the board (one token, one name, one status line, an up-next strip, a clock). Nothing is decorative. Every colour beyond the neutrals carries a meaning: teal is "act", green is "complete", amber is "waiting", blue is "called", grey with a tick is "done".

The one moment of motion with character is the token flip on the board, with the changed row staying highlighted on the desk. Everything else moves only to confirm state.

**Key Characteristics:**
- Cool clinical neutrals with a single teal action colour; deep teal header.
- Atkinson Hyperlegible throughout, tabular numerals on every number.
- Status always shown with colour plus a shape (dot, pulsing dot, tick).
- Light desk, dark board: same hue family, inverted.
- Soft single-layer shadows on panels; flat everywhere else.

## Colors

Cool blue-grey neutrals carry the surfaces; one teal acts; three status families signal queue state; the board inverts the family to deep teal-navy.

### Primary
- **Clinic Teal** (`teal`): every primary action (Register, Call next), active filter chip, focus ring, caret, panel-title icons, link hover. Hover deepens to **Pressed Teal** (`teal-hover`).
- **Deep Teal-Navy** (`teal-deep`): the desk top bar background, the now-serving token numeral, the landing headline, and the browser theme colour. Chosen for strong contrast against white header text.
- **Teal Mist** (`teal-tint`): the now-serving card field and icon wells.

### Secondary
- **Health Green** (`green`, hover `green-hover`): the Complete action only. **Green Mist** (`green-tint`) backs the success message after registering.

### Tertiary (status families)
- **Waiting Amber** (`waiting-bg` / `waiting-ink` / `waiting-dot`): waiting badge.
- **Called Blue** (`called-bg` / `called-ink` / `called-dot`): called badge, with a pulsing dot.
- **Done Grey** (`done-bg` / `done-ink`): completed badge, with a tick.
- **Alert Red** (`error` / `error-tint`): field errors and failed-action messages.

### Neutral
- **Pale Clinic Ground** (`ground`): page background.
- **White Panel** (`panel`): cards, inputs, chips, outline buttons.
- **Cool Wash** (`panel-2`): table header row, input prefix, chip counts.
- **Deep Ink** (`ink`): primary text. **Slate Ink** (`ink-2`): secondary text, meta, mobile and time cells. **Quiet Slate** (`ink-3`): help text, table headers, completed rows.
- **Hairline** (`line`): panel borders and row dividers. **Firm Hairline** (`line-strong`): input, chip and outline-button borders, scrollbars.

### Board (waiting-room display)
- **Board Field** (`board-field`): the full-screen background. **Board Strip** (`board-strip`): the up-next band.
- **Board White** (`board-ink`): body text; the token itself is pure white.
- **Signal Cyan** (`board-accent`): the "Now calling" label, the called status line, the brand icon, and the board focus ring.
- **Board Muted** (`board-muted`): date, up-next title, footer, idle status. **Board Soft** (`board-soft`): done status line and the mute toggle text. **Board Faded** (`board-done`): token and name once the call is completed.

### Named Rules
**The One Teal Rule.** Teal is the only action colour on the desk. Green appears only on Complete; status colours never appear on buttons.

**The Colour-Plus-Shape Rule.** No state is conveyed by colour alone: waiting gets a dot, called gets a pulsing dot, completed gets a tick, the live connection gets a dot with a halo.

**The Two Rooms Rule.** The desk is light and the board is dark, in the same teal-navy family. Do not put the dark board treatment on the desk or the light panels on the board.

## Typography

**Display Font:** Atkinson Hyperlegible (with system-ui, Segoe UI, sans-serif)
**Body Font:** Atkinson Hyperlegible
**Label/Mono Font:** none distinct; numbers use tabular figures (`font-variant-numeric: tabular-nums`)

**Character:** One legibility-first face, self-hosted in 400 and 700 only. Its slashed zero is deliberate on the board: it separates 0 from O in appointment codes.

### Hierarchy
- **Board Token** (700, up to 20vw / 34vh, line-height 1, -0.02em): the called number on the TV, pure white.
- **Board Label** (700, 18-44px fluid, 0.18em, uppercase): the "Now calling" and "Up next" labels on the TV only. Patient name on the board sits between these at 24-96px, 700.
- **Display** (700, 44-64px fluid, line-height 1, tabular): the token in the desk's now-serving card.
- **Headline** (700, 30-44px fluid, line-height 1.1): the landing page title.
- **Title** (700, 17px): panel titles, with a leading teal icon. Patient name in the serving card is 20px 700.
- **Body** (400, 16px, line-height 1.5): inputs and running text; table text is 15px; empty-state copy capped at 40ch.
- **Label** (700, 14px): field labels, chips, buttons (buttons 15px).
- **Caption** (400, 13px): help text, table header cells (700), badge text (700).

### Named Rules
**The Tabular Numerals Rule.** Every token, count, time and mobile number uses tabular figures so columns and flipping numbers never jitter.

**The Two Weights Rule.** Only 400 and 700 exist. Hierarchy comes from size and colour, not intermediate weights.

## Layout

The desk is a two-column grid: a fixed side column (320-400px) holding Register above Now Serving, and a fluid main column holding the appointments table. Max width 1600px, centred, with 24px gaps and fluid side padding (16-32px). Panels pad 22px; titles sit 18px above content; fields stack at 16px.

At 1080px and below the columns stack and the two side cards sit side by side; at 720px and below everything is one column, the table header hides, and each row becomes a stacked card (number, name, status on line one; mobile below; actions on their own line).

The board is a full-height four-row grid (header, stage, up-next strip, footer) with no scrolling except on very short screens (560px tall and below). All board sizes are fluid against both width and height so the token stays dominant on any TV or laptop. Under 600px wide the date hides and up-next stacks.

## Elevation & Depth

The desk uses one soft, two-layer ambient shadow on panels and the landing doors, so cards lift just off the pale ground. Everything inside a panel is flat, separated by hairlines and the cool-wash header row. The board is flat, using tonal bands (field, strip) and faint white hairlines instead; the only lifted object there is the one-time sound-unlock dialog over a blurred scrim.

### Shadow Vocabulary
- **Panel ambient** (`box-shadow: 0 1px 2px rgba(15, 42, 55, 0.06), 0 4px 14px rgba(15, 42, 55, 0.06)`): panels and landing doors at rest.
- **Focus halo** (`box-shadow: 0 0 0 3px rgba(14, 116, 144, 0.2)`): focused text input, alongside the teal border.
- **Overlay lift** (`box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4)`): the board's sound-unlock dialog only.

### Named Rules
**The One Lift Rule.** A panel is the only lifted surface on the desk. Do not stack shadows inside panels.

## Shapes

Gently rounded throughout. Controls and inner fields use a 7px corner; panels and the brand mark use 10px; board up-next tokens and landing icon wells use 12px; chips, badges and status dots are full pills or circles. Borders are 1px hairlines; inputs with a prefix fuse into one shape (the prefix squares its right edge, the input its left).

## Components

### Buttons
Solid and quiet; they confirm with a 1px press.
- **Shape:** gently rounded (7px), 44px tall, 18px side padding, 700 weight, 15px, optional leading icon at 8px gap.
- **Primary:** Clinic Teal fill, white text. Used for Register and Call next, often full-width in the side column.
- **Success:** Health Green fill, white text. Complete only.
- **Outline:** white fill, firm hairline border, ink text; hover turns border and text teal. Used for Call again.
- **Small:** 34px tall, 12px padding, 14px text.
- **Hover / Focus / Active:** background shifts over 160ms on the standard ease; focus is a 3px teal outline at 2px offset; active nudges down 1px; disabled drops to 55% opacity; busy shows a progress cursor.
- **Header variant:** on the deep teal bar, a translucent white fill and border (Open display).

### Chips
- **Style:** pill, 36px tall, white with firm hairline border, slate 700 text, with a count bubble in Cool Wash.
- **State:** hover turns border and text teal; pressed (`aria-pressed`) fills teal with white text and a translucent count bubble. Used as the status filter on the appointments list.

### Status Badges
- Pill with a leading 8px dot in the status hue: amber for Waiting, blue with a 1.6s pulse for Called, grey with a drawn tick for Completed. 13px, 700.

### Cards / Containers
- **Corner Style:** 10px.
- **Background:** White Panel on Pale Clinic Ground.
- **Shadow Strategy:** Panel ambient (see Elevation).
- **Border:** 1px Hairline.
- **Internal Padding:** 22px; the list panel pads its head 20px 22px 16px and lets the table run edge to edge.

### Inputs / Fields
- **Style:** 46px tall, white, firm hairline border, 7px corner, 16px text, bold 14px label above, 13px help text below.
- **Focus:** border turns teal plus a 3px translucent teal halo; no outline.
- **Error:** red border and faint red halo, with a bold 14px red message under the field.
- **Prefix:** the mobile field carries a fused "+91" prefix in Cool Wash, and the input uses tabular figures with slight tracking.

### Navigation
- **Top bar:** Deep Teal-Navy band with a teal brand mark (40px, 10px corner), clinic name 18px 700 and a pale subline, then meta on the right (date, live connection dot, Open display button). Wraps on narrow screens; the date hides under 720px.

### Now Serving Card (signature)
A Teal Mist field (7px corner, min 104px tall) holding the token in Display type in Deep Teal-Navy beside the patient name and meta. It flashes a brighter tint for 700ms when a new patient is called. Below it: Call next full-width, then Call again and Complete side by side.

### Appointments Table
Cool Wash header row in 13px bold Quiet Slate; 12px 16px cells with hairline dividers; bold tabular number and name. Row backgrounds transition over 400ms. The row that just changed stays highlighted with a pale teal fill and a 2px inset teal ring; the called row carries a faint blue wash; completed rows drop to Quiet Slate with the name at 400 weight.

### Board Stage (signature)
"Now calling" label in Signal Cyan, the token centred at up to 20vw, the patient name below, a status line coloured by state. On each new call the token flips in (720ms rotateX from -80deg with a blur clearing), and the name and status rise in after it. The up-next strip shows three tokens on translucent white pills (12px corner) on the Board Strip band. The footer holds the clock (700, near-white), the connection dot and a sound toggle.

## Do's and Don'ts

### Do:
- **Do** use Clinic Teal for every primary action and Health Green only for Complete.
- **Do** pair every status colour with a shape: dot, pulsing dot or tick.
- **Do** set every number in tabular figures, and keep Atkinson Hyperlegible's slashed zero on tokens.
- **Do** keep the desk light and the board dark in the same teal-navy family.
- **Do** keep controls at least 44px tall (34px for compact row controls) with a 3px teal focus outline at 2px offset.
- **Do** use the standard ease `cubic-bezier(0.16, 1, 0.3, 1)` at 160ms for state changes, and honour reduced motion.
- **Do** keep the just-changed row highlighted on the desk when a call happens.

### Don't:
- **Don't** introduce a second action colour or use status hues on buttons.
- **Don't** convey queue state by colour alone.
- **Don't** add weights beyond 400 and 700, or a second typeface.
- **Don't** add shadows inside panels or on the board stage.
- **Don't** use uppercase tracked labels on the desk; they belong to the board's "Now calling" and "Up next" labels only.
- **Don't** add novelty styling or decorative chrome; this is the category standard done well.
