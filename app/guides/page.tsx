import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import Link from 'next/link'
import { BookOpen } from 'lucide-react'

const guides = [
  { title: 'How to Play Sweepstakes Casinos', href: '/guides/how-to-play', emoji: '🎮', desc: 'A complete beginner\'s guide to sweepstakes casinos — what they are, how they work, and how to win.' },
  { title: 'Understanding Sweepstakes Laws', href: '/guides/laws', emoji: '⚖️', desc: 'Which states allow sweepstakes casinos and what the legal requirements are.' },
  { title: 'Casino Strategy Tips', href: '/guides/strategy', emoji: '🧠', desc: 'Proven tips and strategies to maximize your chances and extend your play time.' },
  { title: 'Gold Coins vs Sweeps Coins', href: '/guides/coins', emoji: '🪙', desc: 'Understanding the two currencies and how to convert Sweeps Coins to real prizes.' },
  { title: 'How to Redeem Your Winnings', href: '/guides/redeem', emoji: '💰', desc: 'Step-by-step guide to converting your Sweeps Coins into cash prizes or gift cards.' },
  { title: 'Responsible Gaming Guide', href: '/guides/responsible-gaming', emoji: '🛡️', desc: 'How to play safely, set limits, and recognize problem gambling signs.' },
]

export default async function GuidesPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session?.user?.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={!!session?.user} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-primary" />
              <h1 className="text-2xl font-black text-foreground">Guides & Resources</h1>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {guides.map((g) => (
                <Link key={g.title} href={g.href} className="bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-all hover:bg-secondary group">
                  <span className="text-3xl mb-3 block">{g.emoji}</span>
                  <h2 className="font-black text-foreground text-sm mb-1 group-hover:text-primary transition-colors">{g.title}</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">{g.desc}</p>
                  <span className="text-primary text-xs font-bold mt-3 block">Read Guide →</span>
                </Link>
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
