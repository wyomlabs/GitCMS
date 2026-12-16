/**
 * Use-case pages (/for-*): one page per audience, each written around that
 * audience's own problem. Every page uses the same template
 * (components/use-case/UseCasePage.astro); only this copy changes. Mark
 * features that haven't shipped with `soon` so the page never overclaims.
 *
 * The story is the same on every page: the build is cheap now, so what a
 * team pays for each month is running the site and growing it. One loop
 * carries that: search data says what to work on, it gets a day on the
 * calendar, a person or an agent drafts it, someone reviews it, it publishes.
 */
import type { DemoName } from '@/components/mock/DemoWindow.astro'
import type { FactKey } from '@/lib/product-facts'
import { PLANS, monthlyCost, type PlanKey } from '@/lib/pricing-plans'
import type { PromptCategory } from '@/components/resources/resource-mdx-components'
import type { TestimonialPersona } from '@/lib/testimonials'

export type UseCaseSlug = 'agencies' | 'freelancers' | 'startups' | 'solo-builders'

type Point = { title: string; body: string }

/**
 * What this audience would use instead. Columns and answers come from the
 * checked product entries (`content/products/`); `rows` picks the facts that
 * decide it for them and says each in their words.
 */
export type UseCaseComparison = {
  title: string
  description: string
  rows: ReadonlyArray<{ fact: FactKey; label: string }>
  /** Product ids, each with when it's the better pick. Each has a `/compare/gitcms-vs-<id>/` page. */
  others: ReadonlyArray<{ product: string; when: string }>
  /** The plan for a single site, when the page's own `plan` is the one for many. */
  oneSitePlan?: PlanKey
  /** When this audience needs no CMS at all. */
  noCms: string
}

export type UseCase = {
  slug: UseCaseSlug
  path: `/for-${UseCaseSlug}/`
  name: string
  /** One line for menus and the /for picker. */
  blurb: string
  seoTitle: string
  seoDescription: string
  title: string
  description: string
  /** Product demo under the hero, and the one beside the workflow steps. */
  heroDemo: DemoName
  painsTitle: string
  pains: ReadonlyArray<Point>
  workflowTitle: string
  workflowDescription: string
  steps: ReadonlyArray<Point & { soon?: boolean }>
  workflowDemo: DemoName
  /** One more feature this audience cares about, with its demo. */
  showcase?: { eyebrow: string; title: string; body: string; href: string; demo: DemoName }
  featuresTitle: string
  features: ReadonlyArray<Point & { soon?: boolean }>
  comparison: UseCaseComparison
  promptCategory: PromptCategory
  promptsTitle: string
  testimonial?: TestimonialPersona
  /** Starting point for the cost comparator sliders. */
  cost: { sites: number; editors: number }
  plan: PlanKey
  faqs: ReadonlyArray<{ question: string; answer: string }>
  related: ReadonlyArray<{ label: string; href: string }>
  ctaTitle: string
  ctaDescription: string
}

/**
 * The number of client sites from which Agency costs less than Team, worked
 * out from the plans so the freelancers' answer can't drift from the prices.
 */
const agencyCheaperFrom = (() => {
  const team = PLANS.find((plan) => plan.key === 'team')
  const agency = PLANS.find((plan) => plan.key === 'agency')
  if (!team || !agency) throw new Error('Team and Agency plans are required')
  for (let sites = 1; sites <= 50; sites += 1) {
    if (monthlyCost(agency, sites) < monthlyCost(team, sites)) return sites
  }
  throw new Error('Agency is never cheaper than Team')
})()
const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const agencyFromWord = NUMBER_WORDS[agencyCheaperFrom] ?? String(agencyCheaperFrom)

