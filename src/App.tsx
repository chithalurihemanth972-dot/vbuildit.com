import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/site/Header';
import { Footer } from './components/site/Footer';
import { MobileCtaBar } from './components/site/MobileCtaBar';
import { ScrollManager } from './components/site/ScrollManager';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { QuotePage } from './pages/QuotePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ContactPage } from './pages/ContactPage';
import { ServicePage } from './pages/ServicePage';
import { SERVICES } from './data/services';

function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ScrollManager />
        <Header />
        {/* bottom padding on phones so the fixed CTA bar never covers content */}
        <main className="pb-20 md:pb-0">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quote" element={<QuotePage />} />
            {/* old links to the removed domains page land on the quotation page */}
            <Route path="/domains" element={<Navigate to="/quote" replace />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* one standalone page per website service, each with its own WhatsApp message */}
            {SERVICES.map((s) => (
              <Route key={s.slug} path={`/${s.slug}`} element={<ServicePage service={s} />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </main>
        <MobileCtaBar />
        <WhatsAppButton />
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;
