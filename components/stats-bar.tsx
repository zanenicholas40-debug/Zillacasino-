'use client'

import { ShieldCheck } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { value: '50+', label: 'TOP CASINOS', sub: 'Reviewed' },
  { value: '$25,000+', label: 'IN BONUSES', sub: 'Available Daily', highlight: true },
  { value: '100%', label: 'LEGAL & COMPLIANT', sub: 'In Arizona' },
]

export default function StatsBar() {
  return (
    <div className="bg-card border-b border-border px-4 py-2.5 flex items-center gap-4 flex-wrap">
      {stats.map((s, i) => (
        <div key={s.label} className="flex items-center gap-4">
          <div className="text-center">
            <div className={`text-xl font-black leading-none ${s.highlight ? 'text-accent' : 'text-primary'}`}>
              {s.value}
            </div>
            <div className="text-[10px] font-bold text-foreground leading-none mt-0.5">{s.label}</div>
            <div className="text-[9px] text-muted-foreground">{s.sub}</div>
          </div>
          {i < stats.length - 1 && <div className="w-px h-8 bg-border" />}
        </div>
      ))}

      <div className="w-px h-8 bg-border" />

      {/* StreetCred */}
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-accent" />
        <div>
          <div className="text-[10px] font-black text-accent leading-none">STREETCRED</div>
          <div className="text-[9px] text-muted-foreground leading-none">TRUSTED. VERIFIED. RESPECTED.</div>
          <div className="text-[9px] text-muted-foreground leading-none">Only the Best Make the List.</div>
        </div>
      </div>

      {/* Zilla Academy CTA */}
      <div className="ml-auto flex items-center gap-3 px-4 py-2 bg-secondary border border-border rounded-lg">
        <div>
          <div className="text-[10px] font-black text-primary leading-none">ZILLA ACADEMY</div>
          <div className="text-[9px] text-muted-foreground">LEARN. EARN. WIN.</div>
        </div>
        <Link
          href="/academy"
          className="px-3 py-1.5 bg-primary text-primary-foreground font-black text-[10px] rounded hover:bg-primary/90 transition-colors whitespace-nowrap"
        >
          START LEARNING &gt;
        </Link>
      </div>
    </div>
  )
}
