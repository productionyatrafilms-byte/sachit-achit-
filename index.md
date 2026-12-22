# index.html — Build Instructions

Source: sachit---achit — file key `gU0PrK2cxCPSjTP4Id34gt`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built (fonts missing — see 0.2)**

---

## Navigation

← from: —
→ to: `why-sachit.html` (chevron button at the bottom of the revealed state)

Frames `2-669` (home 13), `2-709` (home 14 / home 18) and `6-895` (home 19) are
**one page in three states**, not three pages:

| State | Frame | What is on screen |
|---|---|---|
| intro | `2-669` | veg scattered left, half thali right, drag bar at the bottom, handle at the left end |
| drag end | `2-709` | veg packed into the circle, handle at the right end |
| revealed | `6-895` | whole composition moved down 87.59px, title + two definitions + chevron visible, drag bar + "Drag" label moved off-canvas below |

| menu (home 19) | `11-128` | opened by the down-arrow chevron: composition drops another 467.97px (`--menu: 1`), definitions + chevron fade out, title stays, four circle buttons (324px) fly from (801.13, 463.19) to 1 (207.26, 615.19), 2 (561.13, 291.19), 3 (1042, 291.19), 4 (1395, 615.19) — +14px each, direct root children |

Circle 1 links to `why-sachit.html`; 2–4 have no target frames and are inert.
Toggles: `.stage.is-revealed`, then `.stage.is-menu` (the chevron click).

Chevron click: text + chevron slide down and fade while the plate/veg drop (0.9s), then
the four circles fly out (0.9s delay).
Circle click (`.is-leaving`, `--leave`): plate/veg drop another 440px (40.74%) while the
circles converge on (801.13, 1353.19) and drop with it (0.9s), the title fades, then the
page changes to `why-sachit.html` after 1s. Circles 2–4 currently go to the same page
because no other pages exist. Drag progress is the CSS variable `--drag` (0..1),
reveal is `--reveal` (0 / 1).

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| `background.png` | white page behind the frame (`.page-bg`) | 1920x1080 |
| `stage-spacer.png` | gives `.stage` its 16:9 height | 1920x1080 |
| `salt.png` | Layer 5 | 175x181 |
| `orange.png` | Layer 6 | 262x262 |
| `chilli.png` | Layer 10 | 206x87 |
| `bellpepper.png` | Layer 11 | 242x244 |
| `lemon.png` | Layer 12 | 149x167 |
| `zucinni.png` | Layer 14 | 355x452 |
| `smalllemon.png` | Layer 15 (replaces onion) | 122x132 |
| `thali.png` | Layer 16 (already clipped, carries its orange glow) | 583x1058 |
| `lettuce.png` | Layer 17 (replaces flower) | 309x352 |
| `home.png` | HomeButton `1:22` | 88x80 |

Veg shadows (`Ellipse19/20/21/22/23`, `Group 1321314386`, `Ellipse1`) are SVG blobs
in Figma. SVG is not allowed here, so they are rebuilt in CSS as blurred ellipses.
The circle outline (`Ellipse16`) and the chevron icon are also drawn in CSS.

Missing: none that block the layout.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Momo Trust Display Regular | title, definitions, "Drag" | `MomoTrustDisplay-Regular.ttf` — **NOT PROVIDED** |
| Baloo Regular | E / H / G language pill | handled by the shared `#langSelect`, untouched |

Until the file is added the `@font-face` fails and text falls back to a rounded
system sans, so widths and line breaks will differ slightly.

---

## 1. Palette

```
--page-bg-white:   #ffffff   frame border / page-bg
--gold-0:          #ffde66   gradient centre
--gold-1:          #ffd44c
--gold-2:          #ffca33
--gold-3:          #ffc119
--gold-4:          #ffbc0d
--gold-5:          #ffb700   gradient edge
--orange-text:     #d84c00   "Drag"
--brown-text:      #ce4b00   definition copy
--purple:          #8a38f5   "Sa'+'chit", "A'+'chit"
--shadow-orange:   rgba(216, 76, 0, 0.39)   title card shadow
```

---

## 2. Structure

```
body
├── #langSelect              shared, untouched
├── img.page-bg              white
└── .main-container
    └── .stage               rounded 0.729vw, overflow hidden
        ├── img.stage-spacer 1920x1080
        ├── .stage-gradient  radial gold gradient, full frame
        ├── .veg-ring        white ring, 804px
        ├── .veg-shadow-*    blurred ellipses (8)
        ├── img.veg-*        8 veg + img.veg-thali
        ├── .drag-bar > .drag-handle   + .drag-label
        ├── .title-card + .title-text, .def-left, .def-right
        ├── a.back-btn
        ├── .next-btn        chevron
        └── .frame-border    14px white border on top of everything

Content extent: frame y 20..1060 -> spacer 1920x1040 (same as Gyan Panchami's trimmed stage).
All vertical % are measured from y=20: new% = (figma_y - 20) / 1040.
```

