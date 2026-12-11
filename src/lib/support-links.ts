/** Community, support, and footer company links from `src/data/navigation.json`. */
import navigationData from '@/data/navigation.json'

/** Community and support invite. Discord is the support channel. */
export const DISCORD_INVITE_URL: string = navigationData.footer.support.discordUrl

/** This website's public source, which GitCMS edits as its own dogfood site. */
export const SITE_REPOSITORY_URL: string = navigationData.footer.support.repositoryUrl

/** GitCMS on X. */
export const X_URL = 'https://x.com/gitcms_app'

/** Internal pages shown in the footer Company column alongside GitHub and Discord. */
export const FOOTER_COMPANY_LINKS: ReadonlyArray<{ label: string; href: string }> =
  navigationData.footer.companyLinks
