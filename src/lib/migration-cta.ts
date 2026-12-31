/**
 * What migration guides and migration prompts ask the reader to do next. They
 * end with a site in a repository and nobody but a developer able to edit it,
 * so the next step is the editor, not a general pitch.
 */
import { loginUrl } from '@/lib/start-login'

export const MIGRATION_CTA = {
  title: 'After the move, who edits the site?',
  description: 'GitCMS gives clients and marketers back the admin they had, on the new repository. No GitHub account, and nothing else to migrate.',
  label: 'See it on your repo',
  href: loginUrl('/'),
}
