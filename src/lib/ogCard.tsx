import { ImageResponse } from "next/og"
import { personal } from "@/data"

// Shared look for the link-preview images of case studies and notes, matching the home page card.
export const ogSize = { width: 1200, height: 630 }

const clip = (text: string, max: number) => (text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text)

export function ogCard({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"space-between", padding:"72px 80px", backgroundColor:"#0d1117", color:"#e6edf3", fontFamily:"sans-serif" }}>
        <div style={{ display:"flex", flexDirection:"column" }}>
          <div style={{ fontSize:30, color:"#58a6ff", letterSpacing:4, textTransform:"uppercase" }}>{kicker}</div>
          <div style={{ fontSize: title.length > 40 ? 60 : 68, fontWeight:700, lineHeight:1.15, marginTop:22 }}>{clip(title, 70)}</div>
          <div style={{ fontSize:30, lineHeight:1.4, color:"#8b949e", marginTop:22 }}>{clip(subtitle, title.length > 40 ? 110 : 150)}</div>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:"2px solid #30363d", paddingTop:28 }}>
          <div style={{ display:"flex", flexDirection:"column" }}>
            <div style={{ fontSize:32, fontWeight:700 }}>{personal.name}</div>
            <div style={{ fontSize:24, color:"#8b949e", marginTop:4 }}>{personal.headline}</div>
          </div>
          <div style={{ fontSize:28, color:"#58a6ff" }}>johnadrian.dev</div>
        </div>
      </div>
    ),
    ogSize,
  )
}
