import { Faq, Reviews } from '../components/home/Reviews';
import { FinalCta } from '../components/home/Sections';

export const TestimonialsPage = () => (
  <div className="pt-12 md:pt-20">
    <Reviews />
    <Faq />
    <FinalCta />
  </div>
);
