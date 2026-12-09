import { Hero } from '../components/home/Hero';
import { Faq, Reviews } from '../components/home/Reviews';
import { WebsitesSection } from '../components/home/WebsitesSection';
import { Features, FinalCta, HowItWorks, ProjectsPreview, TechStrip, WhySection } from '../components/home/Sections';

export const HomePage = () => (
  <>
    <Hero />
    <TechStrip />
    <WhySection />
    <Features />
    <HowItWorks />
    <ProjectsPreview />
    <WebsitesSection />
    <Reviews />
    <Faq />
    <FinalCta />
  </>
);
