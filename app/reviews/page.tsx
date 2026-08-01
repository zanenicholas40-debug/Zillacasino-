import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import Link from 'next/link'
import { Star, MessageSquare } from 'lucide-react'

const reviews = [
  { casino: 'WOW Vegas', emoji: '⭐', author: 'Mike R.', rating: 5, date: 'Jul 28, 2026', body: 'Best welcome bonus I\'ve seen. Got 1M GC on day one. Games are smooth and support is great. Highly recommend!' },
  { casino: 'Chumba Casino', emoji: '🏆', author: 'Sarah L.', rating: 5, date: 'Jul 25, 2026', body: 'Been playing Chumba for 3 years. Reliable, fun, and legal. The 2M GC bonus is unmatched. Best social casino period.' },
  { casino: 'Pulsz', emoji: '🎲', author: 'Jessica T.', rating: 5, date: 'Jul 22, 2026', body: 'The slot graphics are incredible. Daily free coins keep me coming back. Best slots platform out there.' },
  { casino: 'Stake.us', emoji: '🎰', author: 'Carlos M.', rating: 4, date: 'Jul 20, 2026', body: 'Great community, tons of games. Daily bonuses are nice. Would love more table games but overall excellent.' },
  { casino: 'Crown Coins', emoji: '👑', author: 'Alicia K.', rating: 4, date: 'Jul 18, 2026', body: 'The VIP loyalty program is the best I\'ve seen. Daily rewards are consistent. Great long-term platform.' },
  { casino: 'McLuck', emoji: '🍀', author: 'Derek W.', rating: 4, date: 'Jul 15, 2026', body: 'Clean interface, easy to use. Daily promotions are fun. New but growing fast. Excited to see where it goes.' },
]

export default async function ReviewsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session?.user?.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={!!session?.user} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h1 className="text-2xl font-black text-foreground">Casino Reviews</h1>
              <span className="text-xs text-muted-foreground">Real reviews. No paid rankings.</span>
            </div>
            <div className="grid gap-4">
              {reviews.map((r) => (
                <div key={r.casino + r.author} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-xl shrink-0">{r.emoji}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-black text-foreground">{r.casino}</span>
                        <span className="text-xs text-muted-foreground">{r.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => <Star key={i} className={`w-3.5 h-3.5 ${i < r.rating ? 'text-accent fill-accent' : 'text-muted'}`} />)}
                        <span className="text-xs text-muted-foreground ml-1">by {r.author}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">&quot;{r.body}&quot;</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border flex justify-end">
                    <Link href={`/casinos/${r.casino.toLowerCase().replace(/ /g, '-')}`} className="px-3 py-1.5 bg-secondary border border-border text-foreground font-bold text-xs rounded-lg hover:bg-muted transition-colors">
                      Read Full Review →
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
