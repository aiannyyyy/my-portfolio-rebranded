import type { Contributions } from "@/lib/contributions"

const CELL = 10
const GAP = 3

function label(day: { date: string; count: number }) {
  const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(day.date + "T00:00:00Z"))
  return `${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${date}`
}

// Squares grow to fill the card on wide screens (up to 18px). Newest weeks sit on the right. On narrow screens the oldest weeks are clipped on the left,
// so a phone shows the most recent months without scrolling. width 0 + minWidth 100% keeps the
// graph from widening the page: it takes the card width instead of its own.
export default function ContributionGraph({ data }: { data: Contributions }) {
  return (
    <div>
      <div role="img" aria-label={`${data.total.toLocaleString("en-US")} GitHub contributions in the last year`} style={{ display:"flex", justifyContent:"flex-end", overflow:"hidden", gap:`${GAP}px`, width:0, minWidth:"100%" }}>
        {data.weeks.map((week, w) => (
          <div key={w} aria-hidden="true" style={{ display:"flex", flexDirection:"column", gap:`${GAP}px`, flex:"1 1 0", minWidth:`${CELL}px`, maxWidth:"18px" }}>
            {week.map((day, d) => (
              <span key={d} title={day ? label(day) : undefined} style={{ width:"100%", aspectRatio:"1", borderRadius:"2px", backgroundColor: day ? `var(--contrib-${day.level})` : "transparent" }} />
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden="true" style={{ display:"flex", alignItems:"center", justifyContent:"flex-end", gap:"4px", marginTop:"10px", fontSize:"0.75rem", color:"var(--muted)" }}>
        Less
        {[0, 1, 2, 3, 4].map((l) => <span key={l} style={{ width:`${CELL}px`, height:`${CELL}px`, borderRadius:"2px", backgroundColor:`var(--contrib-${l})` }} />)}
        More
      </div>
    </div>
  )
}
