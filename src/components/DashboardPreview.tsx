"use client";

import React from "react";

const tokenData = [
  { name: "Creator", ticker: "CRX", holders: "52 holders", price: "$150,200", change: "+1.24%", positive: true, verified: true },
  { name: "Ava Chen", ticker: "AVA", holders: "52 holders", price: "$150,200", change: "+1.24%", positive: true, verified: true },
  { name: "Max", ticker: "MAX", holders: "52 holders", price: "$150,200", change: "+1.24%", positive: true, verified: false },
  { name: "Sophie", ticker: "SPH", holders: "52 holders", price: "$150,200", change: "+1.24%", positive: true, verified: true },
  { name: "Luke", ticker: "LUKE", holders: "52 holders", price: "$150,200", change: "+1.24%", positive: true, verified: false },
  { name: "George", ticker: "GEO", holders: "52 holders", price: "$150,200", change: "+1.24%", positive: true, verified: true },
];

const leaderboardData = [
  { rank: 1, name: "Creator", ticker: "CRX", avatar: "C", verified: true, followers: "200K", created: "4 min", mktCap: "$29.7K", ath: "$1M", volume: "$145K", holders: 156, hr1: 7, hr24: "+0.75%", avg30: "+1.23%", positive: true },
  { rank: 2, name: "George", ticker: "GEO", avatar: "G", verified: true, followers: "80K", created: "4 min", mktCap: "$181.2K", ath: "$512.2K", volume: "$112K", holders: 108, hr1: 7, hr24: "+0.86%", avg30: "+1.10%", positive: true },
  { rank: 3, name: "Natalie", ticker: "NAT", avatar: "N", verified: true, followers: "208", created: "8 min", mktCap: "$250.9K", ath: "$340.4K", volume: "$145K", holders: 104, hr1: 7, hr24: "+0.90%", avg30: "+1.08%", positive: true },
  { rank: 4, name: "Riverside", ticker: "RVR", avatar: "R", verified: false, followers: "156", created: "7 min", mktCap: "$305.2K", ath: "$924.0K", volume: "$158K", holders: 168, hr1: 7, hr24: "+0.65%", avg30: "+1.15%", positive: true },
  { rank: 5, name: "Oceanside", ticker: "OCN", avatar: "O", verified: false, followers: "89", created: "8 min", mktCap: "$275.2K", ath: "$125.0K", volume: "$145K", holders: 98, hr1: 7, hr24: "+0.88%", avg30: "+1.20%", positive: true },
];

