/**
 * The founder's note, one version per audience, stored in
 * `src/data/founder-notes.json` (GitCMS Site Data). Lowercase and first person
 * on purpose (CONTENT.md: founder pieces). Wrap a phrase in **double asterisks**
 * to bold it. No prices here; pricing copy reads from positioning.ts.
 */
import founderNotesData from '@/data/founder-notes.json'

export type FounderNoteKey = 'home' | 'agencies' | 'freelancers' | 'startups' | 'solo-builders'

function toParagraphs(items: ReadonlyArray<{ text: string }>): ReadonlyArray<string> {
  return items.map((item) => item.text)
}

export const FOUNDER_NOTES: Record<FounderNoteKey, ReadonlyArray<string>> = {
  home: toParagraphs(founderNotesData.home),
  agencies: toParagraphs(founderNotesData.agencies),
  freelancers: toParagraphs(founderNotesData.freelancers),
  startups: toParagraphs(founderNotesData.startups),
  'solo-builders': toParagraphs(founderNotesData.soloBuilders),
}
