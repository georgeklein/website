import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DashboardPreview from "@/components/DashboardPreview";
import Partners from "@/components/Partners";
import WhyCreator from "@/components/WhyCreator";
import Rewards from "@/components/Rewards";
import HowItWorks from "@/components/HowItWorks";
import Tokenomics from "@/components/Tokenomics";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <DashboardPreview />
        <Partners />
        <WhyCreator />
        <Rewards />
        <HowItWorks />
        <Tokenomics />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
