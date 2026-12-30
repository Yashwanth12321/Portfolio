import { DinoGame } from "@/components/home/DinoGame";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { Hero } from "@/components/home/Hero";
import { HomeNav } from "@/components/home/HomeNav";
import { SkillsSection } from "@/components/home/SkillsSection";
import { WorkLinks } from "@/components/home/WorkLinks";
import { Footer } from "@/components/layout/Footer";
import { BlurReveal } from "@/components/shared/BlurReveal";
import { GradientDivider } from "@/components/shared/GradientDivider";

export default function Home() {
  return (
    <main>
      <div className="max-w-3xl mt-10 mx-auto px-4">
        <div className="flex items-center justify-between">
          <BlurReveal>
            <HomeNav />
          </BlurReveal>
        </div>

        <BlurReveal>
          <Hero />
          <br />
          <GradientDivider />
          <br />
        </BlurReveal>

        <BlurReveal delay={0.4} duration={0.3}>
          <ExperienceSection />
          <br />
          <GradientDivider />
          <br />
        </BlurReveal>

        <BlurReveal delay={0.5} duration={0.2}>
          <SkillsSection />
        </BlurReveal>

        <BlurReveal delay={0.7} duration={0.3}>
          <br />
          <GradientDivider />
          <br />
          <WorkLinks />
          <br />
          <GradientDivider />
          <br />
        </BlurReveal>

        <BlurReveal delay={1.1} duration={0.3}>
          <DinoGame />
        </BlurReveal>
        <br />
      </div>

      <BlurReveal delay={1.4} duration={0.3}>
        <br />
        <GradientDivider />
        <br />
        <br />
        <br />
        <Footer />
      </BlurReveal>
    </main>
  );
}
