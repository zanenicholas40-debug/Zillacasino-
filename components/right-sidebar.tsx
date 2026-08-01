'use client'

import Link from 'next/link'
import { CheckCircle, ShieldCheck, Coins, BookOpen, FileText, BarChart2 } from 'lucide-react'
import { useState } from 'react'

const trustBadges = [
  'Licensed & Compliant',
  'Sweeps Coin Support',
  'Secure & Encrypted',
  'Fast Payouts',
  '24/7 Support',
  '21+ Only',
]

const quickTools = [
  { icon: ShieldCheck, label: 'State Checker', href: '/tools/state-checker' },
  { icon: BarChart2, label: 'Compare Casinos', href: '/casinos/compare' },
  { icon: Coins, label: 'Bonus Calendar', href: '/bonuses/calendar' },
  { icon: FileText, label: 'Blog Engine', href: '/blog' },
]

const newsItems = [
  {
    casino: 'Stake.us',
    emoji: '🎰',
    headline: 'New Welcome Bonus at Stake.us',
    detail: 'Get 250,000 Gold Coins + 5 SC!',
    time: '2 hours ago',
  },
  {
    casino: 'WOW Vegas',
    emoji: '⭐',
    headline: 'WOW Vegas Weekend Promo',
    detail: '1,000,000 GC + 10 SC this weekend only!',
    time: '5 hours ago',
  },
  {
    casino: 'Pulsz',
    emoji: '🎲',
    headline: 'Pulsz Daily Free Coins',
    detail: 'Claim 400,000 Gold Coins daily.',
    time: '1 day ago',
  },
]

interface RightSidebarProps {
  isLoggedIn: boolean
}

export default function RightSidebar({ isLoggedIn }: RightSidebarProps) {
  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([
    { from: 'bot', text: "Hey! I'm Zilla Bot, your AI casino assistant. Ask me anything about sweepstakes casinos!" },
  ])

  function sendMessage() {
    if (!message.trim()) return
    const userMsg = message.trim()
    setMessage('')
    setMessages(prev => [...prev, { from: 'user', text: userMsg }])
    setTimeout(() => {
      setMessages(prev => [...prev, {
        from: 'bot',
        text: `Great question about "${userMsg}"! Our top recommendation is WOW Vegas with 1,000,000 GC + 10 SC welcome bonus. 100% legal & compliant!`,
      }])
    }, 800)
  }

  return (
    <aside className="w-52 shrink-0 flex flex-col gap-3 py-3 pr-3 overflow-y-auto">
      {/* Established by */}
      <div className="bg-card border border-border rounded-xl p-3">
        <div className="text-[9px] text-muted-foreground uppercase tracking-widest mb-1">Established by CEO / Owner</div>
        <div className="text-accent font-black text-sm italic leading-tight">Nicholas Zane Jr.</div>
        <div className="flex items-center gap-1 mt-1.5">
          <ShieldCheck className="w-3 h-3 text-primary" />
          <span className="text-[10px] text-foreground font-bold">FAMILY OVER EVERYTHING</span>
        </div>
      </div>

      {/* Trust badges */}
      <div className="bg-card border border-border rounded-xl p-3">
        <div className="space-y-1">
          {trustBadges.map((b) => (
            <div key={b} className="flex items-center gap-1.5">
              <CheckCircle className="w-3 h-3 text-primary shrink-0" />
              <span className="text-[10px] text-muted-foreground">{b}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 pt-2 border-t border-border flex items-center gap-1">
          <span className="text-[9px] text-muted-foreground">BASED IN ARIZONA 🇺🇸</span>
        </div>
      </div>

      {/* Zilla Bot chat */}
      <div className="bg-card border border-border rounded-xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-sm">🦍</div>
          <div>
            <div className="text-[10px] font-black text-foreground leading-none">ZILLA BOT</div>
            <div className="text-[9px] text-muted-foreground">AI CEO ASSISTANT</div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot" />
              <span className="text-primary text-[9px]">Running 24/7</span>
            </div>
          </div>
        </div>

        {chatOpen && (
          <div className="mb-2">
            <div className="bg-secondary rounded-lg p-2 max-h-28 overflow-y-auto space-y-1.5 mb-1.5">
              {messages.map((m, i) => (
                <div key={i} className={`text-[10px] rounded p-1.5 ${m.from === 'bot' ? 'bg-muted text-foreground' : 'bg-primary/20 text-primary text-right'}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex gap-1">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) sendMessage() }}
                placeholder="Ask Zilla Bot..."
                className="flex-1 min-w-0 px-2 py-1 text-[10px] bg-secondary border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
              />
              <button
                onClick={sendMessage}
                className="px-2 py-1 bg-primary text-primary-foreground text-[10px] font-bold rounded hover:bg-primary/90"
              >
                →
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-full py-1.5 bg-secondary border border-border text-foreground font-black text-[10px] rounded-lg hover:bg-muted transition-colors"
        >
          {chatOpen ? '✕ CLOSE CHAT' : '💬 CHAT NOW'}
        </button>
      </div>

      {/* Quick tools */}
      <div className="bg-card border border-border rounded-xl p-3">
        <div className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2">Quick Tools</div>
        <div className="grid grid-cols-2 gap-1.5">
          {quickTools.map((t) => (
            <Link
              key={t.label}
              href={t.href}
              className="flex flex-col items-center gap-1 p-2 bg-secondary rounded-lg hover:bg-muted transition-colors"
            >
              <t.icon className="w-4 h-4 text-primary" />
              <span className="text-[9px] text-muted-foreground text-center leading-tight">{t.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Top Bonus Today */}
      <div className="bg-card border border-border rounded-xl p-3">
        <div className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-2">Top Bonus Today</div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">⭐</span>
          <div>
            <div className="font-black text-foreground text-[10px] leading-none">WOW VEGAS</div>
            <div className="text-accent font-bold text-[10px] mt-0.5">1,000,000 GC + 10 SC</div>
          </div>
        </div>
        <Link
          href="/casinos/wow-vegas"
          className="block w-full text-center py-1.5 bg-primary text-primary-foreground font-black text-[10px] rounded-lg hover:bg-primary/90 glow-green"
        >
          &gt; CLAIM BONUS &gt;
        </Link>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[9px] text-muted-foreground">Ends in:</span>
          <CountdownTimer />
        </div>
      </div>

      {/* News & Updates */}
      <div className="bg-card border border-border rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">News & Updates</div>
          <Link href="/blog" className="text-[9px] text-primary hover:underline">View All</Link>
        </div>
        <div className="space-y-2">
          {newsItems.map((n) => (
            <div key={n.headline} className="flex gap-2 pb-2 border-b border-border last:border-0 last:pb-0">
              <span className="text-xl mt-0.5">{n.emoji}</span>
              <div className="min-w-0">
                <div className="text-[10px] font-bold text-foreground leading-tight truncate">{n.headline}</div>
                <div className="text-[9px] text-primary leading-tight">{n.detail}</div>
                <div className="text-[9px] text-muted-foreground">{n.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}

function CountdownTimer() {
  const [time] = useState({ h: 6, m: 24, s: 18 })
  return (
    <span className="text-primary font-mono font-bold text-[10px]">
      {String(time.h).padStart(2, '0')} : {String(time.m).padStart(2, '0')} : {String(time.s).padStart(2, '0')}
    </span>
  )
}
