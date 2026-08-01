import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import Link from 'next/link'
import { Gift, Clock } from 'lucide-react'

const bonuses = [
  { casino: 'WOW Vegas', emoji: '⭐', type: 'Welcome Bonus', offer: '1,000,000 GC + 10 SC', expires: '24 hours', hot: true, slug: 'wow-vegas' },
  { casino: 'Chumba Casino', emoji: '🏆', type: 'Welcome Bonus', offer: '2,000,000 GC + 10 SC', expires: '48 hours', hot: true, slug: 'chumba-casino' },
  { casino: 'Stake.us', emoji: '🎰', type: 'Daily Login', offer: '250,000 GC + 5 SC', expires: 'Daily', hot: false, slug: 'stake-us' },
  { casino: 'Pulsz', emoji: '🎲', type: 'Slot Tournament', offer: '400,000 GC + 5 SC', expires: '72 hours', hot: false, slug: 'pulsz' },
  { casino: 'Crown Coins', emoji: '👑', type: 'Loyalty Reward', offer: '100,000 GC + 2 SC', expires: 'Weekly', hot: false, slug: 'crown-coins' },
  { casino: 'McLuck', emoji: '🍀', type: 'Daily Promo', offer: '250,000 GC + 5 SC', expires: 'Daily', hot: false, slug: 'mcluck' },
  { casino: 'High 5', emoji: '🎯', type: 'Weekend Special', offer: '500,000 GC + 5 SC', expires: '2 days', hot: true, slug: 'high5casino' },
  { casino: 'LuckyLand', emoji: '🌟', type: 'Free Spin Bonus', offer: '300,000 GC + 3 SC', expires: '36 hours', hot: false, slug: 'luckyland' },
]

export default async function BonusesPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session?.user?.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={!!session?.user} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <Gift className="w-5 h-5 text-primary" />
              <h1 className="text-2xl font-black text-foreground">Latest Bonus Offers</h1>
            </div>
            <div className="grid gap-3">
              {bonuses.map((b) => (
                <div key={b.casino + b.type} className={`bg-card border rounded-xl p-4 flex items-center gap-4 hover:border-primary/50 transition-colors ${b.hot ? 'border-primary/40' : 'border-border'}`}>
                  {b.hot && <span className="absolute ml-[-8px] mt-[-24px] px-2 py-0.5 bg-primary text-primary-foreground text-[9px] font-black rounded">HOT</span>}
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-xl shrink-0">{b.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-foreground text-sm">{b.casino}</div>
                    <div className="text-xs text-muted-foreground">{b.type}</div>
                  </div>
                  <div className="text-center shrink-0">
                    <div className="text-accent font-black text-sm">{b.offer}</div>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground text-xs shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{b.expires}</span>
                  </div>
                  <Link href={`/casinos/${b.slug}`} className="px-4 py-1.5 bg-primary text-primary-foreground font-black text-xs rounded-lg hover:bg-primary/90 glow-green shrink-0">
                    CLAIM
                  </Link>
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
