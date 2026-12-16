/**
 * Agents with a page under /agents. Each family connects differently:
 * - assistant: chat assistants that connect over OAuth, guided for ChatGPT and
 *   Claude, by hand for Gemini
 * - coding: coding agents that build the site and connect over OAuth MCP
 * - personal: proactive, general-purpose agents; Claude Duet and ChatGPT Dots
 *   sign in over OAuth, the others connect with a personal access token
 */
export type AgentFamily = 'assistant' | 'coding' | 'personal'

export type AgentSupport = 'guided' | 'self-managed'

export type AgentSetupStep = {
  title: string
  body: string
  code?: string
  /** Show the copyable connector URL under this step. */
  showConnector?: boolean
}

export type AgentPrompt = {
  title: string
  prompt: string
}

export type AgentFaq = {
  question: string
  answer: string
}

export type AgentInfo = {
  slug: string
  name: string
  logoPath: string
  accentColor: string
  family: AgentFamily
  support: AgentSupport
  heroTitle: string
  description: string
  whatIs: string
  whyGitcms: string
  setupSteps: ReadonlyArray<AgentSetupStep>
  prompts: ReadonlyArray<AgentPrompt>
  faqs: ReadonlyArray<AgentFaq>
  guidedProviderId?: 'chatgpt' | 'claude'
  compatibilityNote?: string
}

export const AGENT_FAMILY_LABELS: Record<AgentFamily, string> = {
  assistant: 'AI assistant',
  coding: 'Coding agent',
  personal: 'Personal agent',
}

export const AGENT_FAMILY_DESCRIPTIONS: Record<AgentFamily, string> = {
  assistant:
    'Chat assistants your team already uses. Draft and edit website content in conversation. In ChatGPT and Claude, the GitCMS editor opens inside the chat.',
  coding:
    'The agents that build custom-coded sites. Set up GitCMS on the repository, then draft content changes through the same review flow.',
  personal:
    'Proactive agents that run tasks across your tools, on request or on a schedule. Give them scoped access to website content instead of your repository.',
}

const TOKEN_STEPS = (name: string): ReadonlyArray<AgentSetupStep> => [
  {
    title: 'Create a GitCMS token',
    body: 'In GitCMS, open Account Settings → MCP Tokens. Create a token with Read and write access so the agent can draft and submit content for review. Copy it right away; it is shown once.',
  },
  {
    title: `Add GitCMS as a remote MCP server in ${name}`,
    body: `In ${name}’s MCP or tools settings, add a remote (HTTP) server with the GitCMS connector URL, and send the token as a bearer token. The field may be called Authorization header, API token, or Static token.`,
    code: 'Authorization: Bearer <your-gitcms-token>',
    showConnector: true,
  },
  {
    title: 'Check the connection',
    body: `Ask ${name} to list your GitCMS sites. If it can, the connection works. On a site that uses review before publish, try a small change in a content task and submit it for review; on a direct-publish site, saves go straight to the live branch, so start with a read-only request.`,
  },
]

/** How each family connects: all use the same connector URL and the same review workflow. */
export const AGENT_CONNECTIONS: ReadonlyArray<{ family: AgentFamily; method: string; auth: string; signIn: 'Sign-in' | 'Sign-in or token'; bestFor: string }> = [
  { family: 'assistant', method: 'App or custom connector', auth: 'Sign in to GitCMS (OAuth)', signIn: 'Sign-in', bestFor: 'Drafting in conversation with the assistant your team already uses' },
  { family: 'coding', method: 'Remote MCP server', auth: 'Sign in to GitCMS (OAuth)', signIn: 'Sign-in', bestFor: 'Content changes next to the code you just shipped' },
  { family: 'personal', method: 'Connector or remote MCP server', auth: 'Sign in to GitCMS (OAuth) or a personal access token', signIn: 'Sign-in or token', bestFor: 'Background and scheduled work on your site’s content' },
]

export const SHARED_AGENT_FAQS: ReadonlyArray<AgentFaq> = [
  {
    question: 'Can the agent publish to my live site?',
    answer:
      'Only if you let it, and only if your own account may publish. On sites with review before publish, it drafts in a task, shows you what would go live, and is told to ask you before publishing. Require approval on a site and no agent can publish without one. On sites that use direct publish, every save goes live, for agents too.',
  },
  {
    question: 'Does the agent get access to my repository?',
    answer:
      'No. The agent works through GitCMS’s content tools with the scopes you grant. It never receives your Git credentials.',
  },
  {
    question: 'Do I need a paid GitCMS plan?',
    answer:
      'To draft or change content, yes. On the Preview plan an agent can read your site over MCP; creating tasks, drafting and submitting for review need a paid plan.',
  },
]

const PERSONAL_FAQS = (name: string): ReadonlyArray<AgentFaq> => [
  {
    question: `Why use a token instead of signing in?`,
    answer: `Personal agents often run in the background or on a server, where a browser sign-in isn't practical. A personal access token gives ${name} scoped access you can revoke at any time from Account Settings → MCP Tokens.`,
  },
  {
    question: `${name} says "Not authenticated". What should I check?`,
    answer:
      'Make sure the token is sent as "Authorization: Bearer <token>", that it was copied completely (it starts with gitcms_pat_), and that it hasn’t expired or been revoked.',
  },
  {
    question: 'Should I give the agent write access?',
    answer:
      'Use Read if the agent only needs to look at content, for example to audit or summarize it. Use Read and write when it should draft, edit, or submit changes for review.',
  },
]

