/**
 * Well-known teams whose public site content (docs, blog, changelog) lives
 * as Markdown or MDX in Git, stored in `src/data/teams.json` (GitCMS Site
 * Data). Each featured entry links the public source that shows it. Logos are
 * from Simple Icons (CC0).
 */
import teamsData from '@/data/teams.json'

export type CodeFirstTeam = {
  name: string
  logoPath: string
  sourceUrl: string
}

export type MarqueeCompany = {
  name: string
  logo: string
}

export const codeFirstTeams: ReadonlyArray<CodeFirstTeam> = teamsData.featured

export const marqueeCompanies: ReadonlyArray<MarqueeCompany> = teamsData.marquee
