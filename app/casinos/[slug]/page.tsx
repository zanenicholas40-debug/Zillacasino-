import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import Link from 'next/link'
import { Star, ShieldCheck, Coins, CheckCircle, ArrowLeft } from 'lucide-react'

const casinoData: Record<string, { name: string; emoji: string; tag: string; coins: string; sc: number; rating: number; desc: string; pros: string[]; cons: string[] }> = {
  'stake-us': { name: 'Stake.us', emoji: '🎰', tag: 'Social Casino', coins: '250,000', sc: 5, rating: 5.0, desc: 'Stake.us is one of the most reputable social casinos in the US, offering a massive selection of games, a thriving community, and generous daily bonuses.', pros: ['250,000 GC + 5 SC welcome bonus', 'Huge game library 500+ titles', '24/7 live chat support', 'Daily free coins', 'Fast redemptions'], cons: ['Not available in all states', 'No sports betting'] },
  'wow-vegas': { name: 'WOW Vegas', emoji: '⭐', tag: 'Best Welcome Offer', coins: '1,000,000', sc: 10, rating: 5.0, desc: 'WOW Vegas delivers the most generous welcome bonus in the sweepstakes space. With 1,000,000 Gold Coins and 10 Sweeps Coins on sign-up, it\'s hard to beat.', pros: ['1,000,000 GC + 10 SC welcome bonus', 'Daily login bonuses', 'Excellent mobile app', 'Wide variety of slots', 'Quick verification'], cons: ['Smaller game library than some competitors', 'Limited table games'] },
  'pulsz': { name: 'Pulsz', emoji: '🎲', tag: 'Best Slots', coins: '400,000', sc: 5, rating: 4.9, desc: 'Pulsz has built a reputation as the best slots-focused sweepstakes casino, with beautiful graphics and hundreds of unique titles.', pros: ['Best slot selection', '400,000 GC + 5 SC bonus', 'Daily free coins', 'Great mobile experience', 'Regular tournaments'], cons: ['Limited table games', 'Redemption can be slow'] },
  'chumba-casino': { name: 'Chumba Casino', emoji: '🏆', tag: 'Most Popular', coins: '2,000,000', sc: 10, rating: 4.8, desc: 'Chumba Casino is the pioneer of sweepstakes gaming in the US. With millions of players, it remains the most trusted and popular choice.', pros: ['2,000,000 GC + 10 SC bonus', 'Most established platform', 'Huge player base', 'Regular promotions', 'Licensed in many states'], cons: ['Older interface', 'Customer service can be slow'] },
  'crown-coins': { name: 'Crown Coins Casino', emoji: '👑', tag: 'Daily Rewards', coins: '100,000', sc: 2, rating: 4.8, desc: 'Crown Coins Casino rewards loyalty like no other. Daily login bonuses, weekly promotions, and an exclusive VIP program make it a great long-term home.', pros: ['Best daily reward system', 'Loyalty VIP program', 'Regular exclusive promos', 'Good game variety', 'Responsive support'], cons: ['Smaller welcome bonus', 'Fewer games than top competitors'] },
  'mcluck': { name: 'McLuck', emoji: '🍀', tag: 'Daily Promotions', coins: '250,000', sc: 5, rating: 4.7, desc: 'McLuck brings luck to your fingertips with a slick interface and daily promotional deals that keep things fresh every day.', pros: ['Daily promotions', '250,000 GC + 5 SC bonus', 'Clean modern interface', 'Good mobile app', 'Quick sign-up'], cons: ['Newer platform, less established', 'Limited payment methods'] },
}

export default async function CasinoDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  const casino = casinoData[slug] ?? { name: slug, emoji: '🎰', tag: 'Casino', coins: '250,000', sc: 5, rating: 4.5, desc: 'A great sweepstakes casino.', pros: ['Free to play', 'Legal & compliant'], cons: ['Limited info'] }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session?.user?.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={!!session?.user} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-3xl mx-auto">
            <Link href="/casinos" className="flex items-center gap-1 text-muted-foreground hover:text-primary text-xs mb-4 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to All Casinos
            </Link>
            <div className="bg-card border border-border rounded-2xl p-6 mb-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-4xl shrink-0">{casino.emoji}</div>
                <div className="flex-1">
                  <h1 className="font-black text-2xl text-foreground mb-0.5">{casino.name}</h1>
                  <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-bold rounded">{casino.tag}</span>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(casino.rating) ? 'text-accent fill-accent' : 'text-muted'}`} />)}
                    <span className="text-muted-foreground text-sm ml-1">{casino.rating} / 5.0</span>
                  </div>
                </div>
                <div className="text-center shrink-0 bg-secondary rounded-xl p-3 border border-border">
                  <div className="flex items-center gap-1 mb-1">
                    <Coins className="w-4 h-4 text-accent" />
                    <span className="text-accent font-black text-lg">{casino.coins}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground mb-0.5">GOLD COINS</div>
                  <div className="text-primary font-black">+ {casino.sc} SC</div>
                  <a href="#" className="mt-2 block px-4 py-2 bg-primary text-primary-foreground font-black text-xs rounded-lg hover:bg-primary/90 glow-green">
                    PLAY NOW
                  </a>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{casino.desc}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-xl p-4">
                <h2 className="font-black text-foreground mb-3 flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Pros</h2>
                <ul className="space-y-1.5">
                  {casino.pros.map((p) => <li key={p} className="flex items-start gap-1.5 text-sm text-muted-foreground"><span className="text-primary mt-0.5">✓</span>{p}</li>)}
                </ul>
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <h2 className="font-black text-foreground mb-3 flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-destructive" /> Cons</h2>
                <ul className="space-y-1.5">
                  {casino.cons.map((c) => <li key={c} className="flex items-start gap-1.5 text-sm text-muted-foreground"><span className="text-destructive mt-0.5">✗</span>{c}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </main>
        <LiveTicker />
        <Footer />
      </div>
    </div>
  )
}
