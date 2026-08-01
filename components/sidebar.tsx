'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, BarChart2, Users, DollarSign, Percent,
  MousePointerClick, FileText, Share2, TrendingUp, ShieldCheck,
  Bot, UserCog, GraduationCap, Settings, ScrollText, Coins
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard Overview', icon: LayoutDashboard, href: '/' },
  { label: 'Real-Time Analytics', icon: BarChart2, href: '/analytics' },
  { label: 'Affiliate Partners', icon: Users, href: '/affiliates' },
  { label: 'Revenue Tracking', icon: DollarSign, href: '/revenue' },
  { label: 'Commissions', icon: Percent, href: '/commissions' },
  { label: 'Traffic & Clicks', icon: MousePointerClick, href: '/traffic' },
  { label: 'Content Engine', icon: FileText, href: '/content' },
  { label: 'Social Automation', icon: Share2, href: '/social' },
  { label: 'SEO Rankings', icon: TrendingUp, href: '/seo' },
  { label: 'Compliance Center', icon: ShieldCheck, href: '/compliance' },
  { label: 'AI Security (Nico)', icon: Bot, href: '/security' },
  { label: 'Team Management', icon: UserCog, href: '/team' },
  { label: 'Zilla Academy', icon: GraduationCap, href: '/academy' },
  { label: 'System Settings', icon: Settings, href: '/settings' },
  { label: 'ZillaBot Logs', icon: ScrollText, href: '/bot-logs' },
]

interface SidebarProps {
  userName?: string
  coins?: number
}

export default function Sidebar({ userName, coins = 10000 }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="flex flex-col w-56 min-h-screen bg-card border-r border-border shrink-0">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center font-black text-primary-foreground text-lg leading-none">Z</div>
          <div>
            <div className="font-black text-primary text-sm leading-none">ZILLA</div>
            <div className="text-foreground text-xs font-bold leading-none">CASINO HUB</div>
            <div className="text-muted-foreground text-[9px] leading-none mt-0.5">PLAY SMART. WIN BIG.</div>
          </div>
        </Link>
      </div>

      {/* Zilla Bot card */}
      <div className="mx-3 my-3 rounded-lg bg-secondary border border-border p-2.5">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-lg shrink-0">🦍</div>
          <div className="min-w-0">
            <div className="font-bold text-foreground text-xs truncate">ZILLA BOT</div>
            <div className="text-muted-foreground text-[10px]">AI CEO ASSISTANT</div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot inline-block" />
              <span className="text-primary text-[10px]">Running 24/7</span>
            </div>
          </div>
        </div>
        {userName && (
          <div className="mt-2 pt-2 border-t border-border flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5 text-accent shrink-0" />
            <span className="text-accent text-xs font-bold">{coins.toLocaleString()} coins</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 pb-2">
        {navItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium mb-0.5 transition-all',
                active
                  ? 'bg-primary text-primary-foreground glow-green'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              )}
            >
              <item.icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer badge */}
      <div className="px-3 py-3 border-t border-border text-center">
        <div className="text-muted-foreground text-[9px] uppercase tracking-widest mb-1">Family Over Everything</div>
        <div className="text-primary font-black text-sm leading-none">ZILLA</div>
        <div className="text-foreground text-[10px] font-bold">CASINO HUB</div>
        <div className="text-muted-foreground text-[9px] mt-1">WE BUILD. WE WIN. WE LEGACY.</div>
      </div>
    </aside>
  )
}
