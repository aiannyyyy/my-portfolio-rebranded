import Link from "next/link"
import { getCaseStudy } from "@/data"

// Most visitors never scroll past the hero, so the strongest project gets a card right below it.
const FEATURED_SLUG = "job-assistant"
const FACTS = ["8 official job sources", "Encrypted personal data", "800+ automated tests"]

const button = { display:"inline-flex", alignItems:"center", justifyContent:"center", minHeight:"40px", padding:"8px 16px", borderRadius:"6px", fontSize:"0.85rem", fontWeight:500, textDecoration:"none" }

export default function FeaturedProject() {
  const cs = getCaseStudy(FEATURED_SLUG)
  if (!cs) return null

  return (
    <section aria-labelledby="featured-title" style={{ padding:"24px", borderBottom:"1px solid var(--border)" }}>
      <p style={{ fontSize:"0.75rem", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:"var(--accent)", margin:"0 0 12px" }}>Featured project</p>
      <div style={{ display:"flex", gap:"20px", alignItems:"flex-start", padding:"20px", borderRadius:"10px", border:"1px solid var(--border)", backgroundColor:"var(--surface)" }}>
        {/* Top of the phone screenshot, cropped so the card stays short. */}
        <Link href={`/projects/${cs.slug}`} aria-hidden="true" tabIndex={-1} style={{ flex:"0 0 auto", width:"clamp(80px, 20vw, 120px)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cs.images[0].replace(/\.webp$/, "-sm.webp")} alt="" width={360} height={480} decoding="async" style={{ width:"100%", height:"auto", aspectRatio:"3 / 4", objectFit:"cover", objectPosition:"top", display:"block", borderRadius:"8px", border:"1px solid var(--border)" }} />
        </Link>
        <div style={{ minWidth:0, flex:1 }}>
          <h2 id="featured-title" style={{ fontSize:"1.1rem", fontWeight:600, color:"var(--text)", margin:"0 0 6px" }}>{cs.title}</h2>
          <p style={{ fontSize:"0.875rem", lineHeight:1.6, color:"var(--muted)", margin:"0 0 10px" }}>
            A phone-first app that finds remote developer jobs daily, ranks them, flags scam posts and helps prepare honest applications.
          </p>
          <ul style={{ listStyle:"none", padding:0, margin:"0 0 14px", display:"flex", flexWrap:"wrap", gap:"6px" }}>
            {FACTS.map((f) => (
              <li key={f} style={{ fontSize:"0.75rem", padding:"3px 10px", borderRadius:"9999px", border:"1px solid var(--border)", color:"var(--text)" }}>{f}</li>
            ))}
          </ul>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"10px" }}>
            <Link href={`/projects/${cs.slug}`} style={{ ...button, backgroundColor:"var(--accent)", color:"#ffffff", border:"1px solid var(--accent)" }}>View case study</Link>
            <a href={cs.demoUrl} target="_blank" rel="noopener noreferrer" style={{ ...button, backgroundColor:"transparent", color:"var(--accent)", border:"1px solid var(--accent)" }}>Try live demo</a>
          </div>
        </div>
      </div>
    </section>
  )
}
