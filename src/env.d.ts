/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_APP_URL?: string
  /** The PostHog project key, shared with the app. Unset means no analytics. */
  readonly PUBLIC_POSTHOG_KEY?: string
  /** GitCMS's no-cost plan: `preview` (read only) or unset for Free. Match the app's FREE_PLAN_MODE (see `lib/free-plan.ts`). */
  readonly PUBLIC_FREE_PLAN_MODE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
