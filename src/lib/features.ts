/**
 * Feature pages (/features/*): one page per product capability, built from
 * the template in components/feature/FeaturePage.astro. Each page teaches the
 * feature (about 1,000 words): the problem it removes, how it works, what
 * it's worth to each audience, and what it writes to the repository. Limits
 * and caveats belong in the docs, not here. No pricing, testimonials or
 * founder note either; those live on the home and use-case pages. Mark
 * anything unshipped with `soon`.
 */
import type { LucideIcon } from 'lucide-react'
import { CalendarDays, MousePointerClick, SquareKanban, SquarePen, TrendingUp } from 'lucide-react'
import type { DemoName } from '@/components/mock/DemoWindow.astro'
import type { UseCaseSlug } from '@/lib/use-cases'

export type FeatureSlug = 'visual-editor' | 'editorial-workflow' | 'content-calendar' | 'seo' | 'change-requests'

type Point = { title: string; body: string }

export type Feature = {
  slug: FeatureSlug
  path: `/features/${FeatureSlug}/`
  name: string
  /** One line for menus. */
  blurb: string
  icon: LucideIcon
  /** Shipped, but still labeled Alpha in the product. */
  alpha?: true
  seoTitle: string
  seoDescription: string
  title: string
  /** Two sentences that define the feature; search and AI answers quote this. */
  description: string
  demo: DemoName
  /** A sibling page worth one line under the opening, for features that are two sides of one thing. */
  seeAlso?: { text: string; label: string; href: string }
  problemTitle: string
  problem: ReadonlyArray<string>
  stepsTitle: string
  /** `inRepo` says what the step leaves in the repository, when it leaves anything. */
  steps: ReadonlyArray<Point & { inRepo?: string }>
  /** A second demo after the steps, for features with two sides worth showing. */
  showcase?: { demo: DemoName; title: string; description: string }
  /** What the feature is worth to each audience; links to its use-case page. */
  audiences: ReadonlyArray<{ useCase: UseCaseSlug; body: string }>
  /** Product actions next to what they write to the repository. */
  underTheHood: { title: string; intro: string; rows: ReadonlyArray<{ action: string; repo: string }> }
  detailsTitle: string
  details: ReadonlyArray<Point & { soon?: boolean }>
  faqs: ReadonlyArray<{ question: string; answer: string }>
  related: ReadonlyArray<{ label: string; href: string }>
  ctaTitle: string
  ctaDescription: string
}

