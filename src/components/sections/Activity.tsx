import ContributionGraph from "@/components/ContributionGraph"
import type { Contributions } from "@/lib/contributions"
import { formatCheckedTime, formatShortDate, repoLabel, type DemoReport, type ShippedItem } from "@/lib/liveStatus"

const card = { padding:"18px 20px", borderRadius:"8px", border:"1px solid var(--border)", backgroundColor:"var(--surface)", minWidth:0 }
const cardTitle = { fontSize:"0.95rem", fontWeight:600, color:"var(--text)", margin:"0 0 4px" }
const cardNote = { fontSize:"0.75rem", color:"var(--muted)", margin:"0 0 12px" }
const row = { display:"flex", alignItems:"center", justifyContent:"space-between", gap:"12px", padding:"8px 0", borderTop:"1px solid var(--border)" }

function Dot({ online }: { online: boolean }) {
  return <span aria-hidden="true" style={{ display:"inline-block", flex:"0 0 auto", width:"8px", height:"8px", borderRadius:"50%", backgroundColor: online ? "#16a34a" : "#dc2626", marginRight:"8px" }} />
}

export default function Activity({ report, shipped, contributions }: { report: DemoReport; shipped: ShippedItem[]; contributions: Contributions | null }) {
  if (!report.demos.length && !shipped.length && !contributions) return null
  return (
    <section id="activity" style={{ padding:"32px 24px", borderBottom:"1px solid var(--border)" }}>
      <h2 style={{ fontSize:"0.75rem", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase", color:"var(--accent)", marginBottom:"8px" }}>Live activity</h2>
      <p style={{ fontSize:"0.8rem", color:"var(--muted)", margin:"0 0 20px" }}>Updated automatically every hour.</p>
      {contributions && (
        <div style={{ ...card, marginBottom:"12px" }}>
          <h3 style={cardTitle}>{contributions.total.toLocaleString("en-US")} GitHub contributions in the last year</h3>
          <p style={cardNote}>Includes work in private repos, shown as counts only.</p>
          <ContributionGraph data={contributions} />
        </div>
      )}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap:"12px" }}>
        {report.demos.length > 0 && (
          <div style={card}>
            <h3 style={cardTitle}>Demo status</h3>
            <p style={cardNote}>Checked {formatCheckedTime(report.checkedAt)} (PH time)</p>
            <ul style={{ listStyle:"none", padding:0, margin:0 }}>
              {report.demos.map((d) => (
                <li key={d.url} style={row}>
                  <a href={d.url} target="_blank" rel="noopener noreferrer" style={{ display:"flex", alignItems:"center", minHeight:"32px", minWidth:0, fontSize:"0.85rem", color:"var(--text)", textDecoration:"none" }}>
                    <Dot online={d.online} />
                    <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.title}</span>
                  </a>
                  <span style={{ flex:"0 0 auto", fontSize:"0.75rem", color: d.online ? "var(--muted)" : "#dc2626" }}>
                    {d.online ? "Online" : "Not responding"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {shipped.length > 0 && (
          <div style={card}>
            <h3 style={cardTitle}>Recently shipped</h3>
            <p style={cardNote}>Latest merged pull requests in my public repos</p>
            <ul style={{ listStyle:"none", padding:0, margin:0 }}>
              {shipped.map((s) => (
                <li key={s.url} style={{ ...row, alignItems:"flex-start" }}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ display:"block", minWidth:0, fontSize:"0.85rem", lineHeight:1.45, color:"var(--text)", textDecoration:"none" }}>
                    {s.title}
                    <span style={{ display:"block", fontSize:"0.75rem", color:"var(--muted)", marginTop:"2px" }}>{repoLabel[s.repo] ?? s.repo}</span>
                  </a>
                  <span style={{ flex:"0 0 auto", fontSize:"0.75rem", color:"var(--muted)" }}>{formatShortDate(s.mergedAt)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
