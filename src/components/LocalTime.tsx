"use client"
import { useSyncExternalStore } from "react"

// Shows my current time in the Philippines so recruiters in other time zones can plan a call.
// Work hours match personal.callNote: Mon–Fri, 8am–5pm (UTC+8).

const ZONE = "Asia/Manila"

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000)
  return () => clearInterval(id)
}

// Minute precision, so the snapshot only changes once a minute.
const getSnapshot = () => Math.floor(Date.now() / 60_000)
const getServerSnapshot = () => null

export function describeManilaTime(date: Date): { time: string; atWork: boolean } {
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: ZONE }).format(date)
  const parts = new Intl.DateTimeFormat("en-US", { weekday: "short", hour: "numeric", hourCycle: "h23", timeZone: ZONE }).formatToParts(date)
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? ""
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0")
  const atWork = !["Sat", "Sun"].includes(weekday) && hour >= 8 && hour < 17
  return { time, atWork }
}

export default function LocalTime() {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  // Fixed height on the server render so the line does not shift the layout when the time appears.
  if (minute === null) return <p aria-hidden="true" style={{ minHeight:"1.36rem", margin:"4px 0 0" }} />
  const { time, atWork } = describeManilaTime(new Date(minute * 60_000))
  return (
    <p style={{ fontSize:"0.85rem", lineHeight:1.6, color:"var(--muted)", margin:"4px 0 0" }}>
      It&apos;s <span style={{ color:"var(--text)", fontWeight:500 }}>{time}</span> in the Philippines
      {atWork ? " · at work now, calls are easiest after 5pm." : " · outside work hours, a good time for a call."}
    </p>
  )
}
