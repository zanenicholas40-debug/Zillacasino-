import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import { GraduationCap, BookOpen, Play, CheckCircle } from 'lucide-react'

const courses = [
  { title: 'Sweepstakes 101', desc: 'Everything you need to know to get started with sweepstakes casinos.', lessons: 5, free: true, emoji: '📚' },
  { title: 'Bonus Maximizer', desc: 'How to claim and maximize every bonus offer available.', lessons: 7, free: true, emoji: '🎁' },
  { title: 'Slot Strategy Guide', desc: 'Proven strategies to get the most out of sweepstakes slots.', lessons: 6, free: false, emoji: '🎰' },
  { title: 'Legal Guide: US Laws', desc: 'Understanding sweepstakes laws in every US state.', lessons: 4, free: true, emoji: '⚖️' },
  { title: 'Responsible Gaming', desc: 'How to play smart and stay in control.', lessons: 3, free: true, emoji: '🧠' },
  { title: 'Advanced Redemption', desc: 'How to redeem your Sweeps Coins for real prizes.', lessons: 5, free: false, emoji: '💰' },
]

export default async function AcademyPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session?.user?.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={!!session?.user} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="bg-card border border-border rounded-2xl p-6 mb-6 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-foreground mb-0.5">Zilla Academy</h1>
                <p className="text-muted-foreground text-sm">Learn. Earn. Win. Master sweepstakes casinos from the experts.</p>
                <div className="flex gap-4 mt-2">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><BookOpen className="w-3.5 h-3.5 text-primary" /> {courses.length} Courses</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><CheckCircle className="w-3.5 h-3.5 text-primary" /> 100% Free to Start</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><Play className="w-3.5 h-3.5 text-primary" /> Self-paced</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {courses.map((c) => (
                <div key={c.title} className="bg-card border border-border rounded-xl p-4 hover:border-primary/40 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <span className="text-3xl">{c.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-foreground text-sm">{c.title}</span>
                        {c.free ? (
                          <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[9px] font-bold rounded">FREE</span>
                        ) : (
                          <span className="px-1.5 py-0.5 bg-accent/20 text-accent text-[9px] font-bold rounded">PRO</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{c.lessons} lessons</span>
                    <button className="px-3 py-1.5 bg-primary text-primary-foreground font-black text-xs rounded-lg hover:bg-primary/90 glow-green">
                      START COURSE →
                    </button>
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