const AGENTS: ReadonlyArray<AgentInfo> = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    logoPath: '/ai-logos/openai-bw.svg',
    accentColor: '#7C3AED',
    family: 'assistant',
    support: 'guided',
    guidedProviderId: 'chatgpt',
    heroTitle: 'Run your website’s SEO with ChatGPT.',
    description:
      'Connect ChatGPT to your website’s CMS and search data. It finds what to fix or write, plans it on your content calendar, and drafts it for your review.',
    whatIs:
      'ChatGPT is OpenAI’s AI assistant. With developer mode turned on, it can connect to apps built on the Model Context Protocol (MCP), so it can use tools from products like GitCMS inside a conversation.',
    whyGitcms:
      'Most website writing already starts in ChatGPT, and then gets copy-pasted into a CMS. With GitCMS connected, ChatGPT works on your real site: it knows your collections and fields, follows your CONTENT.md voice, and opens the GitCMS editor inside the chat. The result is a draft in a content task your team can review, not a block of text to move around.',
    setupSteps: [
      {
        title: 'Turn on developer mode',
        body: 'Open ChatGPT (web or desktop), go to Settings, and turn on Developer Mode.',
      },
      {
        title: 'Create the GitCMS app',
        body: 'Go to Settings → Apps, click Create, and paste the GitCMS connector URL.',
        showConnector: true,
      },
      {
        title: 'Sign in to GitCMS',
        body: 'Click Connect, sign in to GitCMS with Google or GitHub, and allow access.',
      },
      {
        title: 'Use it in a chat',
        body: 'Start a new chat, choose GitCMS from your tools, and ask it to list your sites.',
      },
    ],
    prompts: [
      {
        title: 'Brainstorm, then draft',
        prompt:
          'Brainstorm three blog posts for our customers about [topic]. Don’t write anything yet. Then create a content task for the strongest idea and draft it in the blog collection.',
      },
      {
        title: 'Edit a live page',
        prompt:
          'Read https://[your-site]/pricing and tighten the intro. Keep the headings and the plan names unchanged. Submit the change for review.',
      },
      {
        title: 'Update a detail everywhere',
        prompt:
          'Find every entry on [site] that mentions [old value], update it to [new value], and put all changes in one content task for review.',
      },
    ],
    faqs: [
      {
        question: 'Which ChatGPT plans can connect GitCMS?',
        answer:
          'Plans that support developer mode and custom apps, such as Plus, Team, and Enterprise. Check OpenAI’s current plan details if the Apps settings don’t appear.',
      },
      {
        question: 'Does GitCMS open inside ChatGPT?',
        answer:
          'Yes. When ChatGPT writes content through GitCMS, the GitCMS visual editor opens in the conversation, so you can review and refine the draft without switching tabs.',
      },
      ...SHARED_AGENT_FAQS,
    ],
  },
  {
    slug: 'claude',
    name: 'Claude',
    logoPath: '/ai-logos/claude-orange.svg',
    accentColor: '#D97757',
    family: 'assistant',
    support: 'guided',
    guidedProviderId: 'claude',
    heroTitle: 'Run your website’s SEO with Claude.',
    description:
      'Give Claude your Search Console data and website CMS in one connector. It finds what to fix, plans your content calendar, and drafts it for your review.',
    whatIs:
      'Claude is Anthropic’s AI assistant, available on the web, desktop, and mobile. Custom connectors let Claude use remote MCP servers, so it can work with tools from products like GitCMS during a conversation.',
    whyGitcms:
      'Claude is a strong writer, but a chat window doesn’t know your website. With GitCMS connected, Claude works from your collections, fields, and CONTENT.md writing instructions, opens the GitCMS editor in the conversation, and leaves its work as a reviewable draft instead of copy you paste somewhere else.',
    setupSteps: [
      {
        title: 'Add a custom connector',
        body: 'Open Claude (web or desktop), go to Settings → Connectors, and click Add custom connector.',
      },
      {
        title: 'Paste the GitCMS URL',
        body: 'Paste the GitCMS connector URL and click Add.',
        showConnector: true,
      },
      {
        title: 'Sign in to GitCMS',
        body: 'Click Connect and sign in to GitCMS with Google or GitHub.',
      },
      {
        title: 'Use it in a chat',
        body: 'Start a new chat, pick GitCMS under Connectors, and ask Claude to list your sites.',
      },
    ],
    prompts: [
      {
        title: 'Plan before writing',
        prompt:
          'Help me brainstorm three docs articles for [audience]. Don’t create content yet. Then create a content task for the best one, with the audience, problem, and call to action in the notes.',
      },
      {
        title: 'Draft for review',
        prompt:
          'Draft the first version for that content task in the docs collection, following our CONTENT.md voice. Leave it ready for review.',
      },
      {
        title: 'Rework an existing post',
        prompt:
          'Read https://[your-site]/blog/[post] and make the introduction answer the title’s question in the first 50 words. Submit the change for review.',
      },
    ],
    faqs: [
      {
        question: 'Which Claude plans support custom connectors?',
        answer:
          'Paid plans such as Pro, Team, and Enterprise. If you don’t see Connectors in Settings, check Anthropic’s current plan details.',
      },
      {
        question: 'Is this the same as Claude Code?',
        answer:
          'No. Claude is the chat assistant; Claude Code is Anthropic’s coding agent for your terminal and editor. Both can connect to GitCMS. See the Claude Code page for its setup.',
      },
      ...SHARED_AGENT_FAQS,
    ],
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    logoPath: '/ai-logos/gemini.svg',
    accentColor: '#4285F4',
    family: 'assistant',
    support: 'self-managed',
    heroTitle: 'Run your website’s SEO with Gemini.',
    description:
      'Add GitCMS to Gemini as a custom app. It reads what people search to find you, plans your content calendar, and drafts updates for your review.',
    whatIs:
      'Gemini is Google’s AI assistant, on the web and in its mobile apps. Custom apps let Gemini use remote MCP servers, so it can work with tools from products like GitCMS during a chat or a longer task.',
    whyGitcms:
      'Gemini can write, but a chat doesn’t know your website. With GitCMS connected, Gemini works from your collections, fields, and CONTENT.md writing instructions, and what it writes arrives as a draft in a content task instead of text you paste somewhere else. On sites with review before publish, a person approves it before it goes live.',
    setupSteps: [
      {
        title: 'Open connected apps in Gemini',
        body: 'On a computer, go to gemini.google.com and open Settings → Connected Apps. On some accounts the same list is under Customize → Connectors. Custom apps can only be added on the web; once added, they work in the mobile app too.',
      },
      {
        title: 'Add GitCMS as a custom app',
        body: 'Under Custom apps, choose Add a custom app, paste the GitCMS connector URL, and continue. Gemini sets the connection up itself, so there are no credentials to enter.',
        showConnector: true,
      },
      {
        title: 'Sign in to GitCMS',
        body: 'A browser window opens. Sign in to GitCMS with Google or GitHub and approve the access Gemini asks for.',
      },
      {
        title: 'Use it in a chat',
        body: 'Ask Gemini to list your GitCMS sites. Gemini asks before each action that changes something until you tell it otherwise on the app’s page.',
      },
    ],
    prompts: [
      {
        title: 'Plan before writing',
        prompt:
          'Using GitCMS, look at the blog collection on [site] and suggest three posts we haven’t written for [audience]. Don’t create anything yet.',
      },
      {
        title: 'Draft for review',
        prompt:
          'Create a content task on [site] for the best of those ideas and draft the first version in the blog collection, following our CONTENT.md voice. Submit it for review.',
      },
      {
        title: 'Work from search data',
        prompt:
          'Using GitCMS, show me the search opportunities for [site] that are near page one. Pick the strongest, and draft the change to that page in a content task.',
      },
    ],
    faqs: [
      {
        question: 'I don’t see Custom apps in Gemini. Why?',
        answer:
          'As of November 2026, Google lists custom apps for personal Google accounts in the US, aged 18 or over, in English, with Gemini’s history turned on. Work and school accounts use a separate route their administrator manages. Check Google’s Gemini help for the current list.',
      },
      {
        question: 'Can I connect from the terminal or my editor instead?',
        answer:
          'Yes, with Antigravity, Google’s coding agent, which has a CLI and an IDE. It connects to the same GitCMS URL as an MCP server. See the Antigravity page for its setup.',
      },
      {
        question: 'Does the GitCMS editor open inside Gemini?',
        answer:
          'No. Gemini works through GitCMS’s tools and replies in text. Open the content task in GitCMS to read the draft, comment, and publish.',
      },
      ...SHARED_AGENT_FAQS,
    ],
    compatibilityNote:
      'Gemini’s custom apps are set up on the web, and Google currently offers them to personal accounts in the US, in English. Agents can read a site on the Preview plan; drafting and changing content need a paid plan.',
  },
  {
    slug: 'claude-code',
    name: 'Claude Code',
    logoPath: '/ai-logos/claude-orange.svg',
    accentColor: '#D97757',
    family: 'coding',
    support: 'self-managed',
    heroTitle: 'Built it with Claude Code? Hand it off with GitCMS.',
    description:
      'A CMS for sites built with Claude Code. Clients edit visually, Claude Code drafts SEO fixes from your Google search data, and people review every draft.',
    whatIs:
      'Claude Code is Anthropic’s agentic coding tool. It runs in your terminal and editor, reads and edits your codebase, runs commands, and can connect to MCP servers to use external tools.',
    whyGitcms:
      'Claude Code is one of the fastest ways to build a website. But the site it builds has no admin: clients and marketers can’t edit it, and Claude Code’s own content edits land straight in the repo. GitCMS fills that gap. Claude Code sets GitCMS up on the repository, your team edits visually, and when Claude Code works on content through the GitCMS MCP server, its changes become drafts people review.',
    setupSteps: [
      {
        title: 'Make the site client-editable',
        body: 'If copy is hardcoded in components, ask Claude Code to move it into content collections first. Use the “Make a site client-editable” prompt from the prompt library.',
      },
      {
        title: 'Set up GitCMS on the repository',
        body: 'Add the site in GitCMS, choose Set up with your coding agent, and paste the prompt into Claude Code. It runs the setup CLI, writes the .gitcms configuration, and pushes it.',
        code: 'npx gitcms@latest init --yes',
      },
      {
        title: 'Connect Claude Code to GitCMS',
        body: 'Add the GitCMS MCP server. Use --scope user to make it available in every project.',
        code: 'claude mcp add --transport http --scope user gitcms https://mcp.gitcms.dev',
      },
      {
        title: 'Sign in',
        body: 'Start Claude Code, run /mcp, choose gitcms, and authenticate. Sign in to GitCMS in the browser window that opens.',
        code: '/mcp',
      },
    ],
    prompts: [
      {
        title: 'Changelog from your commits',
        prompt:
          'Read the commits since the last release tag. Using GitCMS, draft a changelog entry for [site] that explains the changes for customers, and submit it for review.',
      },
      {
        title: 'Docs that match the code',
        prompt:
          'I just renamed [API or setting]. Using GitCMS, find every docs entry on [site] that mentions the old name, update them in one content task, and submit it for review.',
      },
      {
        title: 'Hand off a client site',
        prompt:
          'Move every client-editable string on this site into content collections without changing the rendered output. Then run the GitCMS setup and tell me which collections the client will see.',
      },
    ],
    faqs: [
      {
        question: 'Why use GitCMS when Claude Code can edit the files directly?',
        answer:
          'Claude Code can, but then nobody outside engineering reviews content changes, and clients still can’t edit the site. Through GitCMS, content changes become content tasks that marketers or clients review, with the same rules as their own edits. Code changes still go through your normal pull requests.',
      },
      {
        question: 'Can I use it across many client sites?',
        answer:
          'Yes. One GitCMS connection gives Claude Code access to every site you can access in GitCMS, so agencies can work on content across client sites without cloning each repository.',
      },
      {
        question: 'I designed the site in Claude Design. Does this still apply?',
        answer:
          'Yes. Claude Design hands a finished design to Claude Code, which builds the site in your repository. From there it’s the same handoff: make the copy client-editable, set up GitCMS, and invite your client.',
      },
      ...SHARED_AGENT_FAQS,
    ],
  },
  {
    slug: 'codex',
    name: 'Codex',
    logoPath: '/ai-logos/openai-bw.svg',
    accentColor: '#10A37F',
    family: 'coding',
    support: 'self-managed',
    heroTitle: 'Ship the site with Codex. Let your team run it with GitCMS.',
    description:
      'A CMS for sites built with Codex. Your team edits visually, Codex turns your Google and Bing search data into page updates, and people review them.',
    whatIs:
      'Codex is OpenAI’s coding agent. It works in your terminal, editor, and the cloud, reads and changes code across a repository, and can use MCP servers for external tools.',
    whyGitcms:
      'Codex makes building and changing a site fast. GitCMS makes it runnable by everyone else. Codex sets up GitCMS on the repo, clients and marketers edit through the GitCMS editor, and when Codex drafts content through GitCMS, it goes through review instead of straight to production.',
    setupSteps: [
      {
        title: 'Make the site client-editable',
        body: 'Ask Codex to move hardcoded copy into content collections without changing the rendered site. See the “Make a site client-editable” prompt.',
      },
      {
        title: 'Set up GitCMS on the repository',
        body: 'Add the site in GitCMS, choose Set up with your coding agent, and paste the prompt into Codex. It runs the setup CLI and pushes the .gitcms configuration.',
        code: 'npx gitcms@latest init --yes',
      },
      {
        title: 'Connect Codex to GitCMS',
        body: 'Add the GitCMS MCP server, then sign in to GitCMS in the browser.',
        code: 'codex mcp add gitcms --url https://mcp.gitcms.dev\ncodex mcp login gitcms',
      },
      {
        title: 'Check the connection',
        body: 'Start Codex and ask it to list your GitCMS sites.',
      },
    ],
    prompts: [
      {
        title: 'Release post from a pull request',
        prompt:
          'Read the pull request I just merged. Using GitCMS, draft a short blog post for [site] announcing the feature for customers, and submit it for review.',
      },
      {
        title: 'Keep docs in sync',
        prompt:
          'Compare our docs on [site] with the current CLI flags in this repo. Using GitCMS, fix outdated docs entries in one content task and submit it for review.',
      },
      {
        title: 'Prepare a client handoff',
        prompt:
          'Move all client-editable copy into content collections, keep the design identical, then run the GitCMS setup and summarize what the client will be able to edit.',
      },
    ],
    faqs: [
      {
        question: 'Can I configure GitCMS in Codex’s config file instead?',
        answer:
          'Yes. Add an mcp_servers.gitcms entry with url = "https://mcp.gitcms.dev" to your Codex config.toml, then run codex mcp login gitcms to sign in.',
      },
      {
        question: 'Is this the same as connecting ChatGPT?',
        answer:
          'No. ChatGPT connects as an app in the chat, with the GitCMS editor inside the conversation. Codex connects as an MCP server in your coding environment and works through tool calls.',
      },
      ...SHARED_AGENT_FAQS,
    ],
  },
  {
    slug: 'cursor',
    name: 'Cursor',
    logoPath: '/ai-logos/cursor.svg',
    accentColor: '#111111',
    family: 'coding',
    support: 'self-managed',
    heroTitle: 'Build in Cursor. Give everyone else GitCMS.',
    description:
      'A CMS for sites built in Cursor. Clients and marketers edit visually, Cursor’s agent drafts SEO and content updates, and the team reviews them.',
    whatIs:
      'Cursor is an AI code editor. Its agent can plan and make changes across a codebase, run commands, and use MCP servers to work with external tools.',
    whyGitcms:
      'Cursor is where a lot of marketing sites now get built and tweaked. GitCMS is where the people who don’t open Cursor run them. Cursor sets up GitCMS on the repo, your team and clients edit visually, and Cursor’s own content drafts go through the same review flow.',
    setupSteps: [
      {
        title: 'Make the site client-editable',
        body: 'Ask Cursor’s agent to move hardcoded copy into content collections without changing the design. See the “Make a site client-editable” prompt.',
      },
      {
        title: 'Set up GitCMS on the repository',
        body: 'Add the site in GitCMS, choose Set up with your coding agent, and paste the prompt into Cursor’s agent. It runs the setup CLI and pushes the .gitcms configuration.',
        code: 'npx gitcms@latest init --yes',
      },
      {
        title: 'Add the GitCMS MCP server',
        body: 'In Cursor Settings, open the MCP section and add a new server, or add it to ~/.cursor/mcp.json:',
        code: '{\n  "mcpServers": {\n    "gitcms": { "url": "https://mcp.gitcms.dev" }\n  }\n}',
      },
      {
        title: 'Sign in',
        body: 'Cursor shows that the GitCMS server needs authentication. Click to sign in to GitCMS in your browser, then ask the agent to list your sites.',
      },
    ],
    prompts: [
      {
        title: 'Landing page copy, reviewed',
        prompt:
          'Using GitCMS, rewrite the hero and FAQ copy on the [page] entry of [site] for [audience]. Keep the structure and submit it for review so marketing can approve it.',
      },
      {
        title: 'Content for a new feature',
        prompt:
          'I just built [feature]. Using GitCMS, draft a docs page and a short changelog entry for [site] in one content task and submit it for review.',
      },
      {
        title: 'Make it editable',
        prompt:
          'Move every client-editable string into content collections without changing the rendered pages, then run the GitCMS setup.',
      },
    ],
    faqs: [
      {
        question: 'Should I put the MCP config in the project or my user settings?',
        answer:
          'Use ~/.cursor/mcp.json to make GitCMS available in every project. Use .cursor/mcp.json in a repository to share the setup with your team; each person still signs in with their own GitCMS account.',
      },
      ...SHARED_AGENT_FAQS,
    ],
  },
  {
    slug: 'antigravity',
    name: 'Antigravity',
    logoPath: '/ai-logos/antigravity.svg',
    accentColor: '#4285F4',
    family: 'coding',
    support: 'self-managed',
    heroTitle: 'Build the site with Antigravity. Let your team run it with GitCMS.',
    description:
      'A CMS for sites built with Antigravity. Your team edits visually, Antigravity drafts page updates from your search data, and people review them.',
    whatIs:
      'Antigravity is Google’s coding agent, available as a desktop app, an IDE and a CLI. Its agents plan and change code across a repository, and it connects to outside tools through MCP servers.',
    whyGitcms:
      'Antigravity makes building and changing a site fast. GitCMS makes it runnable by everyone else. Antigravity sets up GitCMS on the repo, clients and marketers edit through the GitCMS editor, and when Antigravity drafts content through GitCMS, it goes through review instead of straight to production.',
    setupSteps: [
      {
        title: 'Make the site client-editable',
        body: 'Ask Antigravity to move hardcoded copy into content collections without changing the rendered site. See the “Make a site client-editable” prompt.',
      },
      {
        title: 'Set up GitCMS on the repository',
        body: 'Add the site in GitCMS, choose Set up with your coding agent, and paste the prompt into Antigravity. It runs the setup CLI and pushes the .gitcms configuration.',
        code: 'npx gitcms@latest init --yes',
      },
      {
        title: 'Add GitCMS as an MCP server',
        body: 'Run this in your terminal. In the IDE you can paste the same server instead: open … at the top of the agent panel, then MCP Servers → Manage MCP Servers → View raw config.',
        code: 'agy mcp add gitcms https://mcp.gitcms.dev',
      },
      {
        title: 'Sign in to GitCMS',
        body: 'In the CLI, run /mcp, select gitcms where it says Auth Needed, and choose Authenticate. In the app, open Customizations → Installed and click Authenticate beside GitCMS. Sign in to GitCMS in the browser, then paste the code Antigravity asks for.',
      },
      {
        title: 'Check the connection',
        body: 'Ask Antigravity to list your GitCMS sites.',
      },
    ],
    prompts: [
      {
        title: 'Announce what you just built',
        prompt:
          'Read the changes on this branch. Using GitCMS, draft a changelog entry for [site] that explains them to customers, and submit it for review.',
      },
      {
        title: 'Work from search data',
        prompt:
          'Using GitCMS, list the search opportunities for [site] that are near page one. Draft the change to the strongest page in one content task and submit it for review.',
      },
      {
        title: 'Prepare a client handoff',
        prompt:
          'Move all client-editable copy into content collections, keep the design identical, then run the GitCMS setup and summarize what the client will be able to edit.',
      },
    ],
    faqs: [
      {
        question: 'Can I add GitCMS in Antigravity’s config file instead?',
        answer:
          'Yes. Add "gitcms": { "serverUrl": "https://mcp.gitcms.dev" } under mcpServers in ~/.gemini/config/mcp_config.json, or in .agents/mcp_config.json to keep it with one project. The field is serverUrl; Antigravity doesn’t read httpUrl.',
      },
      {
        question: 'Is this the same as connecting Gemini?',
        answer:
          'No. Gemini is Google’s chat assistant and connects as a custom app. Antigravity is its coding agent and connects as an MCP server in your coding environment. Both can use GitCMS; see the Gemini page for its setup.',
      },
      ...SHARED_AGENT_FAQS,
    ],
  },
  {
    slug: 'claude-duet',
    name: 'Claude Duet',
    logoPath: '/ai-logos/claude-duet.svg',
    accentColor: '#D97757',
    family: 'personal',
    support: 'self-managed',
    heroTitle: 'Let Claude Duet run your website’s SEO.',
    description:
      'Connect your website to Claude Duet through GitCMS, so it can check your search data every week, plan your content calendar, and draft what’s due.',
    whatIs:
      'Claude Duet is Anthropic’s proactive agent for work. You message it like a person, and it can also start on its own: it checks your connected apps every few hours, runs tasks on a schedule, and asks when it needs a decision.',
    whyGitcms:
      'Website upkeep is the work everyone means to get to: the outdated page, the post nobody started. Duet can pick that up without being asked, and GitCMS gives it somewhere safe to put the result. It reads your collections and CONTENT.md, then leaves drafts in content tasks. On sites with review before publish, a person approves them before they go live.',
    setupSteps: [
      {
        title: 'Add GitCMS to your Claude account',
        body: 'Duet uses the connectors on your Claude account. Open claude.ai/customize/connectors, click Add, choose a custom web connector, and paste the GitCMS connector URL.',
        showConnector: true,
      },
      {
        title: 'Sign in to GitCMS',
        body: 'Continue through the connector’s sign-in, use Google or GitHub for GitCMS, and allow access. If GitCMS is already connected to Claude, skip to the next step.',
      },
      {
        title: 'Check it in Duet',
        body: 'Open claude.ai/duet or the Duet app and ask it to list your GitCMS sites. If it can, the connection works.',
      },
      {
        title: 'Give it a routine',
        body: 'Ask for a repeating task, such as a Monday check for outdated pages. Tell it whether to only report or to draft changes too. On a direct-publish site, saves go straight to the live branch, so keep routines read-only there.',
      },
    ],
    prompts: [
      {
        title: 'Monday content check',
        prompt:
          'Every Monday at 9 am, use GitCMS to look through the blog on [site] for posts with outdated facts or dates. Send me the three that need work most. Don’t change anything yet.',
      },
      {
        title: 'Keep reviews moving',
        prompt:
          'Every weekday afternoon, use GitCMS to list the content tasks on [site] that are waiting for review, and tell me what each one changes in a sentence.',
      },
      {
        title: 'Draft from search data',
        prompt:
          'Using GitCMS, find a page on [site] that is close to page one for a search that matters to us. Draft an improvement in a content task and submit it for review.',
      },
    ],
    faqs: [
      {
        question: 'Do I connect GitCMS to Claude and Claude Duet separately?',
        answer:
          'No. Anthropic says apps you’ve connected to Claude carry over to Duet, so you add GitCMS to your Claude account once.',
      },
      {
        question: 'Does Claude Duet work with custom connectors like GitCMS?',
        answer:
          'Duet shares your Claude account’s connectors, but as of December 2026 Anthropic’s custom connector guide doesn’t name Duet. Ask Duet to list your GitCMS sites first, and run a routine once while you’re watching before you rely on it. If Duet can’t see GitCMS, the same connector works in Claude.',
      },
      {
        question: 'Who can use Claude Duet?',
        answer:
          'As of December 2026, it’s on Claude’s Pro, Max, Ultra and Team plans, but not for accounts billed in the UK, Switzerland or the EEA. It runs on the web, iOS, Android and Mac. Check Anthropic’s help center for the current list.',
      },
      ...SHARED_AGENT_FAQS,
    ],
    compatibilityNote:
      'Duet uses your Claude account’s connectors. Anthropic doesn’t yet document custom connectors for Duet by name, so check the connection before you set up a routine. Agents can read a site on the Preview plan; drafting and changing content need a paid plan.',
  },
  {
    slug: 'chatgpt-dots',
    name: 'ChatGPT Dots',
    logoPath: '/ai-logos/chatgpt-dots.svg',
    accentColor: '#141414',
    family: 'personal',
    support: 'self-managed',
    heroTitle: 'Put a ChatGPT dot on your website’s SEO.',
    description:
      'Add GitCMS to ChatGPT as a plugin, so your dot can check your search data, plan your content calendar, and draft updates for a person to review.',
    whatIs:
      'Dots are OpenAI’s always-on agents in ChatGPT. Your dot has its own computer and browser in the cloud, so it stays available when your computer is off. It works through the plugins on your account, on request or on a schedule.',
    whyGitcms:
      'A dot can research while you do something else, but research isn’t a published page. GitCMS gives its website work a destination: your collections and fields, your CONTENT.md rules, and a content task for every draft. On sites with review before publish, a person approves the draft before it goes live.',
    setupSteps: [
      {
        title: 'Add GitCMS as a plugin',
        body: 'Open chatgpt.com/plugins, select the plus button, then Add custom MCP server. Name it GitCMS and paste the connector URL.',
        showConnector: true,
      },
      {
        title: 'Sign in to GitCMS',
        body: 'Choose OAuth if asked, review the risk warning, and select Create as a plugin. Sign in to GitCMS with Google or GitHub and allow access.',
      },
      {
        title: 'Check it with your dot',
        body: 'Open dots in the ChatGPT mobile app, desktop app or a desktop browser, and ask your dot to list your GitCMS sites. If it can, the connection works.',
      },
      {
        title: 'Decide when it should ask',
        body: 'On desktop or web, open Settings → Personalization → Custom rules to choose when your dot acts and when it asks first. On a direct-publish GitCMS site, saves go straight to the live branch, so have it ask before it changes anything.',
      },
    ],
    prompts: [
      {
        title: 'Research, then plan',
        prompt:
          'Research what [audience] is asking about [topic] this month. Then use GitCMS to check what [site] already covers, and suggest three posts we’re missing. Don’t create anything yet.',
      },
      {
        title: 'Weekly refresh',
        prompt:
          'Every Tuesday at 10 am in my time zone, use GitCMS to pick one outdated post on [site], draft the update in a content task, and submit it for review.',
      },
      {
        title: 'Turn an update into a draft',
        prompt:
          'Turn these release notes into a changelog draft on [site] using GitCMS, following our CONTENT.md voice, and submit it for review: [notes]',
      },
    ],
    faqs: [
      {
        question: 'Can a dot use GitCMS as a custom plugin?',
        answer:
          'OpenAI says a dot can use supported plugins that are installed and enabled for your account. As of December 2026, it doesn’t say whether MCP servers you add yourself count. Ask your dot to list your GitCMS sites to find out. If it can’t, use GitCMS in a regular ChatGPT conversation.',
      },
      {
        question: 'Is this different from connecting ChatGPT?',
        answer:
          'You add GitCMS to the same ChatGPT account. In a chat, ChatGPT works while you’re there; a dot keeps working in the background and can run tasks on a schedule. See the ChatGPT page for using GitCMS in a chat.',
      },
      {
        question: 'Which ChatGPT plans have dots?',
        answer:
          'As of December 2026, OpenAI lists dots for Plus, Pro, Business and Enterprise plans. Access also depends on your region and workspace, so check OpenAI’s current details.',
      },
      ...SHARED_AGENT_FAQS,
    ],
    compatibilityNote:
      'OpenAI doesn’t yet say whether dots can use MCP servers you add yourself, so check the connection before you schedule work. Agents can read a site on the Preview plan; drafting and changing content need a paid plan.',
  },
  {
    slug: 'openclaw',
    name: 'OpenClaw',
    logoPath: '/ai-logos/openclaw.svg',
    accentColor: '#EF4444',
    family: 'personal',
    support: 'self-managed',
    heroTitle: 'Let OpenClaw run your website’s SEO.',
    description:
      'Connect OpenClaw to your website’s CMS and search data. It finds what to write on a schedule, fills your content calendar, and drafts it for review.',
    whatIs:
      'OpenClaw is an open-source personal AI agent you run yourself. It works across your chat apps and tools, can run tasks on a schedule, and can use MCP servers.',
    whyGitcms:
      'Personal agents are good at the recurring work nobody gets to: weekly updates, refreshing old posts, turning notes into drafts. Giving one write access to your repository is risky. With GitCMS, OpenClaw gets scoped access to content only, drafts inside content tasks, and submits them for review.',
    setupSteps: TOKEN_STEPS('OpenClaw'),
    prompts: [
      {
        title: 'Weekly update',
        prompt:
          'Every Monday, turn my notes from last week into a short update post for [site] using GitCMS. Put it in a content task and submit it for review.',
      },
      {
        title: 'Freshness check',
        prompt:
          'Once a month, use GitCMS to find posts on [site] older than a year with outdated prices or product names, propose fixes in one content task, and submit it for review.',
      },
      {
        title: 'From message to draft',
        prompt:
          'When I send you a customer story, draft a case study in the case studies collection on [site] with GitCMS and submit it for review.',
      },
    ],
    faqs: [...PERSONAL_FAQS('OpenClaw'), ...SHARED_AGENT_FAQS],
  },
  {
    slug: 'hermes',
    name: 'Hermes',
    logoPath: '/ai-logos/hermes.svg',
    accentColor: '#171717',
    family: 'personal',
    support: 'self-managed',
    heroTitle: 'Let Hermes run your website’s SEO.',
    description:
      'Give Hermes your website’s search data and a CMS to work in. It finds pages losing clicks, plans the refresh on your calendar, and drafts it for review.',
    whatIs:
      'Hermes is an open-source, self-hosted AI agent that runs tasks with tools and can connect to MCP servers.',
    whyGitcms:
      'Hermes can research, draft, and keep going while you’re away. GitCMS gives that work a safe destination: content tasks on your real site, with your collections, fields, and writing instructions, and a person approving each change before it publishes.',
    setupSteps: TOKEN_STEPS('Hermes'),
    prompts: [
      {
        title: 'Research to draft',
        prompt:
          'Research [topic] and draft a blog post for [site] with GitCMS, following the site’s CONTENT.md. Submit it for review with your sources listed in the task notes.',
      },
      {
        title: 'Audit metadata',
        prompt:
          'Using GitCMS, check every entry in the [collection] collection on [site] for missing or weak descriptions, fix them in one content task, and submit it for review.',
      },
      {
        title: 'Translate on request',
        prompt:
          'When I ask, translate the entry I name on [site] into [language] with GitCMS and submit it for review.',
      },
    ],
    faqs: [...PERSONAL_FAQS('Hermes'), ...SHARED_AGENT_FAQS],
  },
  {
    slug: 'grok-bot',
    name: 'Grok Bot',
    logoPath: '/ai-logos/grok-bot.svg',
    accentColor: '#374151',
    family: 'personal',
    support: 'self-managed',
    heroTitle: 'Let Grok Bot run your website’s SEO.',
    description:
      'Connect an MCP-capable Grok Bot to your website’s CMS. It reads your search data, plans your content calendar, and leaves drafts for your review.',
    whatIs:
      'Grok Bot setups run agents on xAI’s Grok models. When your setup supports remote MCP servers with a bearer token, it can use GitCMS’s content tools.',
    whyGitcms:
      'Grok-based agents are quick at research and timely topics. GitCMS turns those suggestions into content tasks on your site, with context and status attached, and keeps publishing a human decision.',
    setupSteps: TOKEN_STEPS('Grok Bot'),
    prompts: [
      {
        title: 'Timely post',
        prompt:
          'Draft a short post for [site] about [news or trend] and why it matters to our customers. Use GitCMS, put it in a content task, and submit it for review.',
      },
      {
        title: 'Summarize what changed',
        prompt:
          'Using GitCMS, list the content tasks on [site] that are waiting for review and summarize each one in a sentence.',
      },
      {
        title: 'Refresh a page',
        prompt:
          'Read the [page] entry on [site] with GitCMS, update anything that is out of date, and submit the change for review.',
      },
    ],
    faqs: [...PERSONAL_FAQS('Grok Bot'), ...SHARED_AGENT_FAQS],
  },
  {
    slug: 'muse',
    name: 'Muse',
    logoPath: '/ai-logos/muse.svg',
    accentColor: '#0866FF',
    family: 'personal',
    support: 'self-managed',
    heroTitle: 'Let Muse run your website’s SEO.',
    description:
      'Connect an MCP-capable Muse setup to your website’s CMS. It reads your search data, plans your content calendar, and leaves drafts for your review.',
    whatIs:
      'Muse is a personal AI agent. Some Muse environments expose MCP configuration for remote tools; others document custom connectors through APIs and CLIs.',
    compatibilityNote:
      'Consumer Muse currently documents custom connectors through APIs and CLIs, not an arbitrary MCP URL. This GitCMS path applies only to Muse environments that expose MCP configuration.',
    whyGitcms:
      'If your Muse environment supports MCP, GitCMS gives its website work a destination: content tasks on your real site, reviewed by a person before anything is published.',
    setupSteps: TOKEN_STEPS('Muse'),
    prompts: [
      {
        title: 'Draft from notes',
        prompt:
          'Turn these notes into a blog post draft for [site] using GitCMS and submit it for review: [notes]',
      },
      {
        title: 'Check what’s pending',
        prompt:
          'Using GitCMS, tell me which content tasks on [site] are in review and what each one changes.',
      },
      {
        title: 'Small copy fix',
        prompt:
          'On [site], change [old text] to [new text] in the [page] entry using GitCMS and submit it for review.',
      },
    ],
    faqs: [...PERSONAL_FAQS('Muse'), ...SHARED_AGENT_FAQS],
  },
]

