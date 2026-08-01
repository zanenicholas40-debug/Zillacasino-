'use client'

const winners = [
  { name: 'Sarah L.', prize: '250,000 Gold Coins', casino: 'Stake.us', time: '2m ago' },
  { name: 'Mike R.', prize: '1,000,000 Gold Coins', casino: 'WOW Vegas', time: '3m ago' },
  { name: 'Jessica T.', prize: '400,000 Gold Coins', casino: 'Pulsz', time: '4m ago' },
  { name: 'Carlos M.', prize: '100,000 Gold Coins', casino: 'Crown Coins', time: '5m ago' },
  { name: 'Alicia K.', prize: '2,000,000 Gold Coins', casino: 'Chumba Casino', time: '7m ago' },
  { name: 'Derek W.', prize: '250,000 Gold Coins', casino: 'McLuck', time: '9m ago' },
]

export default function LiveTicker() {
  return (
    <div className="bg-muted border-t border-border h-8 flex items-center overflow-hidden shrink-0">
      <div className="flex items-center gap-1.5 px-3 border-r border-border shrink-0 h-full bg-card">
        <span className="w-2 h-2 rounded-full bg-primary pulse-dot" />
        <span className="text-primary font-black text-[10px] whitespace-nowrap">LIVE WINNERS</span>
      </div>
      <div className="overflow-hidden flex-1 relative h-full">
        <div className="ticker-animate absolute whitespace-nowrap flex items-center h-full gap-8">
          {[...winners, ...winners].map((w, i) => (
            <span key={i} className="text-[11px] text-muted-foreground">
              <span className="text-foreground font-semibold">{w.name}</span> won{' '}
              <span className="text-primary font-bold">{w.prize}</span> on{' '}
              <span className="text-accent">{w.casino}</span>{' '}
              <span className="text-muted-foreground/60">{w.time}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
