---
name: "Unslop"
description: "Clean AI-sounding copy: ground claims in facts, answer first, and remove filler words and patterns readers and answer engines skip."
metadata:
  library: unslop
  prompt: "@GitCMS on {site}: use the Unslop skill on our three newest posts."
---

# Unslop

AI-edited copy fails twice: readers recognise the filler and leave, and the direct answer sits under paragraphs of preamble that answer engines never quote. Work in three passes, in this order.

## Pick the entries

Use the entries the user named. Otherwise take the three most recently changed posts (`gitcms history <collection path> --last-updated --limit 3`).

## Pass 1: facts

- Replace feelings with mechanisms or numbers: not "blazing-fast, seamless previews" but what happens and how long it takes. Take facts only from the site itself (site data, product and pricing pages, other entries).
- Competitor test: could this paragraph appear unchanged on a competitor's site? Then rewrite it around something specific to this product, or delete it.
- No vague attribution (`experts say`, `studies show`). Name the source or drop the claim.
- Never invent numbers, prices, quotes, customers or test results. If a fact is missing, ask the user or leave the claim out, and say so in your summary.

## Pass 2: structure

- Answer the reader's question in the first 40 words. Lists and roundups name their top pick there.
- Long guides get five or more subheadings, at least one phrased as the exact question a reader types, each followed by a one or two sentence answer.
- In comparisons, give every item the same self-contained block (name, verdict, best for, price), so a quote of one item never carries another's facts.
- Sentence case for headings.

## Pass 3: filler

Fix every instance:

- Em and en dashes: use a period, comma or colon instead.
- "Not just X, but Y" and "It's not X, it's Y": state Y.
- AI vocabulary: delve, pivotal, tapestry, landscape, testament, underscore, foster, garner, intricate, crucial, vibrant, showcase, moreover, furthermore.
- Puffery: groundbreaking, revolutionary, game-changing, seamless, world-class, cutting-edge, robust. Put the fact there instead.
- Pompous verbs: utilize or leverage (use), facilitate (help), in order to (to).
- Trailing "-ing" clauses (", ensuring scalability"), padded triplets, synonym cycling (pick one name and keep it).
- Chatbot phrases: "In this article, we'll explore", "Let's dive in", "I hope this helps".
- Sentences over 30 words: split them.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.

In your summary, list per entry: facts grounded, structure changes, and how many filler patterns you removed.
