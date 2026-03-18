import { GrowthSection } from "@/components/GrowthSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhyWealthSection } from "@/components/WhyWealthSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-14 px-5 pb-16 pt-[148px] lg:px-0">
        <HeroSection />
        <GrowthSection />
        <WhyWealthSection />
        <HowItWorksSection />
      </div>
    </main>
  );
}
