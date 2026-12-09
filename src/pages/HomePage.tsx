import { Hero } from '../components/home/Hero';
import { Faq, Reviews } from '../components/home/Reviews';
import { Features, FinalCta, HowItWorks, ProjectsPreview, TechStrip, WhySection } from '../components/home/Sections';

export const HomePage = () => (
  <>
    <Hero />
    <TechStrip />
    <WhySection />
    <Features />
    <HowItWorks />
    <ProjectsPreview />
    <Reviews />
    <Faq />
    <FinalCta />
  </>
);
