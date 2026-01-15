import React from "react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-orange-500/20 via-orange-600/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Powered by badge */}
        <div className="inline-flex items-center gap-2 bg-card-bg/80 border border-border rounded-full px-4 py-2 mb-8">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-accent-green rounded-full" />
            <div className="w-2 h-2 bg-accent-green rounded-full opacity-70" />
            <div className="w-2 h-2 bg-accent-green rounded-full opacity-40" />
          </div>
          <span className="text-sm text-muted">Powered by Solana</span>
        </div>

        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          <span className="text-foreground">Trade, Create & Earn</span>
          <br />
          <span className="gradient-text">in 30 Seconds</span>
        </h1>

        {/* Subtitle */}
        <p className="text-muted text-lg sm:text-xl max-w-2xl mx-auto mb-8">
          An all-in-one Launchpad & Trading Terminal where every token
          <br className="hidden sm:block" />
          and every trade fuels one ecosystem powered by Creator ($CRX)
        </p>

        {/* CTA Button */}
        <button className="inline-flex items-center gap-2 bg-accent-green hover:bg-accent-green/90 text-background font-semibold px-8 py-4 rounded-full text-lg transition-all glow-green hover:scale-105">
          Start Trading
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>

        {/* Trust badges */}
        <div className="mt-6 text-sm text-muted">
          <p>Secure Non-Custodial Wallet</p>
          <p>Instant sign-up, instant Rewards.</p>
        </div>

        {/* Feature tabs */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {[
            { icon: "compass", label: "Discover", active: true },
            { icon: "chart", label: "Trade", active: false },
            { icon: "plus", label: "Create", active: false },
            { icon: "chat", label: "Chat", active: false },
            { icon: "coin", label: "Earn", active: false },
          ].map((tab) => (
            <button
              key={tab.label}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                tab.active
                  ? "bg-accent-green/20 text-accent-green border border-accent-green/30"
                  : "text-muted hover:text-foreground border border-transparent hover:border-border"
              }`}
            >
              <TabIcon name={tab.icon} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function TabIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    compass: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    chart: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    ),
    plus: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    ),
    chat: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    coin: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
  return icons[name] || null;
}
