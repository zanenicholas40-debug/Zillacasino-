import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import HeroSection from '@/components/hero-section'
import StatsBar from '@/components/stats-bar'
import FeaturedCasinos from '@/components/featured-casinos'
import RightSidebar from '@/components/right-sidebar'
import LiveTicker from '@/components/live-ticker'
import Footer from '@/components/footer'
import { getOrCreateProfile } from '@/app/actions/profile'

export default async function HomePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const isLoggedIn = !!session?.user

  let coins = 10000
  if (isLoggedIn) {
    try {
      const profile = await getOrCreateProfile()
      coins = profile?.coins ?? 10000
    } catch {
      // profile not yet created
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Left Sidebar */}
      <Sidebar userName={session?.user?.name} coins={coins} />

      {/* Main content area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top Nav */}
        <TopNav isLoggedIn={isLoggedIn} />

        {/* Scrollable content */}
        <div className="flex flex-1 overflow-hidden">
          <main className="flex-1 overflow-y-auto">
            <HeroSection />
            <StatsBar />

            {/* Featured casinos + right sidebar */}
            <div className="flex gap-0">
              <div className="flex-1 min-w-0">
                <FeaturedCasinos />

                {/* Bottom trust row */}
                <div className="grid grid-cols-5 gap-px bg-border mx-4 mb-3 rounded-xl overflow-hidden border border-border">
                  {[
                    { icon: '⭐', title: 'REAL REVIEWS', sub: 'No Paid Rankings' },
                    { icon: '🎁', title: 'EXCLUSIVE BONUSES', sub: 'Best Offers Daily' },
                    { icon: '🔓', title: 'NO PURCHASE NECESSARY', sub: 'Play for Free, Win Real' },
                    { icon: '🔒', title: 'SECURE & SAFE', sub: 'Your Security is Our Priority' },
                    { icon: '🎧', title: '24/7 SUPPORT', sub: "We're Here Anytime" },
                  ].map((item) => (
                    <div key={item.title} className="bg-card flex flex-col items-center text-center p-2.5 gap-1">
                      <span className="text-xl">{item.icon}</span>
                      <div className="text-[9px] font-black text-foreground leading-tight">{item.title}</div>
                      <div className="text-[9px] text-muted-foreground leading-tight">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              <RightSidebar isLoggedIn={isLoggedIn} />
            </div>
          </main>
        </div>

        {/* Live ticker - pinned at bottom */}
        <LiveTicker />
        <Footer />
      </div>
    </div>
  )
}