export default function DashboardPreview() {
  return (
    <section className="relative py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Dashboard container */}
        <div className="bg-card-bg rounded-2xl border border-border overflow-hidden dashboard-glow">
          {/* Dashboard header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-accent-green rounded-lg flex items-center justify-center">
                <span className="text-background font-bold text-sm">C</span>
              </div>
              <span className="font-semibold">Creator</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center bg-background/50 rounded-lg px-3 py-1.5 border border-border">
                <svg className="w-4 h-4 text-muted mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-sm text-muted">Search for token...</span>
              </div>
              <button className="bg-accent-green text-background text-sm font-medium px-4 py-1.5 rounded-lg">
                Create Coin
              </button>
              <div className="flex items-center gap-2 text-sm text-muted bg-background/50 rounded-lg px-3 py-1.5 border border-border">
                <span>200.44</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="w-8 h-8 rounded-full bg-accent-green/20 flex items-center justify-center">
                <span className="text-accent-green text-sm font-medium">G</span>
              </div>
            </div>
          </div>

          {/* Token cards row */}
          <div className="p-4 border-b border-border overflow-x-auto">
            <div className="flex gap-3 min-w-max">
              {tokenData.map((token, index) => (
                <TokenCard key={index} {...token} />
              ))}
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-2 p-4 border-b border-border overflow-x-auto">
            <FilterTab label="List" active />
            <FilterTab label="Trending" icon="fire" />
            <FilterTab label="Top" icon="trophy" />
            <FilterTab label="Gainers" icon="arrow-up" />
            <FilterTab label="New pairs" icon="sparkle" />
            <FilterTab label="Type of tweets" icon="twitter" />
            <div className="ml-auto flex items-center gap-2">
              <button className="bg-accent-green text-background text-xs font-medium px-3 py-1.5 rounded-lg">
                Leaderboard
              </button>
              <span className="text-xs text-muted">10 Results</span>
              <span className="text-xs text-accent-green">$414.34</span>
              <span className="text-xs text-muted">24H Volume:</span>
              <span className="text-xs text-foreground">$483.98</span>
            </div>
          </div>

          {/* Leaderboard table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="text-xs text-muted border-b border-border">
                  <th className="text-left p-4 font-medium">TICK</th>
                  <th className="text-left p-4 font-medium">CREATED</th>
                  <th className="text-left p-4 font-medium">MKT CAP</th>
                  <th className="text-left p-4 font-medium">ATH</th>
                  <th className="text-left p-4 font-medium">VOLUME</th>
                  <th className="text-left p-4 font-medium">HOLDERS</th>
                  <th className="text-left p-4 font-medium">1 HR</th>
                  <th className="text-left p-4 font-medium">24HR</th>
                  <th className="text-left p-4 font-medium">30AVG</th>
                  <th className="text-left p-4 font-medium">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((row) => (
                  <tr key={row.rank} className="border-b border-border/50 hover:bg-background/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          row.rank === 1 ? "bg-accent-green text-background" : "bg-accent-green/20 text-accent-green"
                        }`}>
                          {row.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="font-medium text-sm">{row.name}</span>
                            {row.verified && (
                              <svg className="w-3.5 h-3.5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                            )}
                            {row.rank === 1 && (
                              <span className="text-[10px] bg-accent-green/20 text-accent-green px-1.5 py-0.5 rounded">CREATOR</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted">
                            <span>@{row.ticker}_Creator</span>
                            <span className="flex items-center gap-1">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                              </svg>
                              {row.followers}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted">{row.created}</td>
                    <td className="p-4 text-sm font-medium">{row.mktCap}</td>
                    <td className="p-4 text-sm text-muted">{row.ath}</td>
                    <td className="p-4 text-sm">{row.volume}</td>
                    <td className="p-4">
                      <span className="bg-card-bg text-xs px-2 py-1 rounded border border-border">
                        {row.holders}
                      </span>
                      <span className="ml-1 text-xs text-muted">{row.hr1}%</span>
                    </td>
                    <td className="p-4 text-sm text-accent-green">{row.hr24}</td>
                    <td className="p-4 text-sm text-accent-green">{row.avg30}</td>
                    <td className="p-4">
                      <SparklineChart positive={row.positive} />
                    </td>
                    <td className="p-4">
                      <button className="bg-accent-green/20 text-accent-green text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-accent-green/30 transition-colors">
                        3.0
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

function TokenCard({ name, ticker, holders, price, change, positive, verified }: {
  name: string;
  ticker: string;
  holders: string;
  price: string;
  change: string;
  positive: boolean;
  verified: boolean;
}) {
  return (
    <div className="bg-background/50 rounded-xl p-3 min-w-[160px] border border-border/50 hover:border-accent-green/30 transition-colors cursor-pointer">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 rounded-full bg-accent-green/20 flex items-center justify-center">
          <span className="text-accent-green text-xs font-medium">{name[0]}</span>
        </div>
        <span className="font-medium text-sm">{name}</span>
        {verified && (
          <svg className="w-3.5 h-3.5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        )}
        <span className="text-xs text-muted bg-card-bg px-1.5 py-0.5 rounded">{ticker}</span>
      </div>
      <div className="text-xs text-muted mb-2">{holders}</div>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs text-muted">Market cap</div>
          <div className="font-semibold text-sm">{price}</div>
        </div>
        <div className={`text-xs ${positive ? "text-accent-green" : "text-accent-red"}`}>
          {change}
        </div>
      </div>
      <div className="mt-2 h-8">
        <SparklineChart positive={positive} />
      </div>
    </div>
  );
}

function FilterTab({ label, icon, active }: { label: string; icon?: string; active?: boolean }) {
  return (
    <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
      active
        ? "bg-accent-green/20 text-accent-green border border-accent-green/30"
        : "text-muted hover:text-foreground border border-border hover:border-muted"
    }`}>
      {icon && <FilterIcon name={icon} />}
      {label}
    </button>
  );
}

function FilterIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    fire: <span>🔥</span>,
    trophy: <span>🏆</span>,
    "arrow-up": <span>📈</span>,
    sparkle: <span>✨</span>,
    twitter: (
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  };
  return icons[name] || null;
}

function SparklineChart({ positive }: { positive: boolean }) {
  const color = positive ? "#22c55e" : "#ff6166";
  return (
    <svg viewBox="0 0 100 30" className="w-full h-full">
      <path
        d={positive
          ? "M0,25 Q10,22 20,20 T40,15 T60,18 T80,10 T100,5"
          : "M0,5 Q10,8 20,10 T40,15 T60,12 T80,20 T100,25"
        }
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        className="sparkline-animate"
      />
    </svg>
  );
}
