export default function Partners() {
  return (
    <section className="py-16 border-t border-border/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
          {/* Solana */}
          <div className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 128 128" fill="currentColor">
              <path d="M93.94 42.63H22.38a2.5 2.5 0 01-1.77-4.27l14.8-14.8a3.5 3.5 0 012.48-1.03h71.56a2.5 2.5 0 011.77 4.27l-14.8 14.8a3.5 3.5 0 01-2.48 1.03z"/>
              <path d="M93.94 105.47H22.38a2.5 2.5 0 01-1.77-4.27l14.8-14.8a3.5 3.5 0 012.48-1.03h71.56a2.5 2.5 0 011.77 4.27l-14.8 14.8a3.5 3.5 0 01-2.48 1.03z"/>
              <path d="M37.89 74.05h71.56a2.5 2.5 0 001.77-4.27l-14.8-14.8a3.5 3.5 0 00-2.48-1.03H22.38a2.5 2.5 0 00-1.77 4.27l14.8 14.8a3.5 3.5 0 002.48 1.03z"/>
            </svg>
            <span className="font-semibold tracking-wide">SOLANA</span>
          </div>

          {/* TradingView */}
          <div className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 36 28" fill="currentColor">
              <path d="M14 22H7l9-18h7L14 22z"/>
              <path d="M22 22h-7l9-18h7l-9 18z"/>
            </svg>
            <span className="font-semibold tracking-wide">TradingView</span>
          </div>

          {/* Scale */}
          <div className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            <span className="font-semibold tracking-wide">Scale</span>
          </div>

          {/* Helius */}
          <div className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
            <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-current"/>
            </div>
            <span className="font-semibold tracking-wide">HELIUS</span>
          </div>

          {/* MoonPay */}
          <div className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="4" fill="#010409"/>
            </svg>
            <span className="font-semibold tracking-wide">MoonPay</span>
          </div>

          {/* Privy */}
          <div className="flex items-center gap-2 text-muted hover:text-foreground transition-colors">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span className="font-semibold tracking-wide">privy</span>
          </div>
        </div>
      </div>
    </section>
  );
}
