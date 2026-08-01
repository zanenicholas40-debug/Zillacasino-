import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="px-4 py-2 flex items-center justify-between flex-wrap gap-2 text-[10px] text-muted-foreground">
        <span>Zilla Casino Hub – 100% Legal. 100% Compliant. Based in Arizona.</span>
        <span>21+ Only. Play Responsibly.</span>
        <span>We abide by all sweepstakes laws and regulations in every state.</span>
        <div className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" />
          <span>Your privacy and security come first.</span>
        </div>
      </div>
      <div className="px-4 py-2 border-t border-border flex flex-wrap gap-4 text-[10px]">
        {['Privacy Policy', 'Terms of Service', 'Responsible Gaming', 'Contact Us', 'Sitemap'].map((link) => (
          <Link key={link} href={`/${link.toLowerCase().replace(/ /g, '-')}`} className="text-muted-foreground hover:text-primary transition-colors">
            {link}
          </Link>
        ))}
      </div>
    </footer>
  )
}
