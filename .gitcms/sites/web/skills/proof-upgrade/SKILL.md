---
name: "Proof upgrade"
description: "Upgrade a page with first-hand proof: real numbers, customer outcomes, tests and lessons, never invented."
metadata:
  library: proof-upgrade
  prompt: "@GitCMS on {site}: use the Proof upgrade skill on our most important guide."
---

# Proof upgrade

Pages that keep their rankings and get cited by AI assistants show something competitors cannot copy: first-hand proof. Generic claims ("many teams struggle with slow builds") read as filler.

## Five kinds of proof

1. Tests and benchmarks: what was measured, how, and the result.
2. Customer outcomes: who, what changed, by how much.
3. Real screenshots or short clips of the product (never generated).
4. Aggregate numbers only this company has.
5. Practitioner lessons: failures, edge cases, what surprised you.

A commercial guide or comparison should use at least four of them.

## 1. Audit the page

Read the entry. List each claim and mark it: proven (with a source on the site), generic, or unverified. Count which proof kinds it already uses.

## 2. Gather proof

- Search the site first: `grep -rn` across `/sites/<site>/content/` for case studies, changelog numbers, docs limits, and site data such as positioning or testimonials.
- For gaps, ask the user 3 to 5 short, specific questions (for example: "What is the largest site you have migrated, and how long did it take?"). Do not continue with made-up answers.

## 3. Rewrite

- Open with a concrete piece of proof in the first two sentences.
- Replace generic claims with proven ones. Remove claims nobody can back up.
- Keep each fact in one place on the page and state where it comes from.
- Never invent numbers, prices, quotes, customers or test results. If a fact is missing, ask the user or leave the claim out, and say so in your summary.

## Making the change

- On a review site, start a content task with the gitcms tool (`task new /sites/<site>/ "<title>" --brief "<why>"`) and write inside its `content/` folder. On a direct site, saves go live at once: show the change and wait for a yes before writing.
- Edit with exact replacements. Keep the entry's URL, its frontmatter fields and the author's voice unless the skill says otherwise.
- Run `gitcms check <entry path>` in bash on every entry you changed and fix what your change caused. Then `task submit` the task and say what changed and why, in a few lines.
