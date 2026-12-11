---
name: "Blog covers"
description: "Give a post its cover: a short hook, up to three logos and a color, and a scene drawing from the library or a new one drawn to its rules."
metadata:
  prompt: "@GitCMS on {site}: use the Blog covers skill to give our newest post a cover."
---

# Blog covers

Every post gets a cover, built from the `cover` group in its frontmatter when the site builds. It is the post's card on the blog and its social preview (OG image). Nobody makes an image by hand.

```yaml
cover:
  hook: "Cloudflare *Pages* or Workers?"
  logos:
    - src: /logos/cloudflare.svg
  hue: orange
  scene: fork
```

## Hook

The words on the left of the cover. Treat it like a video thumbnail, not a second title: the reader sees the title right under the card.

- 2 to 6 words, under 30 characters. Shorter hooks are set larger.
- Mark the subject word with `*stars*`; it is drawn in the cover's color. Stars can cover several words or part of one (`*PHP2Shell*:`).
- Plain words a reader would say. No colons-and-subtitles, no clickbait.

## Logos and color

`logos` are the brands the post is about, each on a sticker at the top of the panel: one, or two or three for comparisons and roundups, main brand first. Three is the most a cover shows. Logos live in the site's `media/` folder, under `logos/`, `ai-logos/` and `ssg-logos/`: `ls` them, and `read` one to see it. Each `src` is the file's media reference, such as `/logos/cloudflare.svg`, not its path in `media/`. Leave `logos` out for posts about GitCMS itself or about an idea rather than a brand; the sticker then shows the GitCMS mark. Don't draw a logo into a scene.

When a brand has no logo yet, add its official SVG to `media/…/logos/` only if you have the file from the brand itself (its press kit or brand page), and name the source in your summary. Never draw or recall a logo from memory: a near-miss of a trademark is worse than no logo. Without the official file, leave the brand out of `logos` and say which logo is missing so someone can add it. Square marks work best; a wide wordmark is drawn small on the sticker.

`hue` colors the panel and the hook's starred word: `orange`, `teal`, `blue`, `indigo`, `violet`, `pink` or `lime`. Match the main brand (Cloudflare orange, Netlify teal, Google blue, Claude orange, Gemini indigo). Use `lime`, the default, for GitCMS and for brands whose logo is black, such as Vercel or OpenAI; it draws the starred word with a highlighter instead.

## Scene

The drawing beside the hook, by file name: `scene: fork` draws `scenes/fork.svg` from this skill's folder. List `scenes/` and read each file's `<title>` to see what it shows. Pick the one that best fits the post's idea, not its brand: the logos already say the brand.

When none fits, draw a new scene: copy the closest file in `scenes/`, change it, and write it as `scenes/<name>.svg` in this skill's folder (inside your task, on sites with review). Name it for the idea (`handoff`, `ranking`), not the post, so later posts can reuse it. Then set `scene: <name>`.

The site build checks every scene a post uses. A scene that breaks a rule below fails the build, and with it the preview of your changes, so check the rules again before you write the file.

### Drawing a scene

The renderer places the scene on the cover's colored panel, adds the clouds and ground, and roughens every line so it looks hand-drawn. Draw clean geometry; don't draw the wobble.

- Root element: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">`, then a `<title>` saying what the scene shows and when to use it.
- 2 to 4 objects that stand for the idea, filling most of the box, resting near the bottom edge.
- Every shape: `stroke="#141414" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"`. Lines inside objects (text placeholders, details) are short strokes the same way. Go thicker only for a solid bar such as a magnifier's handle.
- Colors come from `palette.json` in this folder, written as its hex values: `ink` for outlines and small solid details, `fills` for objects, `soft` for large quiet areas such as a removed line in a diff. Any other fill or stroke color fails the build. No gradients, filters, shadows or opacity tricks.
- Front-facing and flat: no perspective or 3D sides. Arrows are line arrows with open heads.
- No text: letters, digits and symbols such as `{ }` are drawn as paths. No logos, images, scripts, `<style>` or `style=""`, or links to other files; the build rejects them.
