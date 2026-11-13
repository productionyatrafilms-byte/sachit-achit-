# Figma Frame Links

## Base frame width

1920

<!-- The Figma frame's width in px. Every px -> vw conversion divides by this.
     Get it wrong and the whole page mis-scales. Usually 1440 or 1920. -->

## Frame Index

## index.html — one page, three states (drag intro -> drag end -> revealed)

| Frame   | Node ID       | Figma Link                                                                              |
| ------- | ------------- | --------------------------------------------------------------------------------------- |
| home 13 | node-id=2-669 | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=2-669&m=dev  |
| home 14 | node-id=2-709 | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=2-709&m=dev  |
| home 18 | node-id=2-709 | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=2-709&m=dev  |
| (named "home 18" in Figma) | node-id=6-895 | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=6-895&m=dev  |
| home 19 | node-id=11-128 | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=11-128&m=dev |

(`home 14` and `home 18` point at the same node `2-709`.)

## why-sachit.html — one page, five slider positions

| Frame   | Node ID         | Figma Link                                                                               |
| ------- | --------------- | ---------------------------------------------------------------------------------------- |
| home 20 | node-id=11-409  | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=11-409&m=dev  |
| home 24 | node-id=13-553  | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=13-553&m=dev  |
| home 25 | node-id=13-956  | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=13-956&m=dev  |
| home 26 | node-id=13-1071 | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=13-1071&m=dev |
| home 27 | node-id=13-1186 | https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=13-1186&m=dev |

<!-- One row per frame.
     Node ID must match the node-id in the URL — e.g. a link ending
     ?node-id=82-860 means the Node ID column reads node-id=82-860.
     Several frames can map to one HTML file when they are states of the
     same page (an intro that expands on click, for example).
     Add another "## [page].html" heading per page. -->

---

## How to Read Each Frame

For every frame listed above, read ALL of the following from the Figma MCP
local server using get_design_context / get_metadata:

- Layout & spacing — exact positions, padding, margin, gap, alignment
- Layer names — use as class names and image filenames
- Layer hierarchy — parent > child order must match in the HTML DOM
- Colors & gradients — exact hex/rgba values
- Typography — font family, size, weight, letter spacing, line height
- Images — read layer name, map to /assets/images/[layer-name].png
- Prototypes & interactions — every click, tap, hover action
- Navigation targets — which frame or page each interaction leads to
- Animations & transitions — type, duration, easing
- Overlays — position, backdrop, close behavior
- Scroll behavior — fixed, sticky, overflow settings
- Component states — default, hover, pressed, disabled
- Variants — all variant properties for each component
- Auto layout — direction, spacing, padding, fill/hug/fixed sizing
- Constraints — how layers scale or pin relative to parent

Note: layers at `opacity: 0` in a frame are usually that state's start/end
position for an animation, not separate elements. Check whether two frames are
two pages or one page in two states before building.

Note: a layer positioned beyond the frame edge (e.g. `left: 2063px` in a
1920-wide frame) is parked off-canvas. Ask before building it.

---

## Interaction Map

> Fill after reading Figma. Drives click events and navigation.

| Page       | Layer Name          | Interaction           | Target                          | Animation                                                                                                                           |
| ---------- | ------------------- | --------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| index      | swipe handle        | drag to the right end | revealed state (`.is-revealed`) | veg glide into the circle with the pointer; on completion the composition moves down 87.59px, title / definitions / chevron fade in |
| index      | next-btn (chevron)  | click                 | `why-sachit.html`               | none                                                                                                                                |
| index      | back-btn (home)     | click                 | `index.html`                    | none                                                                                                                                |
| why-sachit | back-btn (home)     | click                 | `index.html`                    | none                                                                                                                                |
| why-sachit | btn-prev / btn-next | click                 | previous / next slide           | Swiper slide, 600ms                                                                                                                 |
| why-sachit | side-tab 1..4       | —                     | no target frames exist          | not built                                                                                                                           |

---

## Sliders

> Fill when a page has a slider. Swiper.js only.

| Page       | Slider Layer                        | Slides (node ids)                                                     | Effect | Synced with                        |
| ---------- | ----------------------------------- | --------------------------------------------------------------------- | ------ | ---------------------------------- |
| why-sachit | image-swiper (mask group `21:1603`) | `21:1606`, `21:1607`, `21:1608`, `21:1609`, `21:1610` -> `1/1..5.png` | slide  | caption-swiper (Swiper controller) |
| why-sachit | caption-swiper (`13:949`)           | `13:950` .. `13:954`                                                  | slide  | image-swiper                       |

---

## Translations

> Figma usually carries English only. Every visible text node needs all three.

| Page | English            | Hindi                                          | Gujarati                                       |
| ---- | ------------------ | ---------------------------------------------- | ---------------------------------------------- |
| both | every visible text | **not supplied** — placeholders repeat English | **not supplied** — placeholders repeat English |
