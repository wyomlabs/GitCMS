import type { CodeFile, EditedFile, FrameworkShowcase } from './types'

/** Lights up one line (from 1) at demo step `at`: a link to a field, or one side of a saved diff. */
export interface LineMark {
  line: number
  at: number
  kind: 'link' | 'add' | 'del'
}

const lineOf = (lines: ReadonlyArray<string>, file: CodeFile, test: (line: string) => boolean, wanted: string) => {
  const index = lines.findIndex(test)
  if (index === -1) throw new Error(`framework-showcase: no line of ${file.path} has ${wanted}.`)
  return index
}

/** `key: …`, `key = …` or `"key": …`, whatever the file's format. */
const holdsKey = (key: string) => {
  const pattern = new RegExp(`^\\s*["']?${key}["']?\\??\\s*[:=]`)
  return (line: string) => pattern.test(line)
}

/** The lines of one config or entry that the demo links to the folder (step 0) and to each field (steps 1…). */
export function linkedLines(file: CodeFile, { folder, fields }: Pick<FrameworkShowcase['collections'], 'folder' | 'fields'>): Array<LineMark> {
  const lines = file.code.split('\n')
  const marks: Array<LineMark> = []
  const link = (index: number, at: number) => { if (index !== -1) marks.push({ line: index + 1, at, kind: 'link' }) }
  if ('line' in folder) link(lines.findIndex((line) => line.includes(folder.line)), 0)
  fields.forEach((field, index) => link(lines.findIndex(holdsKey(field.key)), index + 1))
  return marks
}

/** The file with both sides of every edit, the new lines and the struck-out old ones marked from step `at`. */
export function diffOf(file: EditedFile, at: number): { code: string; marks: Array<LineMark> } {
  const lines = file.code.split('\n')
  const marks: Array<LineMark> = []
  for (const [before, after] of file.edits) {
    const index = lineOf(lines, file, (line) => line.includes(before), `“${before}”`)
    lines.splice(index + 1, 0, lines[index].replace(before, after))
    marks.push({ line: index + 1, at, kind: 'del' }, { line: index + 2, at, kind: 'add' })
  }
  // An earlier edit further down the file moves with the lines added above it.
  const sorted = file.edits.map(([before]) => file.code.indexOf(before))
  if (sorted.some((position, index) => index > 0 && position < sorted[index - 1])) throw new Error(`framework-showcase: list ${file.path}'s edits from top to bottom.`)
  return { code: lines.join('\n'), marks }
}

/** The file as the save leaves it. */
export function savedCode(file: EditedFile) {
  return file.edits.reduce((code, [before, after]) => code.replace(before, after), file.code)
}
