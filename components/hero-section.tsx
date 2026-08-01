'use client'

import Link from 'next/link'
import { ShieldCheck, Gift, Star, Coins } from 'lucide-react'

const badges = [
  { icon: ShieldCheck, title: '100% LEGAL', sub: 'Sweepstakes Compliant' },
  { icon: Gift, title: 'EXCLUSIVE', sub: 'Bonuses & Promos' },
  { icon: Star, title: 'TRUSTED', sub: 'Reviews & Ratings' },
  { icon: Coins, title: 'DAILY FREE', sub: 'Coins & Rewards' },
]

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary min-h-[340px] flex flex-col justify-end">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10" />
      {/* City skyline placeholder */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #0d1a0d 0%, #1a2e0a 40%, #0a1a0a 100%)',
        }}
      />
      {/* Decorative gorilla silhouette area */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 z-5 flex items-center justify-center opacity-20">
        <div className="text-[200px] select-none">🦍</div>
      </div>

      {/* Content */}
      <div className="relative z-20 px-6 pt-8 pb-4">
        {/* Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary border border-border rounded text-xs text-muted-foreground mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot" />
          THE #1 SWEEPSTAKES CASINO HUB
        </div>

        {/* Headline */}
        <h1 className="font-black leading-none mb-1">
          <span className="block text-4xl text-foreground tracking-tight">PLAY SMART.</span>
          <span className="block text-5xl text-primary tracking-tight" style={{ fontStyle: 'italic' }}>WIN BIG.</span>
        </h1>

        {/* Sub */}
        <p className="text-sm text-muted-foreground mt-2 mb-4 max-w-md">
          Your #1 Source for 100% Legal Sweepstakes Casinos.{' '}
          <span className="text-foreground">Real Reviews.</span>{' '}
          <span className="text-primary">Exclusive Bonuses.</span>{' '}
          <span className="text-accent">Massive Rewards.</span>
        </p>

        {/* Feature badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {badges.map((b) => (
            <div key={b.title} className="flex items-center gap-2 px-3 py-2 bg-card/80 border border-border rounded-lg">
              <b.icon className="w-4 h-4 text-primary shrink-0" />
              <div>
                <div className="text-[10px] font-black text-foreground leading-none">{b.title}</div>
                <div className="text-[9px] text-muted-foreground leading-none mt-0.5">{b.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex gap-3">
          <Link
            href="/casinos"
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-black text-xs rounded-lg hover:bg-primary/90 transition-colors glow-green"
          >
            EXPLORE TOP CASINOS →
          </Link>
          <Link
            href="/bonuses"
            className="flex items-center gap-2 px-5 py-2.5 bg-secondary border border-border text-foreground font-black text-xs rounded-lg hover:bg-muted transition-colors"
          >
            ⚡ LATEST BONUSES
          </Link>
        </div>
      </div>
    </section>
  )
}
