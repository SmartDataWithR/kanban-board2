---
world: karteikasten
mode: operate
---

# Design: Karteikasten

The board is an index-card box. Each column is a **drawer** with a dark **label plate** (name and count). Each card is an **index card**: the title in Poppins, a short orange rule under it, the note in Lora. Status comes from which drawer a card sits in, not from colour areas. The look is calm and paper-like and never nostalgic: no paper textures, no handwriting, no skew at rest.

The brand is binding (Gollnick Data): dark blue `#2C2C53` is primary, orange `#C05C37` is secondary, and the ground is white. Headings use Poppins and body text uses Lora. The logo appears once, in the page header.

## Tokens

All tokens live in `app/globals.css` (`:root` plus the `prefers-color-scheme: dark` override) and are exposed to Tailwind through `@theme inline`. Components use only token utilities (`bg-drawer`, `text-ink-muted`, …) and never raw colour values.

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#FFFFFF` | `#15152B` | page ground |
| `drawer` / `drawer-target` | `#F3F3F7` / `#E9E9F1` | `#1E1E3B` / `#29294D` | column, column as drop target |
| `surface` | `#FFFFFF` | `#2A2A4F` | card, input |
| `line` | `#D9D9E4` | `#40406A` | card edge, dividers (decorative) |
| `field-line` | `#82829E` | `#8282B0` | input borders (≥ 3:1) |
| `ink` / `ink-muted` | `#2C2C53` / `#55557A` | `#EDEDF5` / `#B4B4CF` | text, secondary text (≥ 4.5:1) |
| `plate` / `plate-ink` | `#2C2C53` / `#FFFFFF` | `#EDEDF5` / `#2C2C53` | label plate, primary buttons |
| `accent` | `#C05C37` | `#E07B52` | card rule, drop-target edge, drag lift edge, selection |
| `danger` / `danger-soft` | `#B3261E` / `#FBECEB` | `#FF8A80` / `#3D2236` | delete action |
| `hover` | `#ECECF3` | `#34345C` | hover ground for quiet buttons |
| `focus` | `#C05C37` | `#F0956F` | 2 px focus outline, 2 px offset |
| `logo-plate` | transparent | `#FFFFFF` | the logo sits on a white plate in dark mode (brand rule: never recolour the logo) |

Radii: `card` 0.375rem, `drawer` 0.625rem. Shadow: `lift` appears only on a card while it is being dragged. Easing: `out-expo`.

## Type

- **Poppins** (400/500/600) for the page title, label plates (uppercase, tracking-wide, tabular count), card titles, buttons, and form labels.
- **Lora** for card descriptions and the empty-state note, at text-sm with relaxed leading and at most 65ch.
- Use a fixed rem scale and no fluid type, as product UI requires.

## Components

- **Drawer (column):** on `drawer`, with the label plate on top, the cards below, and the add form at the bottom. When it is the drop target, it gets a dashed `accent` border and the `drawer-target` ground.
- **Empty drawer:** a dashed `line` box with a Lora note that teaches the action: "Noch keine Karten. Lege unten eine an oder zieh eine hierher."
- **Index card:** `surface` with a `line` border. The grip handle on the left is an authored SVG with six dots. Then come the title, the 2rem `accent` rule, and the optional description. The actions "Bearbeiten" and "Löschen" sit right-aligned in a footer row. While dragging, the card gets an `accent` border, the `lift` shadow, and a 1° tilt. The tilt is the one authored motion.
- **Edit mode:** the same card in place, with labelled fields for Titel and Beschreibung, plus Abbrechen (quiet) and Speichern (plate). The grip stays mounted but is invisible, so dnd-kit never turns the whole card into a drag button.
- **Buttons:** primary uses `plate`, quiet buttons use text with a `hover` ground, and delete uses `danger` on `danger-soft`. Below `md`, every control is at least 44 × 44 px.

## Motion

Only colour, border, and shadow transitions run, at 150–200 ms `out-expo`. Under `prefers-reduced-motion`, all transitions take 0 s. State changes still show, they just happen instantly.

## Browser surfaces

`::selection` uses the accent ground. The caret uses the accent. The focus outline uses `focus`. The scrollbar uses `line`. `color-scheme` follows the theme.
