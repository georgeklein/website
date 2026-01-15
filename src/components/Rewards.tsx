export default function Rewards() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-accent-green/10 via-accent-yellow/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-accent-green/10 border border-accent-green/20 rounded-full px-4 py-2 mb-6">
              <svg className="w-4 h-4 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-accent-green font-medium">Rewards System</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Earn <span className="gradient-text">Creator Points</span> on every trade
            </h2>

            <p className="text-muted text-lg mb-8">
              Every trade earns Creator Points (CP). The more you trade, the more you earn. CP converts to $CRX through season airdrop claims.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-green/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-green font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Trade & Earn CP</h4>
                  <p className="text-muted text-sm">Every swap, every trade earns you Creator Points automatically.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-green/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-green font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Climb the Leaderboard</h4>
                  <p className="text-muted text-sm">Leaderboard bonuses reward top performers each season.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-green/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-green font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Claim $CRX Airdrops</h4>
                  <p className="text-muted text-sm">Convert your CP to $CRX through seasonal airdrop claims.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-yellow/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent-yellow font-bold">+</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Referral Commissions</h4>
                  <p className="text-muted text-sm">Invite friends and earn additional rewards when they trade.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-card-bg rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Your Rewards</h3>
                <span className="text-xs text-muted bg-background px-2 py-1 rounded">Season 1</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-background/50 rounded-xl p-4 border border-border/50">
                  <div className="text-muted text-xs mb-1">Creator Points</div>
                  <div className="text-2xl font-bold text-accent-green">12,450</div>
                  <div className="text-xs text-accent-green mt-1">+245 today</div>
                </div>
                <div className="bg-background/50 rounded-xl p-4 border border-border/50">
                  <div className="text-muted text-xs mb-1">Est. $CRX Airdrop</div>
                  <div className="text-2xl font-bold">~1,245</div>
                  <div className="text-xs text-muted mt-1">Based on current CP</div>
                </div>
              </div>

              <div className="bg-background/50 rounded-xl p-4 border border-border/50 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted text-sm">Leaderboard Rank</span>
                  <span className="text-accent-green font-bold">#127</span>
                </div>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-accent-green rounded-full" style={{ width: "65%" }} />
                </div>
                <div className="text-xs text-muted mt-2">Top 5% - Bonus multiplier: 1.5x</div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Season ends in</span>
                <span className="font-medium">14d 6h 32m</span>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-green/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent-yellow/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
