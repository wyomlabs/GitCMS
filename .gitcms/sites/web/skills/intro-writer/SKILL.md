---
name: "Intro writer"
description: "Write short intros that match what the reader searched, say why it matters and preview what the post covers."
metadata:
  library: intro-writer
  prompt: "@GitCMS on {site}: use the Intro writer skill to rewrite the intros of our weakest posts."
---

# Intro writer

An intro has one job: confirm the reader is in the right place and pull them into the post.

## Before writing

Read the entry: its title, headings and body. When search data is connected, `gitcms search page <entry path>` shows what readers searched. Name the intent (list, how-to, definition, comparison) and who the reader is.

## Every intro

- Matches what the reader searched.
- Says what the topic is and why it matters in practice.
- Connects it to the reader's goal.
- Ends with a preview of what the post covers, in the order it covers it.

## Patterns

- **List:** what the thing is; why the obvious option is not enough; what the list covers and how it is grouped. Mirror the title's count ("five common mistakes").
- **How-to:** the task or problem in plain words; why it matters in one or two sentences; optionally 3 to 5 outcomes as bullets; the steps ahead.
- **Definition:** the term and a tight definition (expand acronyms); what the reader gets from understanding it; the sections ahead.
- **Debate:** the two positions the reader has heard; how this post settles it; the questions it answers, in order.

## Rules

- 80 to 120 words, two to four short paragraphs. Sentences of 8 to 15 words.
- Direct and practical. No hype, no "In today's fast-paced world", no "Let's dive in".
- Bold two to four words at most (the main search words, the pain or the outcome).
- Never invent numbers, prices, quotes, customers or test results. If a fact is missing, ask the user or leave the claim out, and say so in your summary.

Show the current and new intro side by side before applying, unless the user asked you to apply directly.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.
