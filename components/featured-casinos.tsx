'use client'

import Link from 'next/link'
import { Star } from 'lucide-react'

const casinos = [
  {
    slug: 'stake-us',
    name: 'Stake.us',
    tag: 'SOCIAL CASINO',
    emoji: '🎰',
    coins: '250,000',
    sc: 5,
    rating: 5.0,
    highlight: false,
  },
  {
    slug: 'wow-vegas',
    name: 'WOW VEGAS',
    tag: 'BEST WELCOME OFFER',
    emoji: '⭐',
    coins: '1,000,000',
    sc: 10,
    rating: 5.0,
    highlight: true,
  },
  {
    slug: 'pulsz',
    name: 'PULSZ',
    tag: 'BEST SLOTS',
    emoji: '🎲',
    coins: '400,000',
    sc: 5,
    rating: 4.9,
    highlight: false,
  },
  {
    slug: 'chumba-casino',
    name: 'CHUMBA CASINO',
    tag: 'MOST POPULAR',
    emoji: '🏆',
    coins: '2,000,000',
    sc: 10,
    rating: 4.8,
    highlight: false,
  },
  {
    slug: 'crown-coins',
    name: 'CROWN COINS CASINO',
    tag: 'DAILY REWARDS',
    emoji: '👑',
    coins: '100,000',
    sc: 2,
    rating: 4.8,
    highlight: false,
  },
  {
    slug: 'mcluck',
    name: 'MCLUCK',
    tag: 'DAILY PROMOTIONS',
    emoji: '🍀',
    coins: '250,000',
    sc: 5,
    rating: 4.7,
    highlight: false,
  },
]

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${i < full ? 'text-accent fill-accent' : i === full && half ? 'text-accent' : 'text-muted'}`}
        />
      ))}
      <span className="text-muted-foreground text-[10px] ml-1">{rating.toFixed(1)}</span>
    </div>
  )
}

export default function FeaturedCasinos() {
  return (
    <div className="py-3 px-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-black text-foreground uppercase tracking-widest border-b border-primary pb-1 inline-block">
          Featured Sweepstakes Casinos
        </h2>
        <Link href="/casinos" className="text-[10px] text-primary hover:underline font-semibold">
          VIEW ALL CASINOS &gt;
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
        {casinos.map((casino) => (
          <div
            key={casino.slug}
            className={`relative rounded-xl border p-3 flex flex-col gap-2 transition-all hover:border-primary/50 ${
              casino.highlight
                ? 'border-primary bg-secondary glow-green'
                : 'border-border bg-card hover:bg-secondary'
            }`}
          >
            {/* Header */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-lg shrink-0">
                {casino.emoji}
              </div>
              <div className="min-w-0">
                <div className="font-black text-foreground text-xs truncate leading-none">{casino.name}</div>
                <div className="text-[9px] text-primary font-semibold leading-none mt-0.5">{casino.tag}</div>
              </div>
            </div>

            {/* Coins */}
            <div className="flex items-center gap-1.5">
              <div className="text-center">
                <div className="text-accent font-black text-sm leading-none">{casino.coins}</div>
                <div className="text-[9px] text-muted-foreground leading-none">GOLD COINS</div>
              </div>
              <span className="text-muted-foreground text-xs">+</span>
              <div className="text-center">
                <div className="text-primary font-black text-sm leading-none">{casino.sc}</div>
                <div className="text-[9px] text-muted-foreground leading-none">SC</div>
              </div>
            </div>

            {/* Rating */}
            <StarRating rating={casino.rating} />

            {/* CTA */}
            <Link
              href={`/casinos/${casino.slug}`}
              className="w-full text-center py-1.5 bg-primary text-primary-foreground font-black text-[10px] rounded-lg hover:bg-primary/90 transition-colors glow-green"
            >
              PLAY NOW
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
