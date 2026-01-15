export default function Tokenomics() {
  const allocations = [
    { label: "Community Rewards", percentage: 40, color: "#22c55e" },
    { label: "Liquidity Pool", percentage: 25, color: "#4ade80" },
    { label: "Team & Development", percentage: 15, color: "#86efac" },
    { label: "Marketing", percentage: 10, color: "#ffb224" },
    { label: "Reserve", percentage: 10, color: "#fcd34d" },
  ];

  const stats = [
    { label: "Total Supply", value: "1,000,000,000", suffix: "$CRX" },
    { label: "Initial Market Cap", value: "$500K", suffix: "" },
    { label: "Trading Fee", value: "1%", suffix: "" },
    { label: "Staking APY", value: "Up to 25%", suffix: "" },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">$CRX</span> Tokenomics
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Fair launch. Community first. Built to reward long-term holders.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Pie chart visualization */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Circular chart */}
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {allocations.map((item, index) => {
                  const startAngle = allocations
                    .slice(0, index)
                    .reduce((acc, curr) => acc + curr.percentage, 0) * 3.6;
                  const endAngle = startAngle + item.percentage * 3.6;
                  const largeArc = item.percentage > 50 ? 1 : 0;

                  const startX = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
                  const startY = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
                  const endX = 100 + 80 * Math.cos((endAngle - 90) * Math.PI / 180);
                  const endY = 100 + 80 * Math.sin((endAngle - 90) * Math.PI / 180);

                  return (
                    <path
                      key={item.label}
                      d={`M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArc} 1 ${endX} ${endY} Z`}
                      fill={item.color}
                      stroke="#010409"
                      strokeWidth="2"
                      className="hover:opacity-80 transition-opacity cursor-pointer"
                    />
                  );
                })}
                {/* Center circle */}
                <circle cx="100" cy="100" r="40" fill="#010409" />
                <text x="100" y="95" textAnchor="middle" fill="#f7f8f9" className="text-lg font-bold">
                  $CRX
                </text>
                <text x="100" y="115" textAnchor="middle" fill="#8e949d" className="text-xs">
                  1B Supply
                </text>
              </svg>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              {allocations.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted">{item.label}</span>
                  <span className="text-sm font-medium">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card-bg/50 rounded-xl p-6 border border-border/50">
                <div className="text-muted text-sm mb-2">{stat.label}</div>
                <div className="text-2xl font-bold">
                  {stat.value}
                  {stat.suffix && <span className="text-accent-green ml-1 text-lg">{stat.suffix}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