---

## 3. Frame 2-669 Guidelines — intro

  3- read frame 2-669 from figma mcp local server https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=2-669&m=dev
     for image reference use @assets/images/

    3.1- stage-gradient — radial gradient, ellipse 960x540 at the frame centre,
         stops 0 #ffde66, .25 #ffd44c, .5 #ffca33, .75 #ffc119, .875 #ffbc0d, 1 #ffb700
    3.2- frame-border — 14px white (0.729vw), outer radius 14px (0.729vw)
    3.3- veg-ring — left `29.96%` (575.24px), top `10.21%` (110.29px), 804px circle,
         6px white stroke (0.3125vw), no fill
    3.4- eight veg images, each `left/top` interpolated by `--drag` — values in `index.css`
         (generated from the Figma code, rotation / flip kept)
    3.5- thali — `thali.png`, left `50.9%` (977.24px), top `-2.57%` (-27.71px), width `30.36%` (583px)
    3.6- drag-bar — left `12.62%` (242.23px), top `92.95%` (1003.88px), width `76.16%`
         (1462.39px), 2px white border, radius 100px, shadow 0 4 4 rgba(0,0,0,.25)
    3.7- drag-handle — white pill 52.89x20.22px radius 10px, left 249.04px, travels to 1646.43px
    3.8- drag-label — "Drag", Momo 32px (1.667vw), `#d84c00`, left 926.78px, top 935.88px

    3.9- on drag of the handle (mouse / touch) → `--drag` follows the pointer 0..1;
         veg glide from scattered to the circle
    3.10- released before the end → handle and `--drag` ease back to 0
    3.11- released at the end (>= 0.98) → state becomes `is-revealed`

---

## 4. Frame 2-709 Guidelines — drag end

    4.1- `--drag: 1`; handle left 1646.43px; veg inside the circle as in the frame
    4.2- same elements as 3.x, no new layers

---

## 5. Frame 6-895 Guidelines — revealed

  5- read frame 6-895 from figma mcp local server https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=6-895&m=dev

    5.1- everything in 3.4 / 3.5 / ring shifts down by 87.59px (`--reveal: 1`)
    5.2- drag-bar and "Drag" move to top +206.44px / +218.44px (off the frame) and fade
    5.3- title-card — left 574.46px, top 24.34px, 767.88 x 112.2px (height auto), radius 22px,
         bg rgba(255,255,255,.1), shadow 0 6 7.7 rgba(216,76,0,.39)
    5.4- title-text "SACHIT-ACHIT" — Momo 96px (5vw), white, line-height 1.057, centred on
         x 958.98px, top 29.94px, text-shadow 0 10 8 rgba(0,0,0,.25)
    5.5- def-left — left 29.44px, top 412.2px, width 518.82px, Momo 32px `#ce4b00`,
         "‘Sa’+’chit’" 40px `#8a38f5`, text-shadow 0 1 1.7 rgba(0,0,0,.25)
    5.6- def-right — right edge at 1863.02px, top 471.11px, width 433.01px, text-align right,
         "‘A’+’chit’" 40px `#8a38f5`
    5.7- back-btn — `home.png`, left 37px, top 34.13px, width 88px
    5.8- next-btn — 84.36 x 83.36px at (935.42, 946.64), 2px white border, radius 29px,
         bg rgba(255,255,255,.1), two white chevrons
    5.9- on click of next-btn → `why-sachit.html`

---

## 6. Open questions

1. Figma carries English only. Hindi and Gujarati copy is not supplied; the `.hindi`
   and `.gujrati` spans currently repeat the English text as placeholders.
2. The four stacked circular menu buttons ("1. Why should we avoid Sachit food?",
   "2. How to make water Achit?", "3. How to make food Achit?", "4. What should we do?")
   sit at (801.13, 463.19) with `opacity: 0` in this frame — a later prototype state with
   no frame to read. Not built. Chevron goes straight to slide 1.
3. The E / H / G pill in Figma is white with purple letters; the shared `#langSelect`
   (blue bar) is left untouched per project.md §3.
4. `MomoTrustDisplay-Regular.ttf` is needed in `fonts/`.

7. Timing: the title card and "SACHIT-ACHIT" fade in with the drag (opacity 0 at 90%, 1 at 100%), i.e. as soon as the veg are placed — before the plate drops.