export const useCases: ReadonlyArray<UseCase> = [
  {
    slug: 'agencies',
    path: '/for-agencies/',
    name: 'Agencies',
    blurb: 'Run every client site after launch',
    seoTitle: 'CMS for Agencies: Run, Edit, and Grow Client Sites — GitCMS',
    seoDescription: 'Build client sites with Claude Code, Astro or Next.js, then run them with GitCMS: clients edit and approve, you review, and search data shows what to publish next.',
    title: 'Run every client site after launch, without WordPress',
    description: 'Your agent builds a custom client site in a day. GitCMS is what you run it with afterwards: a safe editor for each client, one workspace for every site, and the search data to bring each client their next improvement.',
    heroDemo: 'fleet',
    painsTitle: 'The build takes a day. The site is yours for years.',
    pains: [
      { title: 'You become the client’s content operator', body: 'Every typo, photo swap and blog post turns into a task for your team: too small to bill, too frequent to ignore.' },
      { title: 'The retainer lost its reason', body: 'A WordPress care plan sold patching and plugin updates. A coded site has nothing to patch, so that line leaves the invoice, unless something the client can see takes its place.' },
      { title: 'Twenty sites, no overview', body: 'Who can edit which site, what’s waiting for approval, what went live last week: it’s spread across email, Slack and twenty repositories.' },
    ],
    workflowTitle: 'A month of running a client site',
    workflowDescription: 'Setup is one prompt and one invite. After that the same loop runs on every site you look after.',
    steps: [
      { title: 'Set up once', body: 'Your coding agent runs the GitCMS CLI in the client’s repository, and you invite the client to that one site. They sign in with Google; they don’t need a GitHub account.' },
      { title: 'Clients handle the routine', body: 'Copy, photos, prices and posts are edited visually. With review before publish, their changes wait for your approval before they go live.' },
      { title: 'Bring them what to publish next', body: 'The client connects Search Console with a link. Their SEO page shows the pages near page one and the questions people ask; add the good ones to Ideas and give each a day on the calendar.' },
      { title: 'Bigger asks arrive pinned', body: 'Clients pin feedback on the page. Your agent picks it up with a copied prompt, and GitCMS checks the fix on the preview deployment.' },
    ],
    workflowDemo: 'search',
    showcase: {
      eyebrow: 'Change requests',
      title: 'Feedback pinned to the page, not buried in email',
      body: 'Clients click the thing they want changed. Each pin becomes a change request your coding agent can pick up with one copied prompt. When the fix deploys, GitCMS checks every pin against the preview.',
      href: '/features/change-requests/',
      demo: 'change-requests',
    },
    featuresTitle: 'Built for a portfolio of client sites',
    features: [
      { title: 'Every client site, one workspace', body: 'See every site, review and agent at a glance. Use separate workspaces when a client needs full separation.' },
      { title: 'Access scoped per site', body: 'Each client sees only their own site. No shared developer accounts, no access to your other clients.' },
      { title: 'Review before publish', body: 'Turn it on per site when client or agent changes need your approval before they go live.' },
      { title: 'Search data per client', body: 'Each client connects their own Search Console or Bing with a link, without a seat. You see the opportunities; they see why the next post matters.' },
      { title: 'A calendar and a schedule', body: 'Plan each site’s month and schedule the client’s launch for the day they announced. If anyone edits the draft afterwards, the schedule pauses.' },
      { title: 'Their agents, your rules', body: 'A client’s ChatGPT or Claude can draft through MCP. On sites with review before publish, its drafts wait for a person like everyone else’s.' },
    ],
    comparison: {
      title: 'What you’d hand the client instead',
      description: 'Most agencies weigh a coded site against WordPress or a visual builder. These are the answers that decide who does the work after launch.',
      rows: [
        { fact: 'nonGitUsers', label: 'Clients sign in on their own' },
        { fact: 'review', label: 'You approve before it goes live' },
        { fact: 'comments', label: 'Clients comment on drafts' },
        { fact: 'searchData', label: 'Search data to bring to the client' },
        { fact: 'mcp', label: 'Your agents can edit content' },
        { fact: 'storage', label: 'Where the client’s content lives' },
        { fact: 'price', label: 'Price' },
      ],
      others: [
        { product: 'wordpress', when: 'The client needs a shop, memberships or a plugin you can’t replace.' },
        { product: 'webflow', when: 'Your designers build in the browser and don’t work in code.' },
        { product: 'framer', when: 'The site is mostly design and motion, and the client rarely publishes.' },
      ],
      noCms: 'The client never edits, and pays you for every change.',
    },
    promptCategory: 'handoff',
    promptsTitle: 'Prompts for your next client site',
    testimonial: 'agency',
    cost: { sites: 12, editors: 12 },
    plan: 'agency',
    faqs: [
      { question: 'Do clients need a GitHub account?', answer: 'No. Invited clients can sign in with Google and work entirely in the GitCMS interface. Only the people who connect repositories need GitHub.' },
      { question: 'Can clients break the site?', answer: 'Clients edit content fields and Markdown, not components or layout. With review before publish turned on, their changes wait for your approval before going live.' },
      { question: 'Do clients add to the bill?', answer: 'Not on the Agency plan, which has no limit on people. Reviewers and viewers are free on every plan, so a client who only approves never counts.' },
      { question: 'How do agencies charge for this?', answer: 'That is yours to decide. Some fold GitCMS into a monthly plan that covers the client’s editor, review of their changes and a regular look at their search data; others pass the cost on, or give the client their own workspace and billing.' },
      { question: 'Does this work for sites built with Claude Code, Codex, or Cursor?', answer: 'Yes, as long as the site lives in a Git repository and loads its editable content from Markdown or MDX. Your coding agent can move hardcoded copy into collections and set up GitCMS for you.' },
      { question: 'What happens when a client leaves?', answer: 'You remove their access. Their content was always plain files in their repository, so there is nothing to export.' },
    ],
    related: [
      { label: 'Roles and site access', href: '/docs/features/access-control/' },
      { label: 'SEO and AEO', href: '/features/seo/' },
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'GitCMS vs WordPress', href: '/compare/gitcms-vs-wordpress/' },
    ],
    ctaTitle: 'Run your next client site with GitCMS',
    ctaDescription: 'Connect a client repository, invite the client, and plan the first month.',
  },
  {
    slug: 'freelancers',
    path: '/for-freelancers/',
    name: 'Freelancers',
    blurb: 'Let clients edit, keep the code yours',
    seoTitle: 'CMS for Freelancers: Client Edits and SEO in One Place — GitCMS',
    seoDescription: 'Built a custom client site with code or an AI coding agent? GitCMS gives clients a simple visual editor, and shows you both what to publish next.',
    title: 'Let clients edit the site you built, without calling you for every change',
    description: 'You built it fast with Astro or Next.js, maybe with Claude Code. Now the client needs to update prices, photos and posts. GitCMS gives them a simple editor on top of their repository, shows you both what their search data says to publish next, and leaves you the work worth billing.',
    heroDemo: 'editor',
    painsTitle: 'Small client edits cost more than they look',
    pains: [
      { title: 'Five-minute edits, all week', body: 'A new phone number on Tuesday, a photo swap on Friday. Each one is five minutes of work and an hour of lost focus.' },
      { title: 'Git isn’t a handover', body: 'Clients won’t learn branches and pull requests, and you don’t want them in your codebase anyway.' },
      { title: 'Builders cost you the code', body: 'Webflow or WordPress give clients an editor, but you give up the speed, the ownership and the stack you’d rather work in.' },
    ],
    workflowTitle: 'From launch to a site the client runs',
    workflowDescription: 'No rebuild and no migration. GitCMS works on the repository you already shipped.',
    steps: [
      { title: 'Set up with one prompt', body: 'Paste the setup prompt into your coding agent. It runs the GitCMS CLI, checks the content folders and commits the setup.' },
      { title: 'Invite your client', body: 'They sign in with Google and see only their site, in fields that match the pages they know.' },
      { title: 'They make the routine changes', body: 'Text, images and posts. Every save is a commit, so anything can be rolled back.' },
      { title: 'You approve, and plan what’s next', body: 'With review before publish you check their changes, or schedule them for the client’s launch day. Their search data shows which page to suggest next.' },
    ],
    workflowDemo: 'review',
    featuresTitle: 'Everything a client site needs after launch',
    features: [
      { title: 'An editor that matches the site', body: 'Structured fields for prices, hours and photos, plus a visual editor for Markdown and MDX pages.' },
      { title: 'Review before publish', body: 'Approve client changes before they ship, per site, when you need to.' },
      { title: 'Change requests', body: 'Clients pin feedback to the page instead of sending screenshots with arrows.' },
      { title: 'Scheduled publishing', body: 'Set a change to go live on the client’s launch day. If they edit it afterwards, the schedule pauses instead of publishing something nobody checked.' },
      { title: 'Search data you can both see', body: 'The client connects Search Console with a link. You both see which pages are close to page one, which gives you a reason to talk that isn’t a typo.' },
      { title: 'The content stays theirs', body: 'Plain files in their repository. If they stop using GitCMS, nothing needs exporting.' },
    ],
    comparison: {
      title: 'What else you could hand over',
      description: 'You’re one person, so the question is what keeps coming back to you after the invoice is paid.',
      rows: [
        { fact: 'hosting', label: 'What you keep running' },
        { fact: 'nonGitUsers', label: 'The client signs in on their own' },
        { fact: 'review', label: 'You see a change before it’s live' },
        { fact: 'dataFiles', label: 'Menus, hours and settings as forms over your files' },
        { fact: 'scheduling', label: 'Posts go out on a set day' },
        { fact: 'storage', label: 'Where the content lives' },
        { fact: 'price', label: 'Price' },
      ],
      others: [
        { product: 'wordpress', when: 'The client already knows it, or needs a plugin you can’t replace.' },
        { product: 'squarespace', when: 'A template will do, and the client wants the site, hosting and shop on one bill.' },
        { product: 'decap-cms', when: 'The budget is zero, and you’re happy to host and update the admin page yourself.' },
      ],
      oneSitePlan: 'team',
      noCms: 'The site changes once a year, and you don’t mind making the edit.',
    },
    promptCategory: 'handoff',
    promptsTitle: 'Prompts for a client site',
    testimonial: 'agency',
    cost: { sites: 4, editors: 4 },
    plan: 'agency',
    faqs: [
      { question: 'Do my clients need to learn Git?', answer: 'No. Clients edit visually and sign in with Google. Git stays underneath; they never see branches, commits or your codebase.' },
      { question: 'Which plan does a freelancer need?', answer: `Solo covers a site only you edit. When a client edits too, that site needs Team, which has no limit on people. From ${agencyFromWord} client sites, Agency costs less than Team. A client who only approves is a reviewer, and reviewers are free on every plan.` },
      { question: 'Will GitCMS change my site’s code?', answer: 'No. Setup adds a .gitcms configuration folder to the repository. Your components, build and hosting stay as they are.' },
      { question: 'What if a client makes a mistake?', answer: 'Every save is a commit, so any change can be rolled back. Turn on review before publish if you want to approve changes before they go live.' },
      { question: 'My client site was built with Claude Code. Will it work?', answer: 'Yes, if the site is in a Git repository and loads its editable content from Markdown or MDX. If copy is hardcoded in components, your agent can move it into collections first.' },
    ],
    related: [
      { label: 'Quick start', href: '/docs/getting-started/quick-start/' },
      { label: 'Editorial workflow', href: '/features/editorial-workflow/' },
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'Make a site client-editable', href: '/prompts/make-site-client-editable/' },
    ],
    ctaTitle: 'Give your next client a site they can run',
    ctaDescription: 'Connect the client’s repository, invite them, and let routine edits stop coming back to you.',
  },
  {
    slug: 'startups',
    path: '/for-startups/',
    name: 'Startups',
    blurb: 'Website changes without engineering tickets',
    seoTitle: 'CMS for Startups: SEO and Content Without Dev Tickets — GitCMS',
    seoDescription: 'Your website lives in a repo. GitCMS lets marketing plan, edit and schedule changes, review what agents draft, and see which pages search says to work on.',
    title: 'Your website is code. Changing it shouldn’t need an engineer.',
    description: 'Marketing plans the calendar, edits visually and publishes on schedule. Agents draft through the same review. Search data from Google and Bing shows which pages to work on next.',
    heroDemo: 'review',
    painsTitle: 'The website became an engineering queue',
    pains: [
      { title: 'Engineers became the publishing layer', body: 'Marketing writes in a doc, files a ticket and waits for a deploy. Launches slip on copy changes.' },
      { title: 'AI made changes cheap, not safe', body: 'An agent can edit fifty files in a minute. Without a review step, nobody notices the wrong price until a customer does.' },
      { title: 'Leaving the builder cost marketing its editor', body: 'Moving the site to Astro or Next.js gave you speed and one design system. It also took away the place marketing used to plan and publish from.' },
    ],
    workflowTitle: 'How a launch week ships',
    workflowDescription: 'Marketing, founders and agents work in one flow. Engineering stays out of it unless the change is real code.',
    steps: [
      { title: 'Plan it on the calendar', body: 'The post, the changelog entry and the pricing change each get a day. Ideas come from the team, or from the searches your pages are close to ranking for.' },
      { title: 'Draft visually or with an agent', body: 'Write in the editor, or let ChatGPT or Claude draft through MCP in the same content task, following the skills you’ve written for your site.' },
      { title: 'Review on a real preview', body: 'GitCMS finds the preview deployment your host builds. Reviewers comment inline and approve.' },
      { title: 'Publish on schedule', body: 'Publish now, or pick the time you announced. The approved version is committed to your default branch, and your CI deploys it like any other push.' },
    ],
    workflowDemo: 'calendar',
    featuresTitle: 'One place for every website change',
    features: [
      { title: 'Roles and reviews', body: 'Editors draft, reviewers approve. Review before publish keeps unapproved changes off the live site.' },
      { title: 'Content calendar', body: 'See the month, drag ideas onto days, and spot the week with nothing on it before it arrives.' },
      { title: 'Scheduled publishing', body: 'A reviewed change goes live at the time you set. A later edit pauses it, so nothing unreviewed goes out.' },
      { title: 'Search data beside each page', body: 'Clicks, position and the searches a page shows for, from Google or Bing, next to its editor. The SEO page lists what’s worth acting on.' },
      { title: 'Agents with the same rules', body: 'ChatGPT, Claude and personal agents draft through MCP into content tasks, not straight into production.' },
      { title: 'Fields that protect the design', body: 'Marketing edits content fields and Markdown, not components, so a copy change can’t break the layout.' },
    ],
    comparison: {
      title: 'The other ways to get marketing out of the queue',
      description: 'A headless CMS or a move back to a builder also gives marketing an editor. Here’s how each handles the work, and what it costs.',
      rows: [
        { fact: 'storage', label: 'Where your content lives' },
        { fact: 'review', label: 'Approval before publish' },
        { fact: 'comments', label: 'Comments on drafts' },
        { fact: 'scheduling', label: 'Publish at the announced time' },
        { fact: 'searchData', label: 'Search data beside each page' },
        { fact: 'mcp', label: 'Agents can draft content' },
        { fact: 'price', label: 'Price' },
      ],
      others: [
        { product: 'contentful', when: 'The same content feeds several apps and regions, and there’s budget for a platform.' },
        { product: 'sanity', when: 'Engineers want to model content for more than one website or app.' },
        { product: 'webflow', when: 'Marketing should design pages too, and the site can leave your repository.' },
      ],
      noCms: 'Engineers write all the copy, and a pull request is fast enough.',
    },
    promptCategory: 'content',
    promptsTitle: 'Prompts for everyday website changes',
    testimonial: 'startup',
    cost: { sites: 1, editors: 6 },
    plan: 'team',
    faqs: [
      { question: 'Does marketing need to learn Git?', answer: 'No. They edit visually and move work through drafts, review and publishing. Git stays underneath.' },
      { question: 'We moved the site off Webflow. What does marketing use now?', answer: 'GitCMS, on top of the same repository. Pages, posts and site data such as menus and pricing tables open as documents and forms, with a calendar and a review step, and every publish is a commit.' },
      { question: 'Can AI agents publish to our live site?', answer: 'Only if you let it, and only if your own account may publish. On sites with review before publish, it drafts in a task, shows you what would go live, and is told to ask you before publishing. Require approval on a site and no agent can publish without one.' },
      { question: 'Do we have to change our build or hosting?', answer: 'No. GitCMS commits to your repository and your existing CI and hosting deploy those commits as usual. There is no content database or API to add.' },
      { question: 'What can marketing change without engineering?', answer: 'Anything that lives in content: pages, posts, docs, changelog entries, and site data like menus, footers and pricing tables. Components and layout stay with engineering.' },
      { question: 'Our marketing site, docs and blog share one repository. Does that work?', answer: 'Yes. GitCMS treats each one as its own site, with its own content folders, settings, board and access, even inside one repository. The GitCMS CLI finds all of them in one run.' },
    ],
    related: [
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'Editorial workflow', href: '/features/editorial-workflow/' },
      { label: 'SEO and AEO', href: '/features/seo/' },
      { label: 'AI agents', href: '/agents/' },
    ],
    ctaTitle: 'Take the website out of the engineering queue',
    ctaDescription: 'Connect the repository behind your site and let marketing, founders and AI agents work through one reviewable flow.',
  },
  {
    slug: 'solo-builders',
    path: '/for-solo-builders/',
    name: 'Solo builders',
    blurb: 'Publish the content that gets your product found',
    seoTitle: 'CMS for Solo Builders: Grow Your Blog, Docs, and SEO — GitCMS',
    seoDescription: 'Built your product site with a coding agent? GitCMS helps solo builders keep the blog, docs and changelog publishing, with search data, agent drafts and a calendar.',
    title: 'People find your product through what you publish. Keep publishing.',
    description: 'Search results and AI answers send people to your posts, docs and changelog. GitCMS puts your search data, your agent and a content calendar on top of your repository, so content stops being the thing you skip.',
    heroDemo: 'seo',
    painsTitle: 'When you’re the whole team, content is the first thing to slip',
    pains: [
      { title: 'The product always wins', body: 'You know posts and docs bring in signups. But when a release is due, the changelog entry and the how-to guide are what get skipped.' },
      { title: 'You can’t see what’s working', body: 'Search Console is a tab you never open. You don’t know which pages sit on page two, or which questions people are searching for.' },
      { title: 'Agents write fast, but blind', body: 'Ask your coding agent for a post and it writes straight into the repo: no target query, no meta description, no internal links, and nobody checking before deploy.' },
    ],
    workflowTitle: 'From search data to a published post',
    workflowDescription: 'One loop you can run every week, in less time than it takes to open the codebase.',
    steps: [
      { title: 'Spot the opportunity', body: 'Connect Google Search Console or Bing Webmaster Tools. The SEO page lists the searches stuck near page one, grouped by page, and adds them to Ideas in one click.' },
      { title: 'Draft with your agent', body: 'Claude or ChatGPT drafts through GitCMS, in your collections and your CONTENT.md voice, inside the content task. Not loose files in your repo.' },
      { title: 'Check it before it ships', body: 'A search preview and page checks on the draft: titles and descriptions cut off in results, a missing share image, images without a description, skipped heading levels.' },
      { title: 'Publish, or line up the next few', body: 'Approve the change and GitCMS commits it. With review before publish on, you can also schedule posts for the weeks ahead, and your host deploys each one on its day.' },
    ],
    workflowDemo: 'search',
    featuresTitle: 'An SEO and AEO workflow, without the plugin',
    features: [
      { title: 'Search data next to the page', body: 'Clicks, impressions, position and the searches the page you’re editing shows for, from Google or Bing, with what to improve.' },
      { title: 'Pre-publish SEO checks', body: 'A search preview and page checks on every draft, before anything goes live.' },
      { title: 'Skills for your agent', body: 'Eleven starter workflows, such as a title rewrite, a blog refresher and questions to pages, that any connected agent follows.' },
      { title: 'A calendar that keeps the cadence', body: 'Give each idea a day and see the gaps. Write three posts on a quiet Sunday and let them go out one a week.' },
      { title: 'Your agent, with a review step', body: 'Agents draft through MCP into content tasks, and you read the change before it publishes.' },
      { title: 'No CMS to run', body: 'No database, no API and no migration. If you leave, your content is already plain files in your repo.' },
    ],
    comparison: {
      title: 'What else you’d publish with',
      description: 'You can put the blog on another tool, or keep asking your agent to edit the repo. The difference is whether anything tells you what to write next.',
      rows: [
        { fact: 'storage', label: 'Where your posts live' },
        { fact: 'searchData', label: 'Shows what people search' },
        { fact: 'mcp', label: 'Your agent can draft in it' },
        { fact: 'scheduling', label: 'Write three, publish one a week' },
        { fact: 'review', label: 'Check a draft before it’s live' },
        { fact: 'mdx', label: 'Works with your MDX components' },
        { fact: 'price', label: 'Price' },
      ],
      others: [
        { product: 'ghost', when: 'You want a newsletter or paid memberships in the same place as the blog.' },
        { product: 'notion-sites', when: 'You already write in Notion, and the site can look like Notion.' },
        { product: 'pages-cms', when: 'You want free, open-source forms over your repo, and every save can go straight live.' },
      ],
      noCms: 'You’re the only one who writes, and you already know what to write next.',
    },
    promptCategory: 'seo',
    promptsTitle: 'SEO and AEO prompts for your agent',
    testimonial: 'solo',
    cost: { sites: 2, editors: 1 },
    plan: 'solo',
    faqs: [
      { question: 'Does GitCMS help with SEO and AEO?', answer: 'It gives you the workflow around them: your agent drafting in a content task, structured fields for titles and descriptions, and prompts for direct-answer intros, meta descriptions and internal links. Search data from Google and Bing sits next to each page, with checks on every draft before it publishes. It doesn’t promise rankings; it makes publishing good pages a habit.' },
      { question: 'Is GitCMS too much for a one-person project?', answer: 'No. It connects to the repository you already have and adds no database or infrastructure. If you only publish occasionally, use it just for the editor and ignore the rest.' },
      { question: 'Is this an AI writer?', answer: 'No. GitCMS is where people and agents edit, review and publish website changes. Your agent can draft inside it, but you decide the angle, the quality and what goes live.' },
      { question: 'Can I schedule posts?', answer: 'Yes, on a site that uses review before publish: a task in review can publish at a time you choose. A site set to direct publish commits each save straight away, so there is nothing to schedule.' },
      { question: 'Can I run blog, docs and changelog together?', answer: 'Yes. As long as each one is a collection of Markdown or MDX files in your repo, they all run from the same workspace.' },
      { question: 'Why not keep using Markdown files and my editor?', answer: 'You can, and many builders do. GitCMS helps when publishing keeps slipping, when you want an agent to draft without editing the repo directly, or when you want your search data to pick the next post.' },
    ],
    related: [
      { label: 'SEO and AEO', href: '/features/seo/' },
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'AI agents', href: '/agents/' },
      { label: 'SEO, AEO and GEO glossary', href: '/glossary/#seo' },
    ],
    ctaTitle: 'Keep your product site publishing while you keep building',
    ctaDescription: 'Connect the repository behind your site and run your blog, docs and changelog from one reviewable workflow.',
  },
]

export function getUseCase(slug: UseCaseSlug): UseCase {
  const useCase = useCases.find((candidate) => candidate.slug === slug)
  if (!useCase) throw new Error(`Unknown use case: ${slug}`)
  return useCase
}
