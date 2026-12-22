# Design: a land for every language

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://chameleon.d9911.org/

## Idea

The first screen is a painted land from edge to edge, with one giant serif word standing in it. The main choice of the page (here, the keyboard layout) decides which land it is and what hour. When the choice changes, everything flows to the new colours at once: sky, clouds, rocks, the ground under the interface, the main button and the animal on the branch.

## Colours

Each land is six colours and a skin of three:

| Colour | Use |
| --- | --- |
| sky above, sky at the horizon | gradient of the sky, haze over the mountains |
| clouds | lit tops of clouds, snow |
| rocks | peak and far ranges |
| lit earth | near ranges, the branch |
| moon | moon, stars, rim light |
| skin 1, 2, 3 | the animal from head to tail; skin 1 is the only accent of the interface |

Example, blue night with gold: `#0e1a45 #5f8cc4 #f4dcaa #234a80 #9a6c35 #fbeac2`, skin `#f2b441 #33a89a #2e62b8`.

The page background (`--ground`) is `#0a0d1c` mixed with 35% of the upper sky, so the land runs into the page without an edge. By day (light theme) the upper sky is the third colour of the skin with 28% of white, the horizon and the clouds are mixed with white, and the ground is `#f4efe6` with 7% of the horizon. Sheets are the ground with 7% of white, lines 24%, outlines of controls 48%.

Text: `#f8f1e3` and `#c9c4bb` at night, `#17141f` and `#4a4a55` by day. Text on the accent is always `#14110d`.

## Land

- One WebGL fragment shader without libraries. From back to front: sky, stars, moon, a bank of clouds, a snowy peak, a second bank, three ranges of spires, a fade into the ground.
- Clouds are round cells of three sizes, lit from the upper right. Rocks are ridged noise lit by the difference of heights, so the ribs are crisp.
- Clouds drift slowly; layers follow the mouse by 1 to 6% of the height, near ones more. A change of colours takes 1.6s.
- 24 frames a second, at most 1200px on the longer side, stopped when the land is off the screen. A slow device gets 760px, then 480px, then a still picture. Reduced motion shows a still picture. High contrast hides it. Without WebGL a gradient of the same colours stays.

## Typography

- Oranienbaum for the giant word, the name, section titles and figures; Golos Text for everything else. Both are SIL OFL with Latin and Cyrillic; host them with the project. Hebrew, Arabic and Hindi in the giant word use Frank Ruhl Libre, Amiri and Tiro Devanagari Hindi; Greek uses GFS Didot and the other scripts their Noto Serif. A font is loaded only when its letters are on the page.
- Giant word: `clamp(5.5rem, 19vw, 17.5rem)`, tracking -0.045em, line height 0.95. It shrinks to fit a long word.
- Section title `clamp(2rem, 4vw, 3rem)`, figures 2.4rem, texts of the tool 1.25 to 1.6rem, body 1rem, labels 0.9375rem. Sentence case.

## Layout

- First screen 84% of the window height: name and controls on top, the animal on a branch from the right edge, the giant word at the bottom left, a short story with one button at the bottom right.
- Below, up to 1320px: one sheet with two sides and a round button on the fold, then the main object at full width, then figures in one line. No cards inside cards.
- Footer: links in a row, then years on the left, the project icon in the centre, the author on the right.

## Scrollbar

A chameleon climbs a branch: a 2px branch in the outline colour, a striped body 8px wide in the three colours of the skin, and an eye at the end it moves towards. The area to catch is 20px wide. The native scrollbar is hidden; a phone keeps its own one for the page.

## Motion

- Once on load: the wrong word stands in one land, the tongue catches it, the letters turn over one by one, and the land changes.
- New letters of the giant word rise for 0.4s. The eye follows the mouse. Nothing else moves by itself except the clouds.

## Accessibility

- Text contrast of at least 4.5:1 in every land; a haze of the ground lies under the story.
- Targets of 44px, visible focus, a name for every button. The land, the animal and the giant word are hidden from assistive technology, because the same text is in the fields.
- The layout mirrors for right-to-left languages, and the animal turns round.
