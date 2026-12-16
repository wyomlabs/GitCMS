/**
 * The three things to ask an agent for a site's search work, with an example
 * of what comes back. Agent, site builder and framework pages share them
 * (`SeoPrompts.astro`), and so do their `.md` copies. Each one is something an
 * agent can do over the GitCMS connector: `gitcms search next`, a content
 * task, and `gitcms search results`. The examples are the demo site's, with
 * the same numbers as the homepage chart.
 */
export interface SeoPrompt {
  title: string
  body: string
  prompt: string
  reply: string
}

/** `routine` is for agents that run on a schedule: the first prompt sets one up. */
export function seoPrompts({ routine = false }: { routine?: boolean } = {}): ReadonlyArray<SeoPrompt> {
  return [
    {
      title: routine ? 'Find what to fix, every week' : 'Find what to fix',
      body: 'It reads the searches your pages show up for and picks the ones closest to page one.',
      prompt: `${routine ? 'Every Monday at 9 am, use GitCMS to' : 'Using GitCMS,'} show me the three pages on [site] closest to page one on Google, and what to change on each. Don’t edit anything yet.`,
      reply: 'Your metal roof cost guide ranks 11 for “metal roof cost texas”. A price table and a clearer title would answer that search.',
    },
    {
      title: 'Draft the fix',
      body: 'It writes the change on your real page, in your voice, and leaves it as a draft.',
      prompt: 'Using GitCMS, draft the strongest of those fixes on [site] in a content task. Answer the main question in the first paragraph, improve the title and description, and leave it for my review.',
      reply: 'Drafted in task #57: a 2026 price table, a direct answer at the top, and a new title. Nothing is live yet.',
    },
    {
      title: 'See what worked',
      body: 'It compares each page’s clicks from before and after the change, losses included.',
      prompt: 'Using GitCMS, tell me how the pages we changed on [site] did on Google in the 28 days after each change. Include the ones that lost clicks.',
      reply: 'The cost guide went from 21 clicks to 48. The gutter page fell from 19 to 12, so I’d look at that one next.',
    },
  ]
}

export const SEO_PROMPTS_NOTE = 'Needs a paid plan, with Google Search Console or Bing Webmaster Tools connected to GitCMS. Results show what happened after a change; nobody can promise rankings.'

/** The prompts as Markdown, for pages' `.md` copies. */
export function seoPromptsMarkdown(title: string, prompts: ReadonlyArray<SeoPrompt>) {
  return [
    `## ${title}`,
    '',
    ...prompts.flatMap((item, index) => [`### ${index + 1}. ${item.title}`, '', item.body, '', '```text', item.prompt, '```', '', `Example answer: ${item.reply}`, '']),
    SEO_PROMPTS_NOTE,
  ]
}
