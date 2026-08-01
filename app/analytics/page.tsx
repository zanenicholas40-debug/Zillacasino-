import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/sidebar'
import TopNav from '@/components/top-nav'
import Footer from '@/components/footer'
import LiveTicker from '@/components/live-ticker'
import { BarChart2, TrendingUp, Users, MousePointerClick } from 'lucide-react'

const stats = [
  { label: 'Total Page Views', value: '1,284,930', change: '+12.4%', icon: BarChart2, up: true },
  { label: 'Unique Visitors', value: '94,182', change: '+8.7%', icon: Users, up: true },
  { label: 'Affiliate Clicks', value: '23,441', change: '+19.2%', icon: MousePointerClick, up: true },
  { label: 'Conversion Rate', value: '3.8%', change: '+0.4%', icon: TrendingUp, up: true },
]

export default async function AnalyticsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userName={session.user.name} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav isLoggedIn={true} />
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <h1 className="text-2xl font-black text-foreground mb-6">Real-Time Analytics</h1>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                  <s.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="text-2xl font-black text-foreground">{s.value}</div>
                <div className={`text-xs font-bold mt-1 ${s.up ? 'text-primary' : 'text-destructive'}`}>{s.change} this month</div>
              </div>
            ))}
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-black text-foreground mb-4">Traffic Overview</h2>
            <div className="flex items-end gap-1 h-32">
              {[40,55,70,45,80,90,75,85,95,70,88,100].map((h, i) => (
                <div key={i} className="flex-1 bg-primary/20 rounded-sm hover:bg-primary/40 transition-colors" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
              {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => <span key={m}>{m}</span>)}
            </div>
          </div>
        </main>
        <LiveTicker />
        <Footer />
      </div>
    </div>
  )
}
