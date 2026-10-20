import { FeaturedModels } from '@/components/home/FeaturedModels';
import { FinalCta } from '@/components/home/FinalCta';
import { Hero } from '@/components/home/Hero';
import { Pillars } from '@/components/home/Pillars';
import { ResponsibilityFacts } from '@/components/home/ResponsibilityFacts';

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <FeaturedModels />
      <ResponsibilityFacts />
      <FinalCta />
    </>
  );
}
