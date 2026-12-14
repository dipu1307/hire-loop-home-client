
import FeaturesSection from "@/components/home/FeaturesSection";
import FinalCTA from "@/components/home/FinalCTA";
import GlobeStats from "@/components/home/GlobeStats";
import HeroSection from "@/components/home/HeroSection";
import JobDiscovery from "@/components/home/JobDiscovery";
import PricingSection from "@/components/home/PricingSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden bg-black">
      <HeroSection />
      <GlobeStats />
      <JobDiscovery/>
      <FeaturesSection/>
      <PricingSection/>
      <FinalCTA/>
    </div>
  );
}
