import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creator.fun - Trade, Create & Earn in 30 Seconds",
  description: "An all-in-one Launchpad & Trading Terminal where every token and every trade fuels one ecosystem powered by Creator ($CRX)",
  keywords: ["creator", "solana", "trading", "launchpad", "crypto", "tokens", "CRX"],
  openGraph: {
    title: "Creator.fun - Trade, Create & Earn in 30 Seconds",
    description: "An all-in-one Launchpad & Trading Terminal powered by Solana",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creator.fun",
    description: "Trade, Create & Earn in 30 Seconds",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
