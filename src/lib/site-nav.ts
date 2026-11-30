/** Site-wide navigation, shared by the header and the footer. */
import type { LucideIcon } from 'lucide-react'
import { BookA, Bot, Building2, GitCompareArrows, History, Laptop, Newspaper, PenLine, Puzzle, Rocket, SearchCheck, Signpost, SquareTerminal, Wrench } from 'lucide-react'
import navigationData from '@/data/navigation.json'
import { features } from '@/lib/features'
import { frameworkList } from '@/lib/framework-data'
import type { UseCaseSlug } from '@/lib/use-cases'
import { useCases } from '@/lib/use-cases'

export type NavLink = { label: string; href: string; blurb: string; icon: LucideIcon; badge?: 'Soon' | 'Alpha' }

const NAV_ICONS: Record<string, LucideIcon> = {
  'book-a': BookA,
  bot: Bot,
  'git-compare-arrows': GitCompareArrows,
  history: History,
  newspaper: Newspaper,
  puzzle: Puzzle,
  'search-check': SearchCheck,
  signpost: Signpost,
  'square-terminal': SquareTerminal,
  wrench: Wrench,
}

function resolveNavIcon(key: string): LucideIcon {
  const icon = NAV_ICONS[key]
  if (!icon) {
    throw new Error(`Unknown navigation icon key in src/data/navigation.json: ${key}`)
  }
  return icon
}

function parseNavBadge(value: string | undefined): NavLink['badge'] {
  if (value === 'Alpha' || value === 'Soon') return value
  return undefined
}

function toNavLinks(
  items: ReadonlyArray<{ label: string; href: string; blurb: string; icon: string; badge?: string }>,
): ReadonlyArray<NavLink> {
  return items.map((item) => ({
    label: item.label,
    href: item.href,
    blurb: item.blurb,
    icon: resolveNavIcon(item.icon),
    badge: parseNavBadge(item.badge),
  }))
}

export const USE_CASE_ICONS: Record<UseCaseSlug, LucideIcon> = {
  agencies: Building2,
  freelancers: Laptop,
  startups: Rocket,
  'solo-builders': PenLine,
}

/** Feature pages, plus extra links from `src/data/navigation.json` (e.g. SEO). */
export const FEATURE_LINKS: ReadonlyArray<NavLink> = [
  ...features.map((feature) => ({ label: feature.name, href: feature.path, blurb: feature.blurb, icon: feature.icon, badge: feature.alpha && ('Alpha' as const) })),
  ...toNavLinks(navigationData.header.extraFeatureLinks),
]

export const PLATFORM_LINKS: ReadonlyArray<NavLink> = toNavLinks(navigationData.header.platformLinks)

export const USE_CASE_LINKS: ReadonlyArray<NavLink> = useCases.map((useCase) => ({ label: useCase.name, href: useCase.path, blurb: useCase.blurb, icon: USE_CASE_ICONS[useCase.slug] }))

export const FRAMEWORK_LINKS = frameworkList.map((framework) => ({ label: framework.name, href: `/git-based-cms-for-${framework.slug}/`, logo: framework.logo }))

export const LEARN_LINKS: ReadonlyArray<NavLink> = toNavLinks(navigationData.header.learnLinks)

export const UPDATE_LINKS: ReadonlyArray<NavLink> = toNavLinks(navigationData.header.updateLinks)

export const RESOURCE_LINKS: ReadonlyArray<NavLink> = [...LEARN_LINKS, ...UPDATE_LINKS]
