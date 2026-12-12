export type PublicImageMetadata = { width: number; height: number }

export const publicImageMetadata = {
  '/images/blog/content-is-just-code/ai-workflow.webp': { width: 1672, height: 941 },
  '/images/blog/content-is-just-code/day-zero-pipeline.webp': { width: 1672, height: 941 },
  '/images/blog/content-is-just-code/two-models.webp': { width: 1672, height: 941 },
  '/images/blog/git-based-cms-vs-headless-cms/ai-agent-compatibility.webp': { width: 1672, height: 941 },
  '/images/blog/git-based-cms-vs-headless-cms/architecture-comparison.webp': { width: 1672, height: 941 },
  '/images/blog/git-based-cms-vs-headless-cms/workflow-comparison.webp': { width: 2752, height: 1536 },
  '/images/docs/screenshots/ai-skills.webp': { width: 1800, height: 1155 },
  '/images/docs/screenshots/cli-onboarding-monorepo.webp': { width: 823, height: 857 },
  '/images/docs/screenshots/cli-onboarding-single.webp': { width: 872, height: 774 },
  '/images/docs/screenshots/collection-list-view.webp': { width: 1800, height: 791 },
  '/images/docs/screenshots/collection-settings-blogs.webp': { width: 1800, height: 1225 },
  '/images/docs/screenshots/connect-agent.webp': { width: 1744, height: 508 },
  '/images/docs/screenshots/content-tasks-board.webp': { width: 1800, height: 664 },
  '/images/docs/screenshots/content-tasks-calendar.webp': { width: 1800, height: 1283 },
  '/images/docs/screenshots/editor-entry.webp': { width: 1800, height: 1368 },
  '/images/docs/screenshots/invite-member-roles.webp': { width: 1344, height: 1114 },
  '/images/docs/screenshots/link-hover-card.webp': { width: 1800, height: 437 },
  '/images/docs/screenshots/media-library.webp': { width: 1800, height: 791 },
  '/images/docs/screenshots/media-picker.webp': { width: 972, height: 600 },
  '/images/docs/screenshots/page-actions-live-link.webp': { width: 1108, height: 574 },
  '/images/docs/screenshots/publishing-settings-review.webp': { width: 1800, height: 406 },
  '/images/docs/screenshots/review-comments-approval.webp': { width: 1479, height: 1013 },
  '/images/docs/screenshots/search-data-settings.webp': { width: 1800, height: 653 },
  '/images/docs/screenshots/seo-page-panel.webp': { width: 1800, height: 1368 },
  '/images/docs/screenshots/seo-search-opportunities.webp': { width: 1800, height: 930 },
  '/images/docs/screenshots/setup-agent-gitcms-init.webp': { width: 1336, height: 892 },
  '/images/docs/screenshots/setup-content-checklist.webp': { width: 1800, height: 1013 },
  '/images/docs/screenshots/site-data-list-editor.webp': { width: 1800, height: 791 },
  '/images/docs/screenshots/site-data-settings.webp': { width: 1550, height: 942 },
  '/images/docs/screenshots/site-home.webp': { width: 1800, height: 1125 },
  '/images/docs/screenshots/schedule-publish.webp': { width: 896, height: 692 },
  '/images/docs/screenshots/task-panel.webp': { width: 1080, height: 1360 },
  '/images/founder-waishnav.jpg': { width: 400, height: 400 },
  '/images/landing/users/bhavik.jpg': { width: 392, height: 392 },
  '/images/landing/users/bishakh.jpg': { width: 400, height: 400 },
  '/images/landing/users/chinmay.jpg': { width: 369, height: 369 },
  '/images/landing/users/nicole-jeanette.webp': { width: 491, height: 491 },
  '/images/video-posters/guides/chatgpt-setup.webp': { width: 1280, height: 720 },
  '/images/video-posters/guides/claude-setup.webp': { width: 1280, height: 720 },
} as const satisfies Record<string, PublicImageMetadata>

type PublicImagePath = keyof typeof publicImageMetadata

export function getPublicImageMetadata(src: string) {
  if (!Object.hasOwn(publicImageMetadata, src)) return undefined
  // SAFETY: Object.hasOwn above proves src is a key in publicImageMetadata.
  return publicImageMetadata[src as PublicImagePath]
}
