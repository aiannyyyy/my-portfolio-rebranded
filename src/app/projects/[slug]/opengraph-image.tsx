import { getCaseStudy } from "@/data"
import { ogCard, ogSize } from "@/lib/ogCard"

// Link preview for each case study, so a shared link shows which project it opens.
export const alt = "Case study by John Adrian Ticatic"
export const size = ogSize
export const contentType = "image/png"

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const cs = getCaseStudy((await params).slug)
  return ogCard({
    kicker: "Case study",
    title: cs?.title ?? "Case study",
    subtitle: cs?.tagline ?? "",
  })
}
