[![Same Patch? A landscape puzzle by Konlavach Mengsuwan. Play six fields with no timer.](docs/figures/cover.svg)](https://konlavachmengsuwan.github.io/same-patch-play/)

<div align="center">

### [Play on GitHub Pages](https://konlavachmengsuwan.github.io/same-patch-play/)  ·  [Try the pictured challenge](https://konlavachmengsuwan.github.io/same-patch-play/?s=68441222)

**Same Patch?** by [Konlavach Mengsuwan](https://github.com/KonlavachMengsuwan) · Play on a computer or phone without installing anything.

</div>

A windmill stands beside a bend in the road. Below it, a blue pond catches the afternoon light. Come back at dusk and you have three views to choose from. **Which one is the same patch of land?**

[![Clover Vale in daylight with three possible dusk views. Open this exact puzzle.](docs/desktop.png)](https://konlavachmengsuwan.github.io/same-patch-play/?s=68441222)

## How to play

<img align="right" src="docs/phone.png" width="207" alt="The portrait layout stacks three large touch choices below the daylight field.">

Start with the silhouettes. A windmill has a different outline from a stack of bales even when the colours change. Then look for neighbours. Is the tractor still on the same side of the road? Is the pond still below the windmill?

Each of the six fields is worth one point. Take as long as you like. Use the magnifier on any card to put the two views together before choosing. After you answer, the rings show where the other views changed.

| Fields | Look for |
| --- | --- |
| Clover Vale and Orchard Bend | A landmark replaced by another |
| Wren Hollow and Foxglove Hill | Two landmarks that have traded places |
| Golden Acre and Harebell Ridge | A small shift sideways, closer or farther away |

### Challenge a friend

Choose **Copy challenge link** and send the link to a friend. You will both play the same six fields in the same order. Compare scores after the last field. For a rematch, choose **Replay this route**. For a different set, choose **New fields**.

<br clear="right">

## Controls

| Action | PC or laptop | Phone or tablet |
| --- | --- | --- |
| Choose a field | Press **1**, **2** or **3**, or click the picture | Tap the picture |
| Look closer | Click a magnifier, then switch between views | Tap a magnifier and use the numbered controls |
| Continue | Press **Enter** or click **Next field** | Tap **Next field** |
| Close a comparison | Press **Esc** or use the close button | Tap the close button |
| Hear feedback | Use the speaker button | Tap the speaker button |

The same link adapts to the screen. Turn the phone sideways to keep the reference on the left and all three choices on the right. Sound starts off. All clues have a visual explanation.

<p align="center"><img src="docs/landscape.png" width="780" alt="Landscape phone view with a reference on the left and three touch targets on the right."></p>

| How to hold the device | How to play a round |
| :---: | :---: |
| <img src="docs/figures/postures.svg" width="370" alt="Laptop keyboard, upright phone and sideways two-handed grip."> | <img src="docs/figures/workflow.svg" width="370" alt="Study the reference, compare the views, choose, inspect the result and continue."> |

## A closer look at Clover Vale

<details>
<summary><strong>Reveal the first answer from the example above</strong></summary>

![Field 2 has a green check. Rings show the bales in field 1 and the pines in field 3.](docs/feedback.png)

**Field 2** keeps the windmill, barn, oak trees, pond and tractor in their daylight positions. In field 1 the hay bales replace the windmill. In field 3 the oak trees become pines. The colour of the sky changes in every answer.

</details>

## How it works

The browser builds each landscape from original vector illustrations. A route number determines the arrangement and the answer order. Dusk changes the palette across all three views. The generator keeps one arrangement intact and makes two distinct variations.

<p align="center"><img src="docs/figures/network.svg" width="590" alt="The game website delivers the page. The browser generates rounds, draws the views and keeps the score in memory."></p>

GitHub Pages receives the page request, including the route number when you open a challenge link. The game has no account system, player tracking, chat or score uploads. Reloading clears the score. Anyone with a challenge link can replay that route.

## Keep a copy

Open the [live game](https://konlavachmengsuwan.github.io/same-patch-play/) to play immediately. To play offline, open [index.html](index.html) on GitHub, choose **Download raw file** and open the saved copy in your browser. All artwork, styles, game logic and optional tones are included.

<details>
<summary>Developer notes</summary>

Edit the files in [src](src/). Run the following from the repository root with a recent Node.js release.

~~~sh
node build.mjs
node --test tests/rounds.mjs
~~~

The build has no package dependencies. GitHub Pages serves the generated HTML from the root of the main branch. The checks exercise 3,000 generated rounds for deterministic layouts, unique alternatives, one correct answer and accurate change markers. They also check the browser bundle for a creator credit and unintended external inputs.

</details>
