export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Connect Your Wallet",
      description: "Sign up instantly with our secure non-custodial wallet. No seed phrases to remember - just connect and go.",
    },
    {
      number: "02",
      title: "Discover or Create",
      description: "Browse trending creator tokens or launch your own in seconds. Set your tokenomics and let the community decide your value.",
    },
    {
      number: "03",
      title: "Trade & Earn",
      description: "Buy, sell, and hold creator tokens. Every trade earns you rewards in $CRX. The more you trade, the more you earn.",
    },
    {
      number: "04",
      title: "Build Your Empire",
      description: "Grow your portfolio, build your community, and stake your claim in the creator economy revolution.",
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How it <span className="gradient-text">works</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Get started in minutes. No experience required.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-[2px] bg-gradient-to-r from-accent-green/50 to-transparent z-0" />
              )}

              <div className="relative bg-card-bg/30 rounded-2xl p-6 border border-border/50 hover:border-accent-green/30 transition-all h-full">
                <div className="text-4xl font-bold text-accent-green/20 mb-4">{step.number}</div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
