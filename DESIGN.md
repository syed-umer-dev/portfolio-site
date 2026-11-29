# Design

The world: a newspaper front page about one developer, laid out like a contact sheet.

## Tokens (styles.css :root)
- Ground `--bg` #e9e7e1 (newsprint grey). Surfaces `--surface` #dedbd3 and `--surface-2` #d2cec4. Ink `--ink` #141414, secondary `--muted` #4a4741.
- Accent `--accent` #0d6b3c (green) for primary actions, live state and the contact field; `--accent-deep` #0a5730 for hover.
- Shelf highlights by kind: client #b9dcc4, own #e4d39e, tool #c3d1dc, demo #d6d2c8.
- Type: Libre Franklin (variable 400–900) for the nameplate, headlines and UI; Source Serif 4 for story body text. Five steps: display, head, lead, text (17px), small (14px).
- Margins `--m` clamp(16px, 2.2vw, 32px), 18px on phones. 12-column grid.

## Rules
- No hairlines. Separation comes from space, 8px solid ink bars (under the nameplate and the "The projects" heading) and tone steps.
- Screenshots are square with no device frames. Stories alternate compositions (lead, right-hand, pairs, brief).
- One button shape: square-cornered filled green. Press feedback is scale(0.97); hover effects are gated to fine pointers.
- Motion: staggered contact-sheet entrance, scroll reveals on screens 700px and wider, a screenshot marquee in the contact section, one CasaLore screen recording, and the live clock and live-site check. All of it respects prefers-reduced-motion.
