import { getNote } from "@/data/notes"
import { ogCard, ogSize } from "@/lib/ogCard"

// Link preview for each engineering note.
export const alt = "Engineering note by John Adrian Ticatic"
export const size = ogSize
export const contentType = "image/png"

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const note = getNote((await params).slug)
  return ogCard({
    kicker: "Engineering note",
    title: note?.title ?? "Engineering note",
    subtitle: note?.summary ?? "",
  })
}