/** What people ask about an agent, search work and the calendar, first on every agent page. */
function growthFaqs({ name, family }: AgentInfo): ReadonlyArray<AgentFaq> {
  return [
    {
      question: `Can ${name} do SEO for my website?`,
      answer: `Once it’s connected to GitCMS, it can do the content side: find pages close to page one or losing clicks, rewrite titles and descriptions, answer the questions people search, and draft new pages. ${family === 'coding' ? `Technical fixes, such as rendering or speed, are code changes ${name} makes in your repository as usual.` : 'Technical fixes, such as rendering or speed, stay with your developer or coding agent.'} It can’t promise rankings.`,
    },
    {
      question: `Does ${name} need its own Google Search Console connector?`,
      answer: 'No. Connect Google Search Console or Bing Webmaster Tools to GitCMS once, and every agent you connect to GitCMS can read that data beside the pages it’s about. It needs a paid plan.',
    },
    {
      question: `Can ${name} manage my content calendar?`,
      answer: `Yes, once it’s connected. It can add ideas to your GitCMS calendar, give them planned dates, move them, and draft what’s due. It can also schedule a reviewed task to publish, if your account may publish, and GitCMS tells it to show you what would go live and ask first.`,
    },
    {
      question: `Can ${name} run an SEO audit every week?`,
      answer: `${family === 'personal' ? `Yes, if your ${name} setup can run tasks on a schedule.` : `It can run one whenever you ask. To repeat it, use scheduled tasks if ${name} offers them on your plan, or paste the prompt each week.`} GitCMS supplies the search data, what each published change did in the 28 days after, and skills such as Search opportunities, Blog refresher and Technical SEO audit. GitCMS doesn’t start the agent itself.`,
    },
  ]
}

