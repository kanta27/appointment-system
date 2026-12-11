---
version: 1
slug: "public-doctor-index-html"
primary_target: "public/doctor/index.html"
related_targets: ["public/display/index.html"]
---

# Clinic queue screens (doctor + display)

Scope: public/doctor/ and public/display/ (plus public/index.html). Mode: Operate.
Audience: receptionist and doctor at a desktop; waiting patients reading a TV from ~5 m.

## Direction contract

THESIS: The category standard for clinic queue software, executed at full craft; refuses novelty worlds and decorative chrome.
OWN-WORLD: Cool clinical neutrals (#f4f8fa ground, white panels, #0f2a37 ink) with one teal (#0e7490) for primary actions; the header is deep teal #0b3d4d (deliberate: stronger contrast for white header text, theme-color matches), health green (#047857) for Complete, amber for Waiting, blue for Called, grey+tick for Completed. Atkinson Hyperlegible throughout, tabular numerals. Display: deep teal-navy field, white token numerals.
STORY: Receptionist registers in two fields and sees the issued number; doctor presses Call next; the TV flips to the new token with a chime; everyone sees who is next.
FIRST VIEWPORT: Doctor: teal header (clinic, date, live dot, Open display). Left column: Register card above Now Serving card (token ~72px, Call next primary, Call again, Complete). Right: Today's appointments table with filter chips and counts. Display: "Now calling" label, token at ~20vw centred, name below, status line, Up next strip of 3, footer clock + dot.
FORM: Canon (category standard), user-chosen; seed: 78d59e88d49305b9. Signature move: the token flip-in on the TV plus the row that just changed staying highlighted on the doctor screen.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Recorded decisions (after finish review)

- Masked mobiles (98480•••45) come from the handout spec's table requirement; one bullet per hidden digit.
- Atkinson Hyperlegible's slashed zero is kept on the TV token: it disambiguates 0 from O for patients reading codes.
- Display header shows today's date (no room name: the clinic has a single doctor and no room was confirmed).
- Sound on/off toggle on the display is the spec's mute bonus (localStorage).
