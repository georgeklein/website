export default function WhyCreator() {
  const reasons = [
    {
      title: "For Traders",
      subtitle: "Why trade on Creator?",
      description: "The best odds, the most graduations, and highest asymmetric upside. Speed, rewards, and simplicity.",
      features: [
        "Low-latency charts",
        "One-click swaps",
        "Real-time leaderboards",
        "Earn Creator Points on every trade",
      ],
      highlight: "Most platforms extract value from traders. Creator let's it flow back.",
      icon: "chart",
    },
    {
      title: "For Creators",
      subtitle: "Why launch on Creator?",
      description: "Launch any coin in 30 seconds for free. Earn up to 1% fees for 100% of your tokens volume.",
      features: [
        "Instant marketing exposure",
        "On-chain liquidity powered by Creator",
        "Built-in visibility to active traders",
        "No approval process, no gatekeeping",
      ],
      highlight: "Any type of token on Solana—if it runs on Solana, you can launch it here.",
      icon: "rocket",
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent-yellow/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Built for <span className="gradient-text">everyone</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Whether you&apos;re a trader looking for the next gem or a creator ready to launch, Creator has you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-card-bg/50 rounded-2xl p-8 border border-border/50 hover:border-accent-green/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent-green/20 flex items-center justify-center">
                  {reason.icon === "chart" ? (
                    <svg className="w-6 h-6 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{reason.title}</h3>
                  <p className="text-sm text-accent-green">{reason.subtitle}</p>
                </div>
              </div>

              <p className="text-muted mb-6">{reason.description}</p>

              <ul className="space-y-3 mb-6">
                {reason.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-accent-green flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-border/50">
                <p className="text-sm text-accent-green italic">{reason.highlight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
