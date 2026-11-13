# why-sachit.html — Build Instructions

Source: sachit---achit — file key `gU0PrK2cxCPSjTP4Id34gt`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built (fonts missing — see 0.2)**

---

## Navigation

← from: `index.html` (chevron)
→ to: `index.html` (home button)

Frames `11-409` (home 20), `13-553` (home 24), `13-956` (home 25), `13-1071` (home 26)
and `13-1186` (home 27) are **one page, five slider positions**.

**Entrance:** on load the image pill, caption card and caption text slide in from the top
to their place together (1s, 0.1s delay, same offset for all three, CSS `translate`).

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| `1/1.png` | slide 1 — boy at the table | 988x630 |
| `1/2.png` | slide 2 — Pruthvikaay vs Jambudweep | 988x630 |
| `1/3.png` | slide 3 — Apkaay drop | 988x630 |
| `1/4.png` | slide 4 — rice / Teukaay | 988x630 |
| `1/5.png` | slide 5 — neem leaf / Vaukaay | 988x630 |
| `prev.png` | Polygon (left arrow) | 68x106 |
| `next.png` | Polygon (right arrow) | 68x106 |
| `home.png` | HomeButton | 88x80 |

Missing: none.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Momo Trust Display Regular | title, captions, tab numbers | `MomoTrustDisplay-Regular.ttf` — **NOT PROVIDED** |

---

## 1. Palette

```
--purple:        #8a38f5   title, tab circles
--brown-text:    #ce4b00   captions
--grey-text:     #424242   tab labels
--pill-grey:     #d9d9d9   image pill fill
--shadow-pill:   rgba(206, 75, 0, 0.45)
--shadow-card:   rgba(215, 69, 20, 0.44)
```

---

## 2. Structure

```
.stage
├── img.stage-spacer
├── .stage-gradient, .frame-border   same as index
├── .title-card + .title-text
├── a.back-btn
├── .image-pill > .swiper.image-swiper    5 slides
├── .btn-prev, .btn-next
├── .caption-card
├── .swiper.caption-swiper                5 slides, controlled by image-swiper
└── .side-tabs > .side-tab x4

Content extent: frame y 20..998 -> `why-stage-spacer.png` 1920x978 (short scroll, like Gyan Panchami).
All vertical % are measured from y=20: new% = (y - 20) / 978.
To reach that height the image pill is scaled to 90% (pill 442.38 -> centred, 905px wide), the
caption card sits 49px under it, the arrows move 50px inward and the side tabs move up 44px
to stay centred on the pill. This is a deliberate deviation from the Figma spacing.
```

---

## 3. Frame 11-409 Guidelines — slide 1

  3- read frame 11-409 from figma mcp local server https://www.figma.com/design/gU0PrK2cxCPSjTP4Id34gt/sachit---achit?node-id=11-409&m=dev
     for image reference use @assets/images/1/

    3.1- title-card — left 574.46px, top 24.34px, 767.88px wide, radius 22px,
         bg rgba(255,255,255,.1), shadow 0 6 7.7 rgba(216,76,0,.39)
    3.2- title-text "Why should we avoid Sachit food?" — Momo 43px (2.24vw), `#8a38f5`,
         centred x 958.39px, top 52.44px, text-shadow 0 3 3 rgba(0,0,0,.25)
    3.3- image-pill — left 442.38px, top 177.79px, width 1005.74px, 8px white border,
         radius 321.8px, bg `#d9d9d9`, shadow 0 12 22.8 rgba(206,75,0,.45)
    3.4- btn-prev — `prev.png` left 310.5px, top 460.45px, width 67.72px
    3.5- btn-next — `next.png` left 1512.27px, top 460.45px, width 67.72px
    3.6- caption-card — left 137.57px, top 870.03px, 1616.86px wide, 146.35px tall,
         3px white border, radius 23px, bg rgba(255,255,255,.1), shadow 0 4 6.9 rgba(215,69,20,.44)
    3.7- caption — Momo 32px (1.667vw), `#ce4b00`, centred on x 969.41px, width 1555.27px,
         vertically centred on y 956.5px
    3.8- side-tab 1..4 — container left 1584px, width 310px, height 76px, tops 322.89 / 424.34 /
         525.79 / 627.24px; only the right 74px shows inside the frame: white tab,
         purple circle 64px with a white 36px number

    3.9- slider instructions
      3.9.1- first slide → `1/1.png`, caption "Eating Sachit food makes us cruel as we are eating food which has life"
      3.9.2- btn-next → next slide, btn-prev → previous slide; prev hidden on slide 1,
             next hidden on slide 5 (as in the frames)
      3.9.3- caption swiper is synced to the image swiper (Swiper controller)

---

## 4. Frames 13-553 / 13-956 / 13-1071 / 13-1186 — slides 2..5

    4.1- slide 2 `1/2.png` — "There are so many Jeevs in Pruthvikaay that if we were to take an Amla
         sized part of Pruthvikaay & increase the size of each Jeev in it to the size of a pigeon, then
         all those pigeons cannot even fit in this Jambudweep (1 lakh Yojan = 3200 Crore miles)"
    4.2- slide 3 `1/3.png` — "If we take a drop of Apkaay & increase the size of each Jeev in it to the
         size of a Rai (mustard) seed, then all the Jeevs cannot even fit in this Jambudweep"
    4.3- slide 4 `1/4.png` — "If we take 1 rice sized Teukaay the size of rice & increase the size of
         each Jeev in it to the size of a Khuskhus then all the Jeevs cannot even fit in this Jambudweep"
    4.4- slide 5 `1/5.png` — "If we take Neem-Leaf sized Vaukaay the size of a neem leaf & increase the
         size of each Jeev in it to the size of Nit (Leekh)  then all the Jeevs in it cannot even fit in
         this Jambudweep"

---

## 5. Open questions

1. Tab labels 2 ("How to make water Achit?"), 3 ("How to make food Achit?") and 4
   ("What should we do?") have no content frames; tab 1 label reads "Why should we avoid
   Sachit food?" and tab 2 repeats it. Tabs are drawn as in the frame and are inert.
2. The tab label text (`#424242`, 20px) sits outside the frame edge and is clipped in
   every frame — likely a hover slide-out. Not built; the label is in the markup but clipped.
3. Hindi / Gujarati copy not supplied; placeholders repeat the English.
4. In Figma the slide image is offset ~15px right / ~13px down inside the pill and clipped by
   it. Here it fills the pill's inner width, so the pill is ~3px taller (height stays auto).
