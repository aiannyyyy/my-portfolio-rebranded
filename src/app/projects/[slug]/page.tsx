import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import PortfolioLayout from "@/components/layout/PortfolioLayout"
import CaseStudyScreens from "@/components/CaseStudyScreens"
import { caseStudies, getCaseStudy } from "@/data"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug)
  if (!cs) return {}
  return {
    title: `${cs.title} - Case Study | John Adrian Ticatic`,
    description: cs.tagline,
    alternates: { canonical: `/projects/${cs.slug}` },
    openGraph: { type: "article", url: `/projects/${cs.slug}`, title: `${cs.title} - Case Study`, description: cs.tagline },
    twitter: { card: "summary_large_image", title: `${cs.title} - Case Study`, description: cs.tagline },
  }
}

const section = { padding:"32px 24px", borderBottom:"1px solid var(--border)" }
const heading = { fontSize:"0.75rem", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase" as const, color:"var(--accent)", marginBottom:"20px" }
const card = { padding:"16px", borderRadius:"8px", border:"1px solid var(--border)", backgroundColor:"var(--surface)" }
const body = { fontSize:"0.875rem", color:"var(--muted)", lineHeight:1.7, margin:0 }
const cardTitle = { fontSize:"0.9rem", fontWeight:600, color:"var(--text)", margin:"0 0 6px" }
const grid = { display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))", gap:"12px" }
const button = { fontSize:"0.8rem", padding:"8px 14px", borderRadius:"6px", backgroundColor:"var(--accent)", color:"#ffffff", textDecoration:"none" }

function Arrow() {
  return <div aria-hidden="true" style={{ textAlign:"center", color:"var(--muted)", fontSize:"0.9rem", lineHeight:1, padding:"4px 0" }}>↓</div>
}

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug)
  if (!cs) notFound()

  return (
    <PortfolioLayout>
      <section style={section}>
        <Link href="/#projects" style={{ fontSize:"0.8rem", color:"var(--muted)", textDecoration:"none" }}>← Back to projects</Link>
        <p style={{ ...heading, marginTop:"24px", marginBottom:"8px" }}>Case study</p>
        <h1 style={{ fontSize:"1.6rem", fontWeight:600, color:"var(--text)", margin:"0 0 12px" }}>{cs.title}</h1>
        <p style={{ fontSize:"0.95rem", color:"var(--muted)", lineHeight:1.7, margin:"0 0 20px", maxWidth:"680px" }}>{cs.tagline}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"8px", marginBottom:"16px" }}>
          <a href={cs.demoUrl} target="_blank" rel="noopener noreferrer" style={button}>Open the live demo</a>
        </div>
        <p style={{ fontSize:"0.75rem", color:"var(--muted)", lineHeight:1.6, margin:"0 0 20px", maxWidth:"680px" }}>{cs.repoNote}</p>
        <p style={{ fontSize:"0.8rem", color:"var(--text)", margin:"0 0 10px" }}><strong>Role:</strong> <span style={{ color:"var(--muted)" }}>{cs.role}</span></p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
          {cs.stack.map((t) => (
            <span key={t} style={{ fontSize:"0.7rem", padding:"2px 8px", borderRadius:"4px", backgroundColor:"var(--canvas)", border:"1px solid var(--border)", color:"var(--accent)", fontFamily:"monospace" }}>{t}</span>
          ))}
        </div>
      </section>

      <section style={section}>
        <h2 style={heading}>The problem</h2>
        <ul style={{ ...body, paddingLeft:"20px", display:"flex", flexDirection:"column", gap:"8px" }}>
          {cs.problem.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>

      {cs.video && (
        <section style={section}>
          <h2 style={heading}>Quick tour (silent, sample data)</h2>
          <video
            src={cs.video}
            poster={cs.video.replace(/\.mp4$/, "-poster.webp")}
            aria-label={`${cs.title} demo tour`}
            controls
            muted
            playsInline
            preload="metadata"
            style={{ display:"block", width:"100%", maxWidth: cs.imageLayout === "phone" ? "320px" : "860px", height:"auto", borderRadius:"8px", border:"1px solid var(--border)", backgroundColor:"#000000" }}
          />
        </section>
      )}

      <section style={section}>
        <h2 style={heading}>Screens (demo, sample data)</h2>
        <CaseStudyScreens title={cs.title} images={cs.images} captions={cs.imageCaptions} layout={cs.imageLayout} />
      </section>

      <section style={section}>
        <h2 style={heading}>What it does</h2>
        <div style={grid}>
          {cs.features.map((f) => (
            <div key={f.title} style={card}>
              <h3 style={cardTitle}>{f.title}</h3>
              <p style={body}>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h2 style={heading}>Architecture</h2>
        <div style={grid}>
          {cs.architecture.map((lane) => (
            <div key={lane.title}>
              <p style={{ fontSize:"0.8rem", fontWeight:600, color:"var(--text)", margin:"0 0 10px" }}>{lane.title}</p>
              {lane.steps.map((step, i) => (
                <div key={step.label}>
                  {i > 0 && <Arrow />}
                  {step.detail ? (
                    <div style={card}>
                      <p style={{ ...cardTitle, fontSize:"0.85rem", margin:"0 0 4px" }}>{step.label}</p>
                      <p style={{ ...body, fontSize:"0.8rem", lineHeight:1.6 }}>{step.detail}</p>
                    </div>
                  ) : (
                    <div style={{ ...card, padding:"12px 16px" }}>
                      <p style={{ ...body, fontSize:"0.8rem", color:"var(--text)", lineHeight:1.6 }}>{step.label}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h2 style={heading}>Security decisions</h2>
        <div style={grid}>
          {cs.security.map((s) => (
            <div key={s.title} style={card}>
              <h3 style={cardTitle}>{s.title}</h3>
              <p style={body}>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={section}>
        <h2 style={heading}>How it was built</h2>
        <ul style={{ ...body, paddingLeft:"20px", display:"flex", flexDirection:"column", gap:"8px" }}>
          {cs.engineering.map((e) => <li key={e}>{e}</li>)}
        </ul>
        <div style={{ marginTop:"24px" }}>
          <a href={cs.demoUrl} target="_blank" rel="noopener noreferrer" style={button}>Try the demo</a>
        </div>
      </section>
    </PortfolioLayout>
  )
}
