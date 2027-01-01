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
 * decide it for them and says each in their words. Prices are left to the cost
 * section further down the page.
 */
export type UseCaseComparison = {
  title: string
  description: string
  rows: ReadonlyArray<{ fact: FactKey; label: string }>
  /** Product ids, each with when it's the better pick. Each has a `/compare/gitcms-vs-<id>/` page. */
  others: ReadonlyArray<{ product: string; when: string }>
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
    title: 'Hand every client site to its client, without WordPress',
    description: 'You built the site in code. Now the client edits it, so the small requests stop landing on you. Every client site sits in one workspace, and search data shows what to suggest to each client next.',
    heroDemo: 'fleet',
    painsTitle: 'The build takes a day. The site is yours for years.',
    pains: [
      { title: 'You become the client’s content operator', body: 'Every typo, photo swap and blog post turns into a task for your team. Each one is too small to bill and too frequent to ignore.' },
      { title: 'The retainer lost its reason', body: 'A WordPress care plan sold patching and plugin updates. A coded site has nothing to patch. That line leaves the invoice unless something the client can see takes its place.' },
      { title: 'Twenty sites, no overview', body: 'Who can edit which site? What’s waiting for approval? What went live last week? The answers are spread across email, Slack and twenty repos.' },
    ],
    workflowTitle: 'A month of running a client site',
    workflowDescription: 'You set up with your agent and send one invite. After that, every site you look after runs the same way.',
    steps: [
      { title: 'Set up once', body: 'Your coding agent sets up GitCMS in the client’s repo, and you invite the client to that one site. They sign in with Google and don’t need a GitHub account.' },
      { title: 'Clients handle the routine', body: 'Clients edit text, photos, prices and posts visually. With review before publish, their changes wait for your approval before they go live.' },
      { title: 'Bring them what to publish next', body: 'The client connects Search Console with a link. Their SEO page shows the pages near page one and the questions people ask. Add the good ones to Ideas and give each a day on the calendar.' },
      { title: 'Bigger asks arrive pinned', body: 'Clients pin feedback on the page. Your agent picks it up with a copied prompt, and GitCMS checks the fix on a preview of the site.' },
    ],
    workflowDemo: 'search',
    showcase: {
      eyebrow: 'Change requests',
      title: 'Feedback pinned to the page, not buried in email',
      body: 'Clients click the thing they want changed. Each pin becomes a change request, a task on that exact spot. Your coding agent picks it up with one copied prompt, and GitCMS checks every pin against the preview.',
      href: '/features/change-requests/',
      demo: 'change-requests',
    },
    featuresTitle: 'Built for a portfolio of client sites',
    features: [
      { title: 'Every client site, one workspace', body: 'See every site, review and agent in one place. Use separate workspaces when a client needs full separation.' },
      { title: 'Access scoped per site', body: 'Each client sees only their own site. No shared developer accounts, no access to your other clients.' },
      { title: 'Review before publish', body: 'Turn it on for any site where client or agent changes need your approval before they go live.' },
      { title: 'Search data per client', body: 'Each client connects their own Search Console or Bing with a link, without a seat. You see the opportunities; they see why the next post matters.' },
      { title: 'A calendar and a schedule', body: 'Plan each site’s month and schedule the client’s launch for the day they announced. If anyone edits the draft afterwards, the schedule pauses.' },
      { title: 'Their agents, your rules', body: 'A client can connect their own ChatGPT or Claude to draft changes. On sites with review before publish, those drafts wait for a person like everyone else’s.' },
    ],
    comparison: {
      title: 'What you’d hand the client instead',
      description: 'Most agencies weigh a coded site against WordPress or a visual builder. These answers decide who does the work after launch.',
      rows: [
        { fact: 'nonGitUsers', label: 'Clients sign in on their own' },
        { fact: 'review', label: 'You approve before it goes live' },
        { fact: 'comments', label: 'Clients comment on drafts' },
        { fact: 'searchData', label: 'Search data to bring to the client' },
        { fact: 'mcp', label: 'Your agents can edit content' },
        { fact: 'storage', label: 'Where the client’s content lives' },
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
      { question: 'Do clients need a GitHub account?', answer: 'No. Invited clients can sign in with Google and do all their work in GitCMS. Only the people who connect a site’s repo need GitHub.' },
      { question: 'Can clients break the site?', answer: 'Clients edit the words, images and fields, not your components or layout. With review before publish turned on, their changes wait for your approval before going live.' },
      { question: 'Do clients add to the bill?', answer: 'Not on the Agency plan, which has no limit on people. Reviewers and viewers are free on every paid plan, so a client who only approves never counts.' },
      { question: 'How do agencies charge for this?', answer: 'That is yours to decide. Some fold GitCMS into a monthly plan that covers the client’s editor, review of their changes and a regular look at their search data; others pass the cost on, or give the client their own workspace and billing.' },
      { question: 'Does this work for sites built with Claude Code, Codex, or Cursor?', answer: 'Yes, as long as the site’s code is in a Git repo and its editable content comes from Markdown or MDX files. Your coding agent can move hardcoded text into those files and set up GitCMS for you.' },
      { question: 'What happens when a client leaves?', answer: 'You remove their access. Their content was always plain files in the site’s code, so there is nothing to export.' },
    ],
    related: [
      { label: 'Roles and site access', href: '/docs/features/access-control/' },
      { label: 'SEO and AI search', href: '/features/seo/' },
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'GitCMS vs WordPress', href: '/compare/gitcms-vs-wordpress/' },
    ],
    ctaTitle: 'Run your next client site with GitCMS',
    ctaDescription: 'Connect a client’s site, invite the client and plan the first month.',
  },
  {
    slug: 'freelancers',
    path: '/for-freelancers/',
    name: 'Freelancers',
    blurb: 'Let clients edit, keep the code yours',
    seoTitle: 'CMS for Freelancers: Client Edits and SEO in One Place — GitCMS',
    seoDescription: 'Built a custom client site with code or an AI coding agent? GitCMS gives clients a simple visual editor, and shows you both what to publish next.',
    title: 'You built the site. Now your client can edit it.',
    description: 'Your client changes prices, photos and posts in a simple editor, without calling you. You keep the code and the work worth billing. Search data shows you both what to publish next.',
    heroDemo: 'editor',
    painsTitle: 'Small client edits cost more than they look',
    pains: [
      { title: 'Five-minute edits, all week', body: 'A new phone number on Tuesday, a photo swap on Friday. Each one is five minutes of work and an hour of lost focus.' },
      { title: 'A code login isn’t a handover', body: 'Clients won’t learn developer tools, and you don’t want them in your code anyway.' },
      { title: 'Builders cost you the code', body: 'Webflow or WordPress give clients an editor, but you give up the speed, the ownership and the stack you’d rather work in.' },
    ],
    workflowTitle: 'From launch to a site the client runs',
    workflowDescription: 'No rebuild and nothing to migrate. GitCMS works on the site you already shipped.',
    steps: [
      { title: 'Set up with your agent', body: 'Paste the setup prompt into your coding agent. It finds your content, sets up GitCMS and saves that setup to your code.' },
      { title: 'Invite your client', body: 'They sign in with Google and see only their site, in fields that match the pages they know.' },
      { title: 'They make the routine changes', body: 'Text, images and posts. Every change is saved to the site’s code, so anything can be rolled back.' },
      { title: 'You approve, and plan what’s next', body: 'With review before publish you check their changes, or schedule them for the client’s launch day. Their search data shows which page to suggest next.' },
    ],
    workflowDemo: 'review',
    featuresTitle: 'Everything a client site needs after launch',
    features: [
      { title: 'An editor that matches the site', body: 'Form fields for prices, hours and photos, plus a visual editor for pages and posts.' },
      { title: 'Review before publish', body: 'Approve client changes before they go live, on the sites where you need to.' },
      { title: 'Change requests', body: 'Clients pin what they want changed on the page itself, instead of sending screenshots with arrows.' },
      { title: 'Scheduled publishing', body: 'Set a change to go live on the client’s launch day. If they edit it afterwards, the schedule pauses instead of publishing something nobody checked.' },
      { title: 'Search data you can both see', body: 'The client connects Search Console with a link. You both see which pages are close to page one, which gives you a reason to talk that isn’t a typo.' },
      { title: 'The content stays theirs', body: 'Plain files in the site’s code. If they stop using GitCMS, there is nothing to export.' },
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
      ],
      others: [
        { product: 'wordpress', when: 'The client already knows it, or needs a plugin you can’t replace.' },
        { product: 'squarespace', when: 'A template will do, and the client wants the site, hosting and shop on one bill.' },
        { product: 'decap-cms', when: 'The budget is zero, and you’re happy to host and update the admin page yourself.' },
      ],
      noCms: 'The site changes once a year, and you don’t mind making the edit.',
    },
    promptCategory: 'handoff',
    promptsTitle: 'Prompts for a client site',
    testimonial: 'agency',
    cost: { sites: 4, editors: 4 },
    plan: 'agency',
    faqs: [
      { question: 'Do my clients need to learn Git?', answer: 'No. Clients sign in with Google and edit visually. They never see Git or your code.' },
      { question: 'Which plan does a freelancer need?', answer: `Solo covers a site only you edit. When a client edits too, that site needs Team, which has no limit on people. From ${agencyFromWord} client sites, Agency costs less than Team. A client who only approves is a reviewer, and reviewers are free on every paid plan.` },
      { question: 'Will GitCMS change my site’s code?', answer: 'No. Setup adds a .gitcms settings folder to your repo. Your components, build and hosting stay as they are.' },
      { question: 'What if a client makes a mistake?', answer: 'Every change is saved to the site’s history, so you can roll it back. Turn on review before publish if you want to approve changes before they go live.' },
      { question: 'My client site was built with Claude Code. Will it work?', answer: 'Yes, if the site’s code is in a Git repo and its editable content comes from Markdown or MDX files. If text is hardcoded in components, your agent can move it into those files first.' },
    ],
    related: [
      { label: 'Quick start', href: '/docs/getting-started/quick-start/' },
      { label: 'Editorial workflow', href: '/features/editorial-workflow/' },
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'Make a site client-editable', href: '/prompts/make-site-client-editable/' },
    ],
    ctaTitle: 'Give your next client a site they can run',
    ctaDescription: 'Connect the client’s site and invite them, so routine edits stop coming back to you.',
  },
  {
    slug: 'startups',
    path: '/for-startups/',
    name: 'Startups',
    blurb: 'Website changes without engineering tickets',
    seoTitle: 'CMS for Startups: SEO and Content Without Dev Tickets — GitCMS',
    seoDescription: 'Your website is code. GitCMS lets marketing plan, edit and schedule changes, review what agents draft, and see which pages search says to work on.',
    title: 'You built the site in code. Now hand it to your marketing team.',
    description: 'Your marketing team edits the website without filing a ticket with engineering. They plan the month, edit visually and publish on schedule. Your AI agent drafts, and search data shows which pages need work.',
    heroDemo: 'review',
    painsTitle: 'The website became an engineering queue',
    pains: [
      { title: 'Engineers became the publishing layer', body: 'Marketing writes in a doc, files a ticket and waits for a developer to ship it. Launches slip on copy changes.' },
      { title: 'AI made changes cheap, not safe', body: 'An AI agent can change fifty files in a minute. Without a review step, nobody notices the wrong price until a customer does.' },
      { title: 'Leaving the builder cost marketing its editor', body: 'Moving the site to Astro or Next.js gave you speed and one design system. It also took away the place where marketing planned and published.' },
    ],
    workflowTitle: 'How a launch week ships',
    workflowDescription: 'Marketing, founders and AI agents work in one place. Engineering stays out unless the change is real code.',
    steps: [
      { title: 'Plan it on the calendar', body: 'The post, the changelog entry and the pricing change each get a day. Ideas come from the team, or from the searches your pages are close to ranking for.' },
      { title: 'Draft visually or with an agent', body: 'Write in the editor, or have ChatGPT or Claude draft in the same task. Agents follow the writing instructions, called skills, that you’ve saved for your site.' },
      { title: 'Review on a real preview', body: 'GitCMS finds the preview your host builds. Reviewers comment on the draft and approve it.' },
      { title: 'Publish on schedule', body: 'Publish now, or pick the time you announced. The approved version is saved to your site’s code, and your host deploys it as usual.' },
    ],
    workflowDemo: 'calendar',
    featuresTitle: 'One place for every website change',
    features: [
      { title: 'Roles and reviews', body: 'Editors draft, reviewers approve. Review before publish keeps unapproved changes off the live site.' },
      { title: 'Content calendar', body: 'See the month, drag ideas onto days, and spot the week with nothing on it before it arrives.' },
      { title: 'Scheduled publishing', body: 'A reviewed change goes live at the time you set. A later edit pauses it, so nothing unreviewed goes out.' },
      { title: 'Search data beside each page', body: 'Clicks, position and the searches a page shows for, from Google or Bing, next to its editor. The SEO page lists what’s worth acting on.' },
      { title: 'Agents with the same rules', body: 'ChatGPT, Claude and personal agents draft into tasks your team can read, not straight onto the live site.' },
      { title: 'Fields that protect the design', body: 'Marketing edits words, images and fields, not components, so a copy change can’t break the layout.' },
    ],
    comparison: {
      title: 'The other ways to get marketing out of the queue',
      description: 'A headless CMS or a move back to a website builder also gives marketing an editor. Here’s how each one handles the work.',
      rows: [
        { fact: 'storage', label: 'Where your content lives' },
        { fact: 'review', label: 'Approval before publish' },
        { fact: 'comments', label: 'Comments on drafts' },
        { fact: 'scheduling', label: 'Publish at the announced time' },
        { fact: 'searchData', label: 'Search data beside each page' },
        { fact: 'mcp', label: 'Agents can draft content' },
      ],
      others: [
        { product: 'contentful', when: 'The same content feeds several apps and regions, and there’s budget for a platform.' },
        { product: 'sanity', when: 'Engineers want to model content for more than one website or app.' },
        { product: 'webflow', when: 'Marketing should design pages too, and you’re fine with the site leaving your code.' },
      ],
      noCms: 'Engineers write all the copy, and shipping it through code is fast enough.',
    },
    promptCategory: 'content',
    promptsTitle: 'Prompts for everyday website changes',
    testimonial: 'startup',
    cost: { sites: 1, editors: 6 },
    plan: 'team',
    faqs: [
      { question: 'Does marketing need to learn Git?', answer: 'No. They edit visually and move work through drafts, review and publishing. They never touch Git.' },
      { question: 'We moved the site off Webflow. What does marketing use now?', answer: 'GitCMS, working on the same code. Pages and posts open as documents. Menus and pricing tables open as forms. There’s a calendar and a review step, and every publish is saved to your site’s code.' },
      { question: 'Can AI agents publish to our live site?', answer: 'Only if you let it, and only if your own account may publish. On sites with review before publish, it drafts in a task, shows you what would go live, and is told to ask you before publishing. Require approval on a site and no agent can publish without one.' },
      { question: 'Do we have to change our build or hosting?', answer: 'No. GitCMS saves changes to your repo, and your existing build and hosting deploy them as usual. There is no content database or API to add.' },
      { question: 'What can marketing change without engineering?', answer: 'Anything that lives in content. That means pages, posts, docs and changelog entries, plus site data like menus, footers and pricing tables. Components and layout stay with engineering.' },
      { question: 'Our marketing site, docs and blog share one repo. Does that work?', answer: 'Yes. GitCMS treats each one as its own site, with its own content, settings, board and access, even inside one repo. Setup finds all of them in one run.' },
    ],
    related: [
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'Editorial workflow', href: '/features/editorial-workflow/' },
      { label: 'SEO and AI search', href: '/features/seo/' },
      { label: 'AI agents', href: '/agents/' },
    ],
    ctaTitle: 'Take the website out of the engineering queue',
    ctaDescription: 'Connect your site and let marketing, founders and AI agents edit, review and publish in one place.',
  },
  {
    slug: 'solo-builders',
    path: '/for-solo-builders/',
    name: 'Solo builders',
    blurb: 'Publish the content that gets your product found',
    seoTitle: 'CMS for Solo Builders: Grow Your Blog, Docs, and SEO — GitCMS',
    seoDescription: 'Built your product site with a coding agent? GitCMS helps solo builders keep the blog, docs and changelog publishing, with search data, agent drafts and a calendar.',
    title: 'People find your product through what you publish. Keep publishing.',
    description: 'Search results and AI answers send people to your posts, docs and changelog. GitCMS adds your search data, your agent and a content calendar to the site you built, so content stops being the thing you skip.',
    heroDemo: 'seo',
    painsTitle: 'When you’re the whole team, content is the first thing to slip',
    pains: [
      { title: 'The product always wins', body: 'You know posts and docs bring in signups. But when a release is due, the changelog entry and the how-to guide are what get skipped.' },
      { title: 'You can’t see what’s working', body: 'Search Console is a tab you never open. You don’t know which pages sit on page two, or which questions people are searching for.' },
      { title: 'Agents write fast, but blind', body: 'Ask your coding agent for a post and it writes straight into your code. There’s no target search, no meta description and no internal links. Nobody checks it before it goes live.' },
    ],
    workflowTitle: 'From search data to a published post',
    workflowDescription: 'A weekly routine that takes less time than opening the codebase.',
    steps: [
      { title: 'Spot the opportunity', body: 'Connect Google Search Console or Bing Webmaster Tools. The SEO page lists the searches stuck near page one, grouped by page, and adds them to Ideas in one click.' },
      { title: 'Draft with your agent', body: 'Claude or ChatGPT drafts inside a task in GitCMS, with your fields and your writing guidelines. You don’t get loose files in your repo.' },
      { title: 'Check it before it ships', body: 'A search preview and page checks on the draft: titles and descriptions cut off in results, a missing share image, images without a description, skipped heading levels.' },
      { title: 'Publish, or line up the next few', body: 'Approve the change and GitCMS saves it to your code. With review before publish on, you can also schedule posts for the weeks ahead, and your host deploys each one on its day.' },
    ],
    workflowDemo: 'search',
    featuresTitle: 'SEO and AI search work, without a plugin',
    features: [
      { title: 'Search data next to the page', body: 'Clicks, impressions, position and the searches the page you’re editing shows for, from Google or Bing, with what to improve.' },
      { title: 'Pre-publish SEO checks', body: 'A search preview and page checks on every draft, before anything goes live.' },
      { title: 'Skills for your agent', body: 'Eleven starter workflows, such as a title rewrite, a blog refresher and questions to pages, that any connected agent follows.' },
      { title: 'A calendar that keeps the cadence', body: 'Give each idea a day and see the gaps. Write three posts on a quiet Sunday and let them go out one a week.' },
      { title: 'Your agent, with a review step', body: 'Your agent drafts into a task, and you read the change before it publishes.' },
      { title: 'No CMS to run', body: 'No database, no API and nothing to migrate. If you leave, your content is already plain files in your repo.' },
    ],
    comparison: {
      title: 'What else you’d publish with',
      description: 'You can put the blog on another tool, or keep asking your agent to edit the code. The difference is whether anything tells you what to write next.',
      rows: [
        { fact: 'storage', label: 'Where your posts live' },
        { fact: 'searchData', label: 'Shows what people search' },
        { fact: 'mcp', label: 'Your agent can draft in it' },
        { fact: 'scheduling', label: 'Write three, publish one a week' },
        { fact: 'review', label: 'Check a draft before it’s live' },
        { fact: 'mdx', label: 'Works with your MDX components' },
      ],
      others: [
        { product: 'ghost', when: 'You want a newsletter or paid memberships in the same place as the blog.' },
        { product: 'notion-sites', when: 'You already write in Notion, and the site can look like Notion.' },
        { product: 'pages-cms', when: 'You want free, open-source forms over your repo, and every save can go straight live.' },
      ],
      noCms: 'You’re the only one who writes, and you already know what to write next.',
    },
    promptCategory: 'seo',
    promptsTitle: 'SEO and AI search prompts for your agent',
    testimonial: 'solo',
    cost: { sites: 2, editors: 1 },
    plan: 'solo',
    faqs: [
      { question: 'Does GitCMS help with SEO and AI search?', answer: 'It gives you a way to do the work. Your agent drafts in a task, titles and descriptions have their own fields, and there are prompts for direct-answer intros, meta descriptions and internal links. Search data from Google and Bing sits next to each page, and every draft is checked before it publishes. It doesn’t promise rankings. It helps you publish good pages regularly.' },
      { question: 'Is GitCMS too much for a one-person project?', answer: 'No. It connects to the repo you already have and adds no database or infrastructure. If you only publish occasionally, use it just for the editor and ignore the rest.' },
      { question: 'Is this an AI writer?', answer: 'No. GitCMS is a CMS, where you and your agent edit, review and publish website changes. Your agent can draft inside it, but you decide the angle, the quality and what goes live.' },
      { question: 'Can I schedule posts?', answer: 'Yes, on a site that uses review before publish. A task in review can publish at a time you choose. A site set to direct publish saves each change live straight away, so there is nothing to schedule.' },
      { question: 'Can I run blog, docs and changelog together?', answer: 'Yes. As long as each one is a folder of Markdown or MDX files in your repo, they all run from the same workspace.' },
      { question: 'Why not keep using Markdown files and my editor?', answer: 'You can, and many builders do. GitCMS helps when publishing keeps slipping. It also helps when you want an agent to draft without editing your code directly, or want search data to pick the next post.' },
    ],
    related: [
      { label: 'SEO and AI search', href: '/features/seo/' },
      { label: 'Content calendar', href: '/features/content-calendar/' },
      { label: 'AI agents', href: '/agents/' },
      { label: 'SEO and AI search glossary', href: '/glossary/#seo' },
    ],
    ctaTitle: 'Keep your product site publishing while you keep building',
    ctaDescription: 'Connect your site and run your blog, docs and changelog from one place.',
  },
]

export function getUseCase(slug: UseCaseSlug): UseCase {
  const useCase = useCases.find((candidate) => candidate.slug === slug)
  if (!useCase) throw new Error(`Unknown use case: ${slug}`)
  return useCase
}
