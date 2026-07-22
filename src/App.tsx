import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CompanySection } from './components/CompanySection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BudgetModal } from './components/BudgetModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#F4B400] selection:text-[#0B2A59]">
      {/* Navigation Header with Glassmorphism Scroll Effect */}
      <Navbar onOpenBudget={() => setIsBudgetOpen(true)} />

      {/* Main Content */}
      <main>
        <HeroBanner onOpenBudget={() => setIsBudgetOpen(true)} />
        <CompanySection />
        <ServicesSection onOpenBudget={() => setIsBudgetOpen(true)} />
        <ProjectsSection onOpenBudget={() => setIsBudgetOpen(true)} />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Interactive Quotation / Budget Calculator Modal */}
      <BudgetModal
        isOpen={isBudgetOpen}
        onClose={() => setIsBudgetOpen(false)}
      />
    </div>
  );
}
