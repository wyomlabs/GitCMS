/**
 * What to ask an agent to do for a site: search work, with an example of what
 * comes back (`SeoPrompts.astro`, on agent, site builder and framework pages),
 * and the content calendar (`CalendarWork.astro`, on agent pages). The pages'
 * `.md` copies use them too. Each search prompt is something an
 * agent can do over the GitCMS connector: `gitcms search next`, a content
 * task, and `gitcms search results`. The examples are the demo site's, with
 * the same numbers as the homepage chart.
 */
export interface WorkPrompt {
  title: string
  body: string
  prompt: string
  /** An example answer. */
  reply?: string
}

/** `routine` is for agents that run on a schedule: the first prompt sets one up. */
export function seoPrompts({ routine = false }: { routine?: boolean } = {}): ReadonlyArray<WorkPrompt> {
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

/** Filling the content calendar: planned dates (`task plan`), drafts, and a publish time the person agrees to (`task schedule`). */
export function calendarPrompts({ routine = false }: { routine?: boolean } = {}): ReadonlyArray<WorkPrompt> {
  return [
    {
      title: 'Plan the month',
      body: 'It turns the searches worth answering into ideas, each with a day on the calendar.',
      prompt: `${routine ? 'On the first of every month, use GitCMS to' : 'Using GitCMS,'} plan one post a week for [site] from our search data. Add each as an idea with a planned date, and skip topics we already cover.`,
    },
    {
      title: 'Draft what’s due',
      body: 'It picks up the next planned task and has a draft waiting before its day.',
      prompt: `${routine ? 'Every Monday, use GitCMS to' : 'Using GitCMS,'} draft the content tasks on [site] planned for this week, following our CONTENT.md, and submit them for review.`,
    },
    {
      title: 'Schedule what’s ready',
      body: 'It shows you what would go live, and sets the publish time once you agree.',
      prompt: 'Using GitCMS, show me which tasks on [site] are in review, and suggest a publish time for each on its planned day. Ask me before you schedule anything.',
    },
  ]
}

export const CALENDAR_PROMPTS_NOTE = 'Needs a paid plan and a site with review before publish. An agent can schedule only if your own account may publish, and it can never skip a required approval.'

/** The prompts as Markdown, for pages' `.md` copies. */
export function workPromptsMarkdown(title: string, prompts: ReadonlyArray<WorkPrompt>, note: string) {
  return [
    `## ${title}`,
    '',
    ...prompts.flatMap((item, index) => [`### ${index + 1}. ${item.title}`, '', item.body, '', '```text', item.prompt, '```', '', ...(item.reply ? [`Example answer: ${item.reply}`, ''] : [])]),
    note,
  ]
}
