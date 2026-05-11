import Image from "next/image";
import { Button } from '@/components/ui/button';
import HeroSection from '@/components/Home/HeroSection';
import BgGradient from "@/components/common/BgGradient";
import DemoSection from "@/components/Home/DemoSection";
import HowItWorksSection from "@/components/Home/HowItWorksSection";
import PricingSection from "@/components/Home/PricingSection";
import CtaSection from "@/components/Home/CtaSection";
export default function Home() {
  return (
    <div className="relative w-full ">
      <BgGradient />
      <div className="flex flex-col">
      <HeroSection />
      <DemoSection />
      <HowItWorksSection />
      <PricingSection />
      <CtaSection />  
      </div>
    </div>
      

  );
}