export const agentList: ReadonlyArray<AgentInfo> = AGENTS.map((agent) => ({ ...agent, faqs: [...growthFaqs(agent), ...agent.faqs] }))

export const agentsBySlug: Readonly<Record<string, AgentInfo>> =
  Object.fromEntries(agentList.map((agent) => [agent.slug, agent]))

export function getAgent(slug: string) {
  return agentsBySlug[slug]
}

/**
 * Agents shown in directories (agent grids, footer, related agents). Coding
 * agents are the Day One build story: their pages stay reachable from setup
 * docs and handoff content, but they aren't listed alongside the Day Two
 * agents that run the website.
 */
export const directoryAgentList = agentList.filter(
  (agent) => agent.family !== 'coding',
)

/** Families listed on /agents; coding agents are reached from setup docs. */
export const SHARED_AGENT_FAMILIES: ReadonlyArray<AgentFamily> = ['assistant', 'personal']

export function getAgentsByFamily(family: AgentFamily) {
  return agentList.filter((agent) => agent.family === family)
}

export function getAgentLandingTitle(agent: AgentInfo) {
  // Coding agents' pages are found by "cms for claude code"; the others by what the agent can do.
  return agent.family === 'coding'
    ? `CMS for ${agent.name}: SEO, Content, and Client Edits — GitCMS`
    : `Run Your Website SEO with ${agent.name}: CMS Connector — GitCMS`
}

export function getAgentLandingDescription(agent: AgentInfo) {
  return agent.description
}
