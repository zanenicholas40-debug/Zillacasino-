import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import Link from 'next/link'
import { Zap } from 'lucide-react'

const promos = [
  { title: 'WOW Vegas Mega Weekend', casino: 'WOW Vegas', desc: 'Get double GC all weekend long. Plus an extra 5 SC on any purchase.', ends: 'Aug 3, 2026', emoji: '⭐' },
  { title: 'Chumba Summer Slam', casino: 'Chumba Casino', desc: '2x multiplier on all slot wins this week only.', ends: 'Aug 5, 2026', emoji: '🏆' },
  { title: 'Pulsz Slot Mania', casino: 'Pulsz', desc: 'New slot released every day this week with 3x launch bonuses.', ends: 'Aug 4, 2026', emoji: '🎲' },
  { title: 'Stake.us Referral Blast', casino: 'Stake.us', desc: 'Refer a friend and both get 50,000 GC bonus.', ends: 'Ongoing', emoji: '🎰' },
  { title: 'McLuck Daily Spin', casino: 'McLuck', desc: 'Spin the bonus wheel daily for up to 500,000 GC.', ends: 'Daily', emoji: '🍀' },
  { title: 'Crown VIP Weekend', casino: 'Crown Coins', desc: 'VIP members get 3x loyalty points all weekend.', ends: 'Aug 3, 2026', emoji: '👑' },
]

export default async function PromotionsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session?.user?.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={!!session?.user} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-primary" />
              <h1 className="text-2xl font-black text-foreground">Active Promotions</h1>
            </div>
            <div className="grid gap-4">
              {promos.map((p) => (
                <div key={p.title} className="bg-card border border-border rounded-xl p-4 flex items-start gap-4 hover:border-primary/40 transition-colors">
                  <span className="text-3xl mt-1">{p.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-black text-foreground">{p.title}</span>
                      <span className="px-1.5 py-0.5 bg-secondary text-muted-foreground text-[9px] rounded">{p.casino}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{p.desc}</p>
                    <span className="text-xs text-accent">Ends: {p.ends}</span>
                  </div>
                  <Link href="/casinos" className="px-4 py-1.5 bg-primary text-primary-foreground font-black text-xs rounded-lg hover:bg-primary/90 glow-green shrink-0 self-start mt-1">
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
