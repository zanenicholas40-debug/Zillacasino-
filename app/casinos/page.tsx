import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import Link from 'next/link'
import { Star, ShieldCheck, Coins } from 'lucide-react'

const allCasinos = [
  { slug: 'stake-us', name: 'Stake.us', tag: 'Social Casino', emoji: '🎰', coins: '250,000', sc: 5, rating: 5.0, desc: 'Best social casino with huge daily bonuses and an active community.' },
  { slug: 'wow-vegas', name: 'WOW Vegas', tag: 'Best Welcome Offer', emoji: '⭐', coins: '1,000,000', sc: 10, rating: 5.0, desc: 'The most generous welcome bonus in the sweepstakes space.' },
  { slug: 'pulsz', name: 'Pulsz', tag: 'Best Slots', emoji: '🎲', coins: '400,000', sc: 5, rating: 4.9, desc: 'Incredible slot selection with daily free coin drops.' },
  { slug: 'chumba-casino', name: 'Chumba Casino', tag: 'Most Popular', emoji: '🏆', coins: '2,000,000', sc: 10, rating: 4.8, desc: 'The original sweepstakes casino — still the most popular.' },
  { slug: 'crown-coins', name: 'Crown Coins Casino', tag: 'Daily Rewards', emoji: '👑', coins: '100,000', sc: 2, rating: 4.8, desc: 'Daily rewards and exclusive promotions for loyal players.' },
  { slug: 'mcluck', name: 'McLuck', tag: 'Daily Promotions', emoji: '🍀', coins: '250,000', sc: 5, rating: 4.7, desc: 'Lucky daily promotions and a seamless mobile experience.' },
  { slug: 'high5casino', name: 'High 5 Casino', tag: 'Most Games', emoji: '🎯', coins: '500,000', sc: 5, rating: 4.7, desc: 'The biggest game library of any sweepstakes platform.' },
  { slug: 'luckyland', name: 'LuckyLand Slots', tag: 'Pure Slots', emoji: '🌟', coins: '300,000', sc: 3, rating: 4.6, desc: 'Dedicated slots-only platform with massive jackpots.' },
  { slug: 'global-poker', name: 'Global Poker', tag: 'Best Poker', emoji: '♠️', coins: '100,000', sc: 2, rating: 4.6, desc: 'The #1 sweepstakes poker platform in the US.' },
]

export default async function CasinosPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session?.user?.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={!!session?.user} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <h1 className="text-2xl font-black text-foreground">All Sweepstakes Casinos</h1>
              <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-bold rounded">{allCasinos.length} Listed</span>
            </div>
            <div className="grid gap-4">
              {allCasinos.map((c) => (
                <div key={c.slug} className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 hover:border-primary/50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl shrink-0">{c.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-black text-foreground">{c.name}</span>
                      <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[9px] font-bold rounded uppercase">{c.tag}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{c.desc}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(c.rating) ? 'text-accent fill-accent' : 'text-muted'}`} />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">{c.rating}</span>
                    </div>
                  </div>
                  <div className="text-center shrink-0">
                    <div className="flex items-center gap-1 mb-1">
                      <Coins className="w-3.5 h-3.5 text-accent" />
                      <span className="text-accent font-black text-sm">{c.coins}</span>
                      <span className="text-muted-foreground text-xs">GC</span>
                      <span className="text-muted-foreground text-xs">+</span>
                      <span className="text-primary font-bold text-sm">{c.sc}</span>
                      <span className="text-muted-foreground text-xs">SC</span>
                    </div>
                    <Link href={`/casinos/${c.slug}`} className="block px-4 py-1.5 bg-primary text-primary-foreground font-black text-xs rounded-lg hover:bg-primary/90 glow-green">
                      PLAY NOW
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
        <LiveTicker />
        <Footer />
      </div>
    </div>
  )
}
