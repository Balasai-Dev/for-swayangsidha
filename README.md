# A little reminder, just for you

[Read the letter for Swayangsidha](https://ravitejapawan.github.io/for-swayangsidha/)

A one-page keepsake for Swayangsidha Satapathy from Bala Sai Durga Raviteja Nallaganchu. The letter, illustrations, fonts and eight interactive reminders are bundled here. The page needs no build, account, API keys or external requests.

## Preview

Open [index.html](index.html) in a browser. To preview over HTTP from this folder in PowerShell, run

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). Press Ctrl+C in PowerShell when finished.

## Personalize the letter

Start with the **`keepsake` block at the top of [script.js](script.js)**.

- Edit `recipient` to change the heading, greeting and browser tab title.
- Edit `sender` to change the signature.
- Edit `reminders` to change the surprise. Each quoted line is one message. The button cycles in order and starts over after the last one.

The full original letter remains readable if the script is unavailable. For a different recipient, update the static fallback text in [index.html](index.html) as well. Search for `data-recipient` (two places), `id="sender"` and `id="message"`. Edit the three letter paragraphs in `.letter-copy` there.

## Artwork and fonts

- [assets/portrait-triptych.png](assets/portrait-triptych.png) is the original 1774 × 887 PNG. The hero shows the right portrait. The forest prints use the left and middle portraits. CSS clips each panel at its natural proportions, so the image file stays intact.
- To replace the artwork, save a PNG with the same panel layout and proportions under that filename. For different panel boundaries, adjust `.panel`, `.panel img`, `.left img`, `.middle img` and `.teal img` in [styles.css](styles.css). Update all three image descriptions in `index.html`. Check the edges of each crop at 360px and on a wide screen.
- [assets/watercolors.png](assets/watercolors.png) is a transparent sheet with four decorative illustrations. [paper.svg](assets/paper.svg), [wash.svg](assets/wash.svg) and [sprig.svg](assets/sprig.svg) provide the paper grain, watercolor wash and tab icon.
- Local Latin WOFF2 files for [Cormorant Garamond](https://fontsource.org/fonts/cormorant-garamond), [Allura](https://fontsource.org/fonts/allura) and [DM Sans](https://fontsource.org/fonts/dm-sans) are in [assets/fonts](assets/fonts/) with their SIL Open Font Licenses. Keep the licenses with the fonts.

## Publish on GitHub Pages

GitHub Pages publishes the names and original portrait file publicly. The live site uses the root of `main` in [ravitejapawan/for-swayangsidha](https://github.com/ravitejapawan/for-swayangsidha). To update it, commit your changes and run `git push origin main`.

To publish a separate copy on your own account, follow these steps.

1. On GitHub, create a public repository named `for-swayangsidha` with `main` as its default branch.
2. Use **Add file → Upload files** or the **uploading an existing file** link in an empty repository. Drag in `index.html`, `styles.css`, `script.js`, `README.md` and the entire `assets/` folder. Keep `index.html` at the repository root. Commit to `main`.
3. Go to **Settings → Pages → Build and deployment**. Set **Source** to **Deploy from a branch**, select **main** and **/(root)**, and click **Save**.
4. Check the Pages deployment under **Actions**. When it succeeds, use **Visit site** under **Settings → Pages**. The usual URL is `https://YOUR-USERNAME.github.io/for-swayangsidha/`.
5. Test the live page on a phone. Check the three portraits, follow **A note for you**, and activate **One more little reminder** twice.

Keep all paths relative. Future commits to `main` trigger a new deployment. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for details.

<details>
<summary>Decorative artwork generation prompt</summary>

The built-in image generation tool produced `assets/watercolors.png` with transparency enabled. The supplied portraits were kept separate.

```text
Use case: illustration-story
Asset type: single square transparent PNG sprite sheet for a personal illustrated stationery website.
Primary request: exactly FOUR separate, exquisite botanical watercolor clip art vignettes in an invisible, evenly spaced 2 by 2 grid. Each item is fully isolated on genuine transparency and entirely contained in its own quarter with clear empty margins at the edges and clear empty gutters down the middle. No grid marks or frames. Every vignette about the same size.
Upper LEFT quadrant: A trailing, branching bough of delicate sage, olive and yellow green oval leaves on slender brown stems, airily reaching diagonally DOWN from the TOP LEFT toward the bottom right, with a few stems trailing down, graceful natural airy gaps and a few pale leaves behind it. Just foliage.
Upper RIGHT quadrant: A lush, asymmetrical botanical spray of loose coral pink and dusty rose cosmos flowers with golden centers, buds and tiny white wildflowers amid abundant sage green leaves. Make a sweeping L shaped growing arrangement for the lower left corner of a picture frame. Have the largest pink bloom low toward the left, taller delicate stems going up the left side, and a long trailing sprig of leaves stretching to the right along the bottom. No actual frame.
Lower LEFT quadrant: A charming small still life of three well-loved closed hardcover books in muted teal, dusty rose and warm ochre, stacked slightly askew, a simple ivory ceramic teacup with tiny pink floral detail filled with tea sitting on the books and a loose sprig of pink cosmos flowers resting beside the books to their right. No text or lettering anywhere.
Lower RIGHT quadrant: one beautiful golden apricot orange butterfly, delicate fine brown veining, tiny cream speckles on the dark brown wing margins, seen at a three quarter angle in flight, its open wings lifted, facing upper right. Nothing else in this quadrant.
Style: luminous hand-painted traditional transparent watercolor washes with fine pencil and delicate sepia ink detail, visible pigment blooms, soft sunlit edges, old botanical sketchbook naturalism, gorgeous warm fresh colors and organic brushwork. Refined storybook illustration. No white outlines, no typography, no shadows, no labels, absolutely no backdrop. All four objects are separate and do not touch.
```

</details>
