## tl;dr

visual-identity is my avatar and a **family of 5 mascots drawn in code**. Each drawing is a block of Python code that writes an SVG, and one command (`python3 render.py`) makes every PNG. Nothing is drawn by hand in an editor, so fixing a stroke or adding an animal is a code change, and the whole family follows the same rules. **Every mascot has to read at 32 px.**

[code](https://github.com/di0rio/visual-identity)

## the problem

I needed an avatar and mascots for my projects. drawn by hand in an editor, each one tends to come out with its own line weight, pose and eye style, and changing one detail in all of them turns into redoing all of them.

## how it works

```text
mascotes/gen.py ──► mascotes/*.svg ──┐
avatar/gen.py   ──► avatar/avatar.svg ┴─► render.py ──► png/
```

- **every mascot is a sticker:** `sticker()` draws the shapes twice, first with a thick black stroke and then the fill on top. overlapping head and ears become one silhouette with one outline, with no boolean operations;
- **the pose comes free:** `svg()` tilts the head −18° and fits it into the 256×256 canvas, so every animal is built upright and comes out in the same pose;
- **`render.py`** uses `cairosvg` and `pillow` to make each mascot at 512 px and the family sheets at 300, 64, 32 and 20 px, in light and dark.

## the family

brown bear, axolotl, squirrel, panda and giant anteater. the bear is the main mascot and the only one with colour (fur `#9A6234`): in black and white it reads as "a bear", and the brown is what makes it a brown bear.

## the style rules

the family started from a single reference, a small cat-head sticker. the rules are what make a new animal belong:

- **head only, as a sticker:** white fill, thick black outline, no body and no shading;
- **two line weights:** outline `W = 16`, face strokes `F = 11`. never a third;
- **one signature trait per animal**, readable at 32 px. that trait is the whole identity;
- **anything outside the head is a white tube with an outline** (tail, gills, tongue), because a black line outside the head disappears on dark backgrounds;
- **no thin gaps:** white squeezed between two black lines closes up at small sizes and looks like two pieces.

## the avatar

the avatar started from a drawing I made by hand, which `avatar/gen.py` redraws point by point, keeping the silhouette and the bored look. what didn't hold up was fixed by measurement:

| | original | redraw |
| --- | --- | --- |
| outline | 12 to 18 px | **14** |
| brows and mouth | 8 to 14 px | **9** |
| top margin | 3 px | **~7%** |

the hair tips became matching rounded curls, the earbud became one clean circle and the new margin lets a round profile crop leave the hair alone.

## decisions

decisions are logged in the README with one rule: don't reopen them without a new reason.

- **no white halo around the avatar.** it was tried for dark backgrounds and dropped; dark themes get a version on a white background;
- **no spiky hair.** sharp tips looked aggressive;
- **colour only on the bear.** the rest of the family stays black and white;
- **the anteater is the only one without a round head.** at 16 px its silhouette can be mistaken for something else, and that's written down.

## what I learned

- **drawing in code becomes a system.** a new rule applies to the whole family on the next `render.py`;
- **test at the smallest size first.** what disappears at 32 px isn't detail, it's noise;
- **writing down why something was dropped** saves testing the same idea again three months later.

## status

5 mascots and the avatar, with the PNGs committed so the README always shows the current version. there's no license: it's a personal identity, with all rights reserved.
