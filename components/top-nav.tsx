'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, ChevronDown } from 'lucide-react'
import { signOut, useSession } from '@/lib/auth-client'
import { cn } from '@/lib/utils'
import { useState } from 'react'

const navLinks = [
  { label: 'HOME', href: '/' },
  {
    label: 'SWEEPSTAKES CASINOS', href: '/casinos',
    children: [
      { label: 'All Casinos', href: '/casinos' },
      { label: 'Top Rated', href: '/casinos/top-rated' },
      { label: 'New Casinos', href: '/casinos/new' },
      { label: 'No Deposit', href: '/casinos/no-deposit' },
    ]
  },
  { label: 'BONUS OFFERS', href: '/bonuses' },
  { label: 'REVIEWS', href: '/reviews' },
  { label: 'PROMOTIONS', href: '/promotions' },
  {
    label: 'GUIDES', href: '/guides',
    children: [
      { label: 'How to Play', href: '/guides/how-to-play' },
      { label: 'Sweepstakes Laws', href: '/guides/laws' },
      { label: 'Strategy Tips', href: '/guides/strategy' },
    ]
  },
  { label: 'ZILLA ACADEMY', href: '/academy', badge: 'NEW' },
  {
    label: 'MORE', href: '#',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ]
  },
]

interface TopNavProps {
  isLoggedIn: boolean
}

export default function TopNav({ isLoggedIn }: TopNavProps) {
  const router = useRouter()
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  async function handleSignOut() {
    await signOut()
    router.push('/sign-in')
    router.refresh()
  }

  return (
    <header className="h-12 bg-card border-b border-border flex items-center px-4 gap-4 sticky top-0 z-50">
      {/* Nav links */}
      <nav className="flex items-center gap-1 flex-1">
        {navLinks.map((link) => (
          <div
            key={link.label}
            className="relative"
            onMouseEnter={() => link.children && setOpenDropdown(link.label)}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href={link.href}
              className={cn(
                'flex items-center gap-0.5 px-2 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap',
                link.href === '/'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {link.label}
              {link.badge && (
                <span className="ml-1 px-1 py-0.5 text-[8px] font-black bg-primary text-primary-foreground rounded">
                  {link.badge}
                </span>
              )}
              {link.children && <ChevronDown className="w-3 h-3 ml-0.5" />}
            </Link>

            {link.children && openDropdown === link.label && (
              <div className="absolute top-full left-0 mt-1 w-44 bg-card border border-border rounded-lg shadow-xl z-50 py-1">
                {link.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block px-3 py-2 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Right actions */}
      <div className="flex items-center gap-2 shrink-0">
        {searchOpen ? (
          <input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onBlur={() => { setSearchOpen(false); setSearchQuery('') }}
            onKeyDown={(e) => e.key === 'Escape' && setSearchOpen(false)}
            placeholder="Search casinos, bonuses..."
            className="w-48 px-3 py-1 text-xs bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
          />
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        {isLoggedIn ? (
          <button
            onClick={handleSignOut}
            className="px-3 py-1.5 text-xs font-bold rounded-lg border border-border text-foreground hover:bg-secondary transition-colors"
          >
            SIGN OUT
          </button>
        ) : (
          <>
            <Link
              href="/sign-up"
              className="px-3 py-1.5 text-xs font-black rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors glow-green"
            >
              SIGN UP
            </Link>
            <Link
              href="/sign-in"
              className="px-3 py-1.5 text-xs font-bold rounded-lg border border-border text-foreground hover:bg-secondary transition-colors"
            >
              LOGIN
            </Link>
          </>
        )}
      </div>
    </header>
  )
}
