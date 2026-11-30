/**
 * Customer testimonials shown on marketing pages, stored in
 * `src/data/testimonials.json` (GitCMS Site Data). Every quote must be
 * approved by the person quoted before it ships (`approved: true`).
 */
import testimonialsData from '@/data/testimonials.json'

export type TestimonialPersona = 'agency' | 'solo' | 'startup'

export type Testimonial = {
  id: string
  name: string
  role: string
  /** Customer site or company; linking customers is fine, never competitors. */
  site?: { label: string; href?: string }
  avatarSrc?: string
  /** Short context chip, e.g. the move they made. */
  context: string
  persona: TestimonialPersona
  /** One-line pull quote for compact layouts. */
  highlight: string
  quote: string
  approved: boolean
}

function parsePersona(value: string): TestimonialPersona {
  if (value === 'agency' || value === 'solo' || value === 'startup') {
    return value
  }
  throw new Error(`Invalid testimonial persona in src/data/testimonials.json: ${value}`)
}

export const testimonials: ReadonlyArray<Testimonial> = testimonialsData.items.map((item) => ({
  id: item.id,
  name: item.name,
  role: item.role,
  site: item.site,
  avatarSrc: item.avatarSrc,
  context: item.context,
  persona: parsePersona(item.persona),
  highlight: item.highlight,
  quote: item.quote,
  approved: item.approved,
}))

/** Testimonials cleared for publishing. */
export const publishedTestimonials = testimonials.filter(
  (testimonial) => testimonial.approved,
)
