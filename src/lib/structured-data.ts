export interface FaqItem {
  question: string
  answer: string
}

export interface RankedPickItem {
  rank: number
  name: string
  description?: string
}

export function faqGraphNode(faqs: ReadonlyArray<FaqItem>) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function faqStructuredData(faqs: ReadonlyArray<FaqItem>) {
  return {
    '@context': 'https://schema.org',
    ...faqGraphNode(faqs),
  }
}

export function itemListGraphNode(
  name: string,
  items: ReadonlyArray<RankedPickItem>,
) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: items.map((item) => ({
      '@type': 'ListItem',
      position: item.rank,
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
    })),
  }
}

function stripInlineMarkdown(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Extract `### Question` + answer blocks under a `## FAQ` heading in MDX/Markdown. */
export function extractFaqsFromMarkdown(body: string): Array<FaqItem> {
  const headingMatch = body.match(/^##\s+FAQ\s*$/m)
  if (!headingMatch || headingMatch.index === undefined) return []

  const afterHeading = body.slice(headingMatch.index + headingMatch[0].length)
  const nextSectionMatch = afterHeading.match(/\n##\s+/)
  const section = nextSectionMatch?.index !== undefined
    ? afterHeading.slice(0, nextSectionMatch.index)
    : afterHeading

  const faqs: Array<FaqItem> = []
  const questionMatches = [...section.matchAll(/^###\s+(.+)$/gm)]

  for (let i = 0; i < questionMatches.length; i++) {
    const current = questionMatches[i]
    const next = questionMatches[i + 1]
    const start = (current.index ?? 0) + current[0].length
    const end = next?.index ?? section.length
    const rawAnswer = section
      .slice(start, end)
      .split(/\n\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(
        (paragraph) =>
          paragraph.length > 0 &&
          !paragraph.startsWith('**Research basis:') &&
          !paragraph.startsWith('Disclosure:') &&
          !paragraph.startsWith('<'),
      )
      .join(' ')

    const question = stripInlineMarkdown(current[1])
    const answer = stripInlineMarkdown(rawAnswer)
    if (question && answer) {
      faqs.push({ question, answer })
    }
  }

  return faqs
}

/** Extract ranked `<AlternativePick rank={N} name="..." bestFor="..." />` entries from MDX. */
export function extractAlternativePicksFromMarkdown(
  body: string,
): Array<RankedPickItem> {
  const picks: Array<RankedPickItem> = []
  for (const match of body.matchAll(/<AlternativePick\b([\s\S]*?)>/g)) {
    const props = match[1]
    const rank = Number(props.match(/rank\s*=\s*\{(\d+)\}/)?.[1] ?? 0)
    const name = props.match(/name\s*=\s*["']([^"']+)["']/)?.[1]?.trim() ?? ''
    const bestFor = props.match(/bestFor\s*=\s*["']([^"']+)["']/)?.[1]?.trim()
    if (rank > 0 && name) {
      picks.push({ rank, name, ...(bestFor ? { description: bestFor } : {}) })
    }
  }
  return picks.sort((a, b) => a.rank - b.rank)
}