export const features: ReadonlyArray<Feature> = [
  {
    slug: 'visual-editor',
    path: '/features/visual-editor/',
    name: 'Visual editor',
    blurb: 'Your team and clients edit pages without code',
    icon: SquarePen,
    seoTitle: 'Visual Editor for Markdown, MDX, JSON and YAML Files — GitCMS',
    seoDescription: 'Your team and clients edit Markdown and MDX like a document, and JSON, YAML or TOML data as forms. Every save is a plain file in your repository.',
    title: 'A visual editor your team and clients can use on your coded site',
    description: 'Your team and clients change posts, pages, menus and footers themselves, in a document editor and plain forms. Every save goes back into the same files in your repo, so your site builds as before and your coding agent can still work on it.',
    demo: 'editor',
    problemTitle: 'You built the site in files. Your client shouldn’t have to open them.',
    problem: [
      'A site built in code keeps its words in files: posts and pages in Markdown or MDX, the menu in `navigation.json`, theme settings in `config.toml`. That’s the right call for the site. It’s a bad place for the person who has to change the pricing line on a Friday afternoon.',
      'So the edit comes back to you, or someone tries it in GitHub’s web editor and a missing quote breaks the build. Hosted CMSs give them a nicer screen by moving your content into their database. Then you’re keeping two copies in step and planning how to get it out.',
      'The people editing should get a proper editor on the files you already have. You shouldn’t have to move anything to give it to them.',
    ],
    stepsTitle: 'Set it up once, then hand over the editing',
    steps: [
      { title: 'Set up with your agent', body: 'Your coding agent runs the GitCMS CLI. It finds your collections, frontmatter format and media folder, and works out the field types from the entries you already have.', inRepo: '.gitcms/sites/<site>/' },
      { title: 'Your team edits like a document', body: 'They type / for headings, tables, callouts and images, and drag blocks to reorder them. Details like date, tags and cover image sit above the text as fields, with a date picker, tag chips and the media library.' },
      { title: 'The save lands in your code', body: 'GitCMS writes Markdown or MDX in the format your site already uses, and only the changed values in data files. With review before publish, the save waits as a draft. With direct publish, it goes straight to the site.', inRepo: 'src/content/blog/launch-week.mdx' },
    ],
    audiences: [
      { useCase: 'agencies', body: 'Your clients edit their own pages, menus and footers in forms. Field rules and select options keep them inside the design you built, so “can you change this sentence?” stops landing on you.' },
      { useCase: 'freelancers', body: 'Hand over a site your client can edit. You keep the Astro or Next.js code you like working in. They get an editor that looks like a document.' },
      { useCase: 'startups', body: 'Marketing changes homepage copy, the changelog and the docs without filing a ticket. With review on, engineers check a small, readable change instead of typing it.' },
      { useCase: 'solo-builders', body: 'Write the post in a proper editor instead of a code tab next to your product work. Images and internal links are there when you need them, and the post is still a file your agent can edit tomorrow.' },
    ],
    underTheHood: {
      title: 'What a save looks like in your repository',
      intro: 'Your editors see a document and forms. This is what each action writes to your repo.',
      rows: [
        { action: 'Edit a post', repo: 'The same `.md` or `.mdx` file, with frontmatter in the format you already use: YAML, TOML or JSON.' },
        { action: 'Use a framework component', repo: 'Your framework’s own syntax, kept as written: MDX components, Hugo shortcodes, Jekyll includes and more.' },
        { action: 'Change the footer', repo: 'Only the edited values in the data file. Comments, key order, quoting and indentation stay as they were.' },
        { action: 'Upload an image', repo: 'A file in your media folder or object storage, referenced by path in the entry.' },
        { action: 'Publish', repo: 'A commit on your default branch, or a draft merged after review, depending on the site’s publishing mode.' },
      ],
    },
    detailsTitle: 'What your editors can do on their own',
    details: [
      { title: 'Slash commands and drag-and-drop', body: 'Headings, lists, to-dos, tables, callouts, code blocks, equations and a table of contents, inserted with / and moved by dragging.' },
      { title: 'Page details as a form', body: 'Text, rich text, numbers, dates, single and multiple choices, links, page addresses and images, each with its own control and its own checks.' },
      { title: 'Forms for data files', body: 'Menus, footers, team lists and theme settings get tabs, cards and editable tables. A form can cover just one part of a file, so build settings stay out of reach.' },
      { title: 'Your components stay intact', body: 'MDX components, Hugo shortcodes, Jekyll includes and Nuxt MDC are kept as written instead of flattened into text.' },
      { title: 'Internal link suggestions', body: 'With a sitemap set up, link search suggests your published pages, so nobody pastes web addresses by hand.' },
      { title: 'Draft recovery', body: 'If a tab closes or the connection drops, GitCMS offers your unsaved draft the next time you open the entry, and warns you if the file changed since.' },
    ],
    faqs: [
      { question: 'Can GitCMS edit MDX files with components?', answer: 'Yes. MDX files open in the same visual editor, and JSX components used by Astro, Next.js, Docusaurus and others are kept instead of flattened to text.' },
      { question: 'How do editors change menus or footers kept in JSON or YAML?', answer: 'As Site Data, the forms for your settings files. Setup adds the files in your data folders and detects their fields, and you can add other files later. Each shows in the sidebar as a form, like Navigation or Footer, and saving changes only the values that were edited.' },
      { question: 'Do I have to write a schema first?', answer: 'No. GitCMS works out field types from your existing entries and data files. Refine labels, types, options and validation later in Settings; the result is saved to the .gitcms folder in your repository.' },
      { question: 'Will my frontmatter format change?', answer: 'No. GitCMS keeps the format your site uses, whether that’s YAML, TOML or JSON, so you don’t have to migrate your content model to get a better editor.' },
      { question: 'Can AI agents use the same fields?', answer: 'Yes. The AI agent you already use can read and change entries and Site Data against the same fields and rules, and follows the same publishing mode as everyone else.' },
      { question: 'What happens to my content if I stop using GitCMS?', answer: 'Nothing needs exporting. Your content was always plain files in your repository. Remove the .gitcms folder if you want no trace of the setup.' },
    ],
    related: [
      { label: 'Markdown editor docs', href: '/docs/features/markdown-editor/' },
      { label: 'Site data', href: '/docs/features/site-data/' },
      { label: 'Collections and fields', href: '/docs/features/collections/' },
      { label: 'Media library', href: '/docs/features/media-management/' },
    ],
    ctaTitle: 'Hand your site to the people who edit it',
    ctaDescription: 'Connect your repository and edit your first post. Nothing to migrate, nothing to export later.',
  },
  {
    slug: 'editorial-workflow',
    path: '/features/editorial-workflow/',
    name: 'Editorial workflow',
    blurb: 'Your team drafts, and you approve when you want',
    icon: SquareKanban,
    seoTitle: 'Editorial Workflow and Content Approval for Custom-Coded Sites — GitCMS',
    seoDescription: 'Your team and clients move content from idea to published on one board, with comments, approvals and publish permissions. Drafts stay in your Git repo.',
    title: 'Your team drafts and reviews. Nobody waits on you to publish.',
    description: 'Your team and clients write, comment, approve and publish on one content board with four stages: Ideas, Draft, Review and Published. With review before publish, drafts stay off the live site until someone with publish access publishes them.',
    demo: 'board',
    seeAlso: { text: 'The board is one view of your content tasks. The other plans and schedules them:', label: 'Content calendar', href: '/features/content-calendar/' },
    problemTitle: 'Review shouldn’t be a Slack thread that ends with you pasting copy',
    problem: [
      'On most sites built in code, review happens wherever it can. A draft gets pasted into a doc, comments land in Slack, and whoever has repo access types the final copy into a file. Nobody can say what’s waiting, what’s approved, or why something went live.',
      'You already review code properly. Your writers and clients need the same thing without learning your tools. Agents draft now too, so there are more changes and more need for one place where they wait for a yes.',
    ],
    stepsTitle: 'Four stages, one board',
    steps: [
      { title: 'Your team adds ideas and drafts', body: 'They add a title or a brief to Ideas. When someone starts writing, the card moves to Draft and every save stays with that task, away from the live site.', inRepo: 'gitcms-draft-<task number>' },
      { title: 'Reviewers comment on the text', body: 'The task moves to Review. Reviewers see what changed marked on the page, comment on any sentence, and approve or request changes.' },
      { title: 'They publish when it’s ready', body: 'Someone with publish access publishes and the task moves to Published. Turn on Require approval and publishing waits until the latest version is approved.' },
    ],
    showcase: {
      demo: 'review',
      title: 'Reviewers see the change, not the whole file',
      description: 'Reviewers see the published version with the draft’s edits marked in place, changed fields highlighted, and comment threads in the margin. Writers keep their normal editor, with the comments shown on it.',
    },
    audiences: [
      { useCase: 'agencies', body: 'Choose who writes, who approves and who publishes on each client site. A client can sign off on every change without ever being able to push one live.' },
      { useCase: 'freelancers', body: 'Your client drafts their own updates and you keep the final say. You approve from the board instead of receiving copy by email and pasting it in.' },
      { useCase: 'startups', body: 'Marketing, product and legal see the same board. An approval from someone signed in with GitHub counts toward your branch rules, so the website follows the same review rules as the code.' },
      { useCase: 'solo-builders', body: 'Use Ideas as your content backlog and Review as the pause between an AI draft and the live site. When you don’t need the pause, switch the site to direct publish.' },
    ],
    underTheHood: {
      title: 'What the board is in your repo',
      intro: 'Each stage maps to something you already know from GitHub. Your team and clients never have to.',
      rows: [
        { action: 'Content task', repo: 'A GitHub issue labeled `gitcms:board`, plus `gitcms:site:<site key>` for its site.' },
        { action: 'Draft', repo: 'A branch named `gitcms-draft-<task number>`, one per task, whoever writes on it.' },
        { action: 'Review', repo: 'A pull request. Comments are stored on it, so developers can follow the discussion in GitHub.' },
        { action: 'Approve', repo: 'A real GitHub approval when the reviewer signed in with GitHub, so your branch rules count it.' },
        { action: 'Publish', repo: 'The draft merged into your default branch.' },
      ],
    },
    detailsTitle: 'Review your team and clients can run',
    details: [
      { title: 'Comments on any text', body: 'Select a word or several lines and comment. Threads show as open, resolved, text changed or outdated, so you know what’s left.' },
      { title: 'Approvals tied to a version', body: 'If the draft changes after approval, the task shows Approval out of date until someone approves again.' },
      { title: 'Require approval', body: 'Block publishing until the latest version is approved. Owners and admins can still publish anyway, and the activity says they did.' },
      { title: 'One board for the whole site', body: 'Posts, docs, changelog entries and Site Data changes move through the same four columns.' },
      { title: 'Publishing is a permission', body: 'Editors draft, reviewers approve, and only people with publish access publish. One person can hold several of these.' },
      { title: 'Agents follow the same path', body: 'The AI agent you already use can create tasks, draft them and submit them for review, on the same board as everyone else.' },
    ],
    faqs: [
      { question: 'What is an editorial workflow?', answer: 'The steps a piece of content goes through before it is live: idea, draft, review, then publish. In GitCMS, each piece of work is a content task on the site’s board, and a site’s owner can require approval before anything publishes.' },
      { question: 'Do writers need to know Git?', answer: 'No. They see tasks, drafts and a Publish button. GitCMS handles the Git work underneath.' },
      { question: 'Can a client approve without being able to publish?', answer: 'Yes. Give them the reviewer role on their site. They can comment and approve; publishing stays with the people who have publish access.' },
      { question: 'Do GitCMS approvals count for GitHub branch protection?', answer: 'When the reviewer signed in with GitHub, their approval is a real GitHub approval and counts for your branch rules. Approvals made directly on the pull request by a reviewer’s own GitHub account count in GitCMS too.' },
      { question: 'Can I preview a draft before publishing?', answer: 'Yes, if your host builds preview deployments, as Vercel and Netlify do. GitCMS finds the preview for the draft and adds a Preview site button to the task.' },
      { question: 'Can I switch between review and direct publish later?', answer: 'Yes, per site in Settings. Switching doesn’t rewrite any files.' },
    ],
    related: [
      { label: 'Editorial workflow docs', href: '/docs/features/editorial-workflow/' },
      { label: 'Roles and site access', href: '/docs/features/access-control/' },
      { label: 'Task-first AI workflows', href: '/docs/ai-mcp/task-first-workflows/' },
      { label: 'Change requests', href: '/features/change-requests/' },
    ],
    ctaTitle: 'Let your team publish, with review when you want it',
    ctaDescription: 'Connect your site, turn on review before publish, and see every task on one board.',
  },
  {
    slug: 'content-calendar',
    path: '/features/content-calendar/',
    name: 'Content calendar',
    blurb: 'Your team plans posts and schedules them',
    icon: CalendarDays,
    seoTitle: 'Content Calendar and Scheduled Publishing for Custom-Coded Sites — GitCMS',
    seoDescription: 'Your team plans posts on a calendar and schedules them on your static or custom-coded site. GitCMS publishes the reviewed version, with no cron jobs.',
    title: 'A content calendar your team can schedule without you',
    description: 'Your team and clients plan posts by dragging them onto a day, then pick the date and time a reviewed draft goes live. GitCMS publishes exactly that version and your host deploys it, with nobody waiting at a laptop.',
    demo: 'calendar',
    seeAlso: { text: 'The calendar is one view of your content tasks. The other is the board:', label: 'Editorial workflow', href: '/features/editorial-workflow/' },
    problemTitle: 'A coded site has no “publish at 9 a.m.” button, so they ask you',
    problem: [
      'On WordPress, scheduling a post is a date picker. On a site built in code the post is a file, and it goes live when it’s merged. Publishing on Thursday morning means you merge on Thursday morning, or you write a cron job that rebuilds the site and hope the draft flag was right.',
      'Planning has the same gap. The launch post, the changelog entry and the pricing change live in a spreadsheet, a chat thread or someone’s head, away from the drafts. Nobody can see that Thursday has three things on it and next week has none.',
      'Agents add to the pile. They can draft five posts in an afternoon. Without dates, all five land on the same day or never go out.',
    ],
    stepsTitle: 'From an idea to a publish time',
    steps: [
      { title: 'Your team gives the work a date', body: 'Open Content tasks and switch to Calendar. Drag a task from the Unplanned tray onto a day, or use Plan for… on the task. A planned date is a target: it reminds people, and triggers nothing.' },
      { title: 'Schedule the reviewed version', body: 'When the task is in review, open Publish and choose Schedule…. Pick a date, a time and a time zone. From a draft, Submit and schedule… sends it to review with the time already set.' },
      { title: 'It publishes on its own', body: 'At that time GitCMS publishes exactly the version you scheduled, and your host deploys it. If anyone edits the draft first, the schedule pauses until someone confirms it.', inRepo: 'gitcms-draft-57 → main' },
    ],
    showcase: {
      demo: 'board',
      title: 'The same tasks, as a board',
      description: 'Calendar and Board are two views of one page. The board shows where each task is, from idea to published; the calendar shows when. Planned dates and publish times appear on the cards in both.',
    },
    audiences: [
      { useCase: 'solo-builders', body: 'Plan a post a week and see the gaps. Write three on a quiet Sunday, schedule them, and the site keeps publishing while you’re back on the product.' },
      { useCase: 'startups', body: 'Marketing plans launch week on one calendar: the post, the changelog entry and the pricing page, each on its day. It goes out at the time they set, with no engineer waiting to publish it.' },
      { useCase: 'agencies', body: 'Each client site has its own calendar, and its Home screen leads with what’s due and what needs attention. A client can approve Thursday’s post on Monday and it still goes out on time.' },
      { useCase: 'freelancers', body: 'Schedule a client’s changes for launch day and stop being on call for it. If they edit the draft afterwards, the schedule pauses instead of publishing something nobody checked.' },
    ],
    underTheHood: {
      title: 'What a schedule does in your repo',
      intro: 'Dates and schedules are kept by GitCMS, not in your files. Your repository changes only when something publishes.',
      rows: [
        { action: 'Plan a task for a day', repo: 'Nothing. The planned date belongs to the task in GitCMS.' },
        { action: 'Schedule a publish', repo: 'Nothing yet. GitCMS notes which version of `gitcms-draft-<task number>` was reviewed.' },
        { action: 'Update the date in new entries', repo: 'One save on the draft: the publish day written into each new entry’s date field, if you tick the option.' },
        { action: 'The time arrives', repo: 'The draft merged into your default branch, the same as Publish. Your host builds and deploys it.' },
        { action: 'Someone edits after scheduling', repo: 'A new commit on the draft. The schedule pauses, and nothing is merged until it is confirmed again.' },
      ],
    },
    detailsTitle: 'Rules that keep a schedule safe',
    details: [
      { title: 'Month or week', body: 'A month grid or a week of days, Monday first. Published tasks stay on the day they went live, ticked, and a plan whose day has passed shows in red.' },
      { title: 'The exact version', body: 'A schedule holds the version that was reviewed. Any later save pauses it, and one click schedules it again.' },
      { title: 'Approval still counts', body: 'On sites that require approval, a scheduled task publishes only if it was approved before its time. Until then it reads Needs approval.' },
      { title: 'Agents plan, people decide', body: 'A connected agent can put tasks on the calendar and draft what’s due. It schedules a publish only if your account may publish, and is told to ask you first.' },
      { title: 'A Home that shows what’s due', body: 'Each site opens on the next seven days, and on what needs you: a paused schedule, a publish that didn’t go through, a plan that has passed.' },
      { title: 'Never a day late', body: 'If a publish can’t go through, GitCMS retries, then marks the task Didn’t publish. It would rather tell you than publish at the wrong time.' },
    ],
    faqs: [
      { question: 'Can I schedule a post on a static site?', answer: 'Yes. GitCMS publishes the reviewed draft at the time you set, as a change to your repo that your host deploys like any other. There is no cron job or rebuild hook to maintain.' },
      { question: 'Does scheduling work on every site?', answer: 'It works on sites that use review before publish, because a schedule publishes a reviewed draft. A site set to direct publish puts each save live straight away, so there is nothing to schedule.' },
      { question: 'What is the difference between a planned date and a schedule?', answer: 'A planned date is a target on the calendar and triggers nothing. A schedule is a publish time for a task in review, and GitCMS acts on it.' },
      { question: 'What happens if someone edits the draft after it’s scheduled?', answer: 'The schedule pauses. GitCMS only publishes the version that was scheduled, so you confirm the new one with one click.' },
      { question: 'Can an AI agent schedule a publish?', answer: 'Yes, when you say so. It shows you what would go live and is told to ask before scheduling it, and it works with your own permission to publish. On sites that require approval, nothing publishes until someone approves it.' },
      { question: 'How exact is the time?', answer: 'GitCMS checks every minute and publishes at the time you set, in the time zone you chose. The page is live once your host finishes its build.' },
      { question: 'Which plans include it?', answer: 'Every paid plan, and the 7-day free trial. The Free plan doesn’t include scheduled publishing.' },
    ],
    related: [
      { label: 'Editorial workflow', href: '/features/editorial-workflow/' },
      { label: 'Editorial workflow docs', href: '/docs/features/editorial-workflow/' },
      { label: 'SEO and AI search', href: '/features/seo/' },
      { label: 'AI agents', href: '/agents/' },
    ],
    ctaTitle: 'Put next month’s content on a calendar',
    ctaDescription: 'Connect your site, invite your team, and schedule the first publish.',
  },
  {
    slug: 'seo',
    path: '/features/seo/',
    name: 'SEO and AI search',
    blurb: 'Your team sees what to publish next',
    icon: TrendingUp,
    seoTitle: 'SEO and AEO for Custom-Coded Sites: Search Data in Your CMS — GitCMS',
    seoDescription: 'Connect Google Search Console and Bing Webmaster Tools. Your team sees each page’s searches beside its editor, turns them into tasks and checks drafts.',
    title: 'Your team sees what to fix in search, right beside the page',
    description: 'Your marketing team and clients can see which searches each page shows up for and what is worth fixing, without asking you for a report. GitCMS connects Google Search Console and Bing Webmaster Tools, and one click turns a finding into a task a writer or your agent can pick up.',
    demo: 'search',
    problemTitle: 'Google knows what to fix. The people who’d fix it can’t reach the page.',
    problem: [
      'Search Console already knows which of your pages sit on page two and what people ask before they find you. On a site built in code that rarely becomes a change, because acting on it means a spreadsheet, a ticket, and someone opening the repo.',
      'SEO plugins closed that gap on WordPress by putting the checks in the editor. Leaving WordPress meant leaving the plugin too, so titles get cut off in results, share images go missing, and nobody notices until traffic drops.',
      'Agents can make it worse. Ask one for a post and it writes without knowing what you already rank for, which page it competes with, or which search it should answer.',
    ],
    stepsTitle: 'From a search to a published fix',
    steps: [
      { title: 'Connect your search data', body: 'In Settings → SEO, connect Google Search Console, Bing Webmaster Tools, or both. GitCMS links each site to the property that covers its address. If the property is a client’s, send them a link. They sign in with their own account and need no seat.' },
      { title: 'Your team picks what to fix', body: 'The SEO page groups searches by page and marks six kinds of opportunity: near page one, few clicks, losing clicks, competing pages, no page yet, and questions. Select the ones you want and choose Add to Ideas.' },
      { title: 'Draft, check, publish', body: 'A writer or your agent drafts the change in its task. The panel beside the page shows how it will look in search results and what to fix before it goes live. It publishes like any other change.', inRepo: 'src/content/blog/metal-roof-cost.mdx' },
    ],
    showcase: {
      demo: 'seo',
      title: 'Each page’s own numbers, beside the editor',
      description: 'Open a page and its panel shows a search result preview, the checks and the pages that link to it. It also shows clicks, impressions, position and the searches the page appears for.',
    },
    audiences: [
      { useCase: 'solo-builders', body: 'A weekly habit instead of a tab you never open. See which posts are near page one, add them to Ideas, let your agent draft the fix, and read it before it goes live.' },
      { useCase: 'startups', body: 'Marketing sees which pages to work on without asking for a report, and plans them on the calendar. Engineering gets involved only when the change is real code.' },
      { useCase: 'agencies', body: 'Each client connects their own Search Console with a link, and you bring them the opportunities worth acting on. That gives you a reason to talk every month that isn’t a typo.' },
      { useCase: 'freelancers', body: 'Hand over a site with its SEO checks built in. The client sees what to fix on their own pages, and the changes still come through review if you want them to.' },
    ],
    underTheHood: {
      title: 'What search work leaves in your repo',
      intro: 'Search data stays with Google and Bing, and GitCMS reads it. Only the changes your team makes from it reach your code.',
      rows: [
        { action: 'Connect Search Console or Bing', repo: 'Nothing. The connection belongs to your GitCMS workspace, not to the site’s files.' },
        { action: 'Add to Ideas', repo: 'A content task: a GitHub issue labeled `gitcms:board`, with the search and its page in the notes.' },
        { action: 'Fix a check with Edit field', repo: 'The entry’s own field, such as `description` or the image’s alt text, in the format the file already uses.' },
        { action: 'Rename or move a page', repo: 'The file at its new path, the links to it in other entries rewritten, and a line in your redirects file if you ask for one.' },
        { action: 'Publish', repo: 'A commit on your default branch, or a draft merged after review, depending on the site’s publishing mode.' },
      ],
    },
    detailsTitle: 'What’s in it, and what isn’t',
    details: [
      { title: 'Google and Bing, kept apart', body: 'Switch between the two engines wherever search data shows. Their numbers are never added together, because they don’t measure the same thing.' },
      { title: 'Checks on every draft', body: 'Title and description length, duplicates, a missing share image, images without alt text, heading order and broken internal links. They advise and never block a publish.' },
      { title: 'Find the pages that need work', body: 'Add Clicks, Trend and Issues columns to a collection’s list, such as your blog posts, and sort by them.' },
      { title: 'Questions to answer for AI search', body: 'Searches phrased as questions are marked, with a suggestion to answer them directly on the page. That is the signal Search Console gives for AI answers. GitCMS does not track which assistants cite you.' },
      { title: 'Skills for your agent', body: 'Eleven starter workflows, such as search opportunities, a title rewrite, a blog refresher and questions to pages, that the agent you already use can follow. It can read the opportunity list itself.' },
      { title: 'Honest about the data', body: 'Search data runs about three days behind, as it does at the source. Bing reports by week, and says whether a page was crawled, not whether it is indexed.' },
    ],
    faqs: [
      { question: 'Does GitCMS replace Google Search Console?', answer: 'No. It reads your Search Console and Bing Webmaster Tools data and puts it where the work happens: beside each entry, and as a list of opportunities for the site. For crawl reports, sitemaps and manual actions you still use the tools themselves.' },
      { question: 'What does GitCMS do for AI search?', answer: 'It marks the searches phrased as questions and suggests answering them directly on the page, and its starter skills cover direct-answer intros and question pages. It does not track whether ChatGPT, Perplexity or AI Overviews cite your pages.' },
      { question: 'Does a client need a GitCMS account to connect Search Console?', answer: 'No. Choose Ask client and they get a link, sign in with their own Google account, and approve access. They don’t need a seat in your workspace.' },
      { question: 'Will the SEO checks stop me from publishing?', answer: 'No. Checks advise. On a task, a failed check asks before publishing, and you decide.' },
      { question: 'Can my agent use the search data?', answer: 'Yes. The AI agent you already use can ask for a site’s search opportunities and draft against them in a content task, with the same review as everyone else.' },
      { question: 'Does GitCMS promise better rankings?', answer: 'No. It shows you what your own search data says and makes acting on it a short job. What you publish still decides how it ranks.' },
      { question: 'Which plans include it?', answer: 'Every paid plan, and the 7-day free trial. The Free plan doesn’t include SEO checks or the Search Console and Bing Webmaster Tools connections.' },
    ],
    related: [
      { label: 'Sitemaps and internal links', href: '/docs/features/sitemaps-internal-links/' },
      { label: 'Editorial workflow', href: '/features/editorial-workflow/' },
      { label: 'AI agents', href: '/agents/' },
      { label: 'SEO, AEO and GEO glossary', href: '/glossary/#seo' },
    ],
    ctaTitle: 'Let your team see what to publish next',
    ctaDescription: 'Connect your site, then Search Console. The opportunities are grouped by page before anyone has written a word.',
  },
  {
    slug: 'change-requests',
    path: '/features/change-requests/',
    name: 'Change requests',
    blurb: 'Clients click what they want changed',
    icon: MousePointerClick,
    alpha: true,
    seoTitle: 'Website Feedback Pinned to the Page, Checked on Previews — GitCMS',
    seoDescription: 'Clients click what they want changed on your site. Your coding agent gets the feedback as one prompt, and GitCMS checks every pin on the preview.',
    title: 'Clients point at what to change, then check the fix themselves',
    description: 'With Change requests, your clients and teammates click a heading, image or section on the live site and say what should change, without a call or a screenshot from you. It reaches you or your coding agent as a GitHub issue, and when the fix has a preview, GitCMS checks every pin against it.',
    demo: 'change-requests',
    problemTitle: '“Can you make the thing on the pricing page bigger?”',
    problem: [
      'Website feedback still arrives as screenshots in email, a list in a doc, or a voice note. Half of it doesn’t say which page, and you have to go and find the element in the other half. Then the client asks whether it’s fixed, and the only way to show them is to ship it.',
      'Your team can make text edits in the editor. Plenty of feedback is about the site itself: a layout, a button, a section that should move. That’s code work, often done by a coding agent, and agents work best from exact instructions.',
    ],
    stepsTitle: 'From a click to a checked fix',
    steps: [
      { title: 'Your client points at the page', body: 'They open Change requests, choose Select element and click what needs work. Numbered pins mark each item, and one request can cover as many pages as you need.' },
      { title: 'You hand it to your agent', body: 'Submitting opens a GitHub issue with every item numbered. Copy prompt gives Claude Code, Codex or Cursor the page, element, current text and requested change for each one.', inRepo: 'GitHub issue: F1, F2, F3…' },
      { title: 'They check it on the preview', body: 'When the pull request’s preview deploys, the request opens on it. Each pin shows whether its element changed, still matches or is gone, so reviewers resolve feedback before anything ships.' },
    ],
    audiences: [
      { useCase: 'agencies', body: 'Client feedback rounds stop living in spreadsheets. Clients pin what they want, your team or agent works through the list, and the client checks the result before you ship.' },
      { useCase: 'freelancers', body: 'Get revisions you can act on: the exact element, the page and the words the client wants. Paste one prompt into your agent and reply item by item.' },
      { useCase: 'startups', body: 'Marketing and design point at the live site instead of filing vague tickets. Engineers or agents get the exact page and element, and whoever asked checks it on the preview.' },
      { useCase: 'solo-builders', body: 'Leave yourself notes on your own site as you browse it, then hand the whole list to your coding agent in one go.' },
    ],
    underTheHood: {
      title: 'What a change request is in your repo',
      intro: 'The request lands in GitHub, where you already work, and your replies show up in GitCMS.',
      rows: [
        { action: 'Submit a request', repo: 'A GitHub issue listing every item as F1, F2 and so on, with its page and element.' },
        { action: 'Copy prompt', repo: 'Instructions to work on a named branch and open a pull request that says “Closes #<issue>”.' },
        { action: 'Developer reply', repo: 'A GitHub comment that mentions F2 shows up on that item in GitCMS.' },
        { action: 'Preview', repo: 'The deployment your host built for that pull request, opened in a read-only view.' },
        { action: 'Ship', repo: 'Your normal merge and deploy. GitCMS doesn’t merge code changes for you.' },
      ],
    },
    detailsTitle: 'Feedback you or your agent can act on',
    details: [
      { title: 'Select element', body: 'Feedback attaches to the exact heading, image or button, with its page and text, not to a pixel position on a screenshot.' },
      { title: 'Many pages, one request', body: 'Collect a whole round of feedback across the site and submit it together.' },
      { title: 'Threaded replies', body: 'Reviewers reply and resolve in GitCMS. Developers answer on GitHub by mentioning F1, F2 and so on.' },
      { title: 'A prompt for your coding agent', body: 'Every open item, its page and element, and how to deliver the work so it shows up back in GitCMS. In a monorepo, the prompt keeps the agent inside the right site’s folder.' },
      { title: 'Live site or preview', body: 'Switch between the live site and the preview at any time. Works with hosts that build a preview per pull request, like Vercel and Netlify.' },
      { title: 'Previews for content too', body: 'Content tasks get a Preview site button when your host builds previews, so editors see a draft on the real website before it goes live.' },
    ],
    faqs: [
      { question: 'How is this different from a visual feedback tool?', answer: 'Feedback tools collect comments. Change requests also turn them into a GitHub issue your coding agent can work from, bring developer replies back to each item, and check the result on the preview. It sits next to the content workflow your team already uses.' },
      { question: 'Do clients need a GitHub account?', answer: 'No. They sign in to GitCMS, for example with Google, and point at the site. GitCMS opens the GitHub issue for them.' },
      { question: 'Which hosts work with previews?', answer: 'Hosts that report a deployment or commit status to GitHub for each pull request, such as Vercel and Netlify. Owners can pick the deployment source or turn previews off in Site Settings → Preview deployments.' },
      { question: 'Which coding agents work with Copy prompt?', answer: 'Any agent that can work in your repository and open a pull request, including Claude Code, Codex and Cursor. The prompt is plain text.' },
      { question: 'What do the labels on a preview mean?', answer: 'Changed on preview means the element differs from when the feedback was left, so check it before resolving. Still matches means it hasn’t changed. Target not found means the element is no longer on that page.' },
      { question: 'Is it on every plan?', answer: 'It’s in alpha and comes with every paid plan, including the 7-day free trial. On the Free plan you can open it and look around, but sending requests needs a paid plan.' },
    ],
    related: [
      { label: 'Previews and change requests docs', href: '/docs/features/editorial-workflow/' },
      { label: 'Set up coding agents', href: '/docs/ai-mcp/coding-agents-setup/' },
      { label: 'Editorial workflow', href: '/features/editorial-workflow/' },
      { label: 'GitCMS for agencies', href: '/for-agencies/' },
    ],
    ctaTitle: 'Let clients point at what they want changed',
    ctaDescription: 'Connect your site and send your first change request to your coding agent.',
  },
]

export function getFeature(slug: FeatureSlug): Feature {
  const feature = features.find((item) => item.slug === slug)
  if (!feature) throw new Error(`Unknown feature: ${slug}`)
  return feature
}
