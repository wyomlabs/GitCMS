import type { CodeLanguage } from 'astro'
import type { FrameworkFaq } from '../framework-data'

/**
 * What `/git-based-cms-for-<framework>/` shows: the files that framework's
 * sites really have, next to what an editor sees for them. Each framework has
 * its own file here, with its own demo site; never copy one and change the
 * name. Claims are about the app: check them against `content/docs/features/`
 * and how the editor really opens that framework's syntax.
 */
export interface FrameworkShowcase {
  seoDescription: string
  lead: string
  /** Where this framework's sites keep a footer, for the hero's editor demo. */
  footerFile: string
  /** The entry the demos open: its collection's label and its title. */
  entry: { collection: string; title: string }
  collections: ShowcaseSection & {
    /** The demo site's collections, the entry's own among them. */
    names: ReadonlyArray<string>
    /**
     * Where the entry's folder shows in the files: a line of the config that
     * names it, or the folder itself when the files live there by convention.
     */
    folder: { line: string } | { path: string }
    files: ReadonlyArray<CodeFile>
    /** The entry's fields, each lit up with the lines of `files` that hold its key. */
    fields: ReadonlyArray<ShowcaseField>
    note: string
  }
  markdown: ShowcaseSection & {
    /** Its one edit is `text` becoming `text` and `added`. */
    file: EditedFile
    heading: string
    text: string
    added: string
    block: SyntaxBlock
    list: ReadonlyArray<string>
  }
  data: ShowcaseSection & {
    file: EditedFile
    crumbs: ReadonlyArray<string>
    fields: ReadonlyArray<DataField>
  }
  seo: ShowcaseSection
  start: {
    title: string
    description: string
    paths: ReadonlyArray<{ title: string; body: string; prompts: ReadonlyArray<string> }>
  }
  /** When GitCMS suits these sites, and the CMS (by product id) to pick when it doesn't. */
  fit: {
    gitcms: ReadonlyArray<{ when: string; link?: { label: string; href: string } }>
    others: ReadonlyArray<{ product: string; when: string }>
  }
  faqs: ReadonlyArray<FrameworkFaq>
}

export interface ShowcaseSection {
  title: string
  description: string
  points: ReadonlyArray<{ title: string; body: string; link?: { label: string; href: string } }>
}

export interface CodeFile {
  path: string
  lang: CodeLanguage
  code: string
}

/** A file before a save, and the lines the save replaces: `[old text, new text]`, each inside one line. */
export interface EditedFile extends CodeFile {
  edits: ReadonlyArray<readonly [string, string]>
}

export interface ShowcaseField {
  label: string
  /** The field's key in the files. */
  key: string
  kind: 'text' | 'number' | 'date' | 'select' | 'chips' | 'toggle' | 'image' | 'reference'
  value: string
  /** What the control does, in a few words. */
  hint: string
}

/**
 * How the editor opens the framework's own syntax. A `component` is JSX or an
 * admonition edited as a form; `source` is everything else (shortcodes, Liquid,
 * MDC, Vue and Svelte tags): a labelled block holding the code as written.
 */
export type SyntaxBlock =
  | { kind: 'component'; name: string; props: ReadonlyArray<readonly [string, string]>; body?: string }
  | { kind: 'source'; label: string; code: string }

/** A control in the data file's form. `edit` is the value typed into it; `toggle` is a switch the demo turns on. */
export type DataField =
  | { label: string; value: string; edit?: string }
  | { label: string; toggle: string }
