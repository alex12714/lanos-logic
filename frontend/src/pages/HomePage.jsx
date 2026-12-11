import React from 'react';
import Layout from '../components/layout/Layout';
import Seo from '../components/seo/Seo';
import FaqSection from '../components/common/FaqSection';
import HeroSection from '../components/home/HeroSection';
import AIToolsSection from '../components/home/AIToolsSection';
import PartnersSection from '../components/home/PartnersSection';
import IndustriesSection from '../components/home/IndustriesSection';
import ServicesSection from '../components/home/ServicesSection';
import CaseStudiesSection from '../components/home/CaseStudiesSection';
import BenefitsSection from '../components/home/BenefitsSection';
import ProcessSection from '../components/home/ProcessSection';
import OffersSection from '../components/home/OffersSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import CTASection from '../components/home/CTASection';
import ContactFormSection from '../components/home/ContactFormSection';
import { homeFaqs } from '../data/faqData';
import { speakableWebPage } from '../lib/seo';

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Production Pilot in 4 Weeks',
  description:
    'How Lanos Logic takes one workflow from map to live production system in 4 weeks. The client owns the infrastructure and keys.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Week 1: Discovery and workflow map',
      text: 'Map the workflow end to end and agree how the pilot is measured in hours saved and turnaround time.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Weeks 2-3: Build with real data',
      text: 'Build on the client\'s real documents and cases, with weekly check-ins.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Week 4: Launch, monitoring, handoff',
      text: 'Go live with monitoring and audit trails, train the team and hand over documentation and keys.',
    },
  ],
};

// NOTE: Review schema intentionally NOT emitted. The testimonials in mock.js
// read as seed/placeholder data (generic company names, no verifiable source);
// publishing them as Review structured data would be misleading and risks
// Google review-spam penalties. Re-add real Reviews (with provenance) only
// once genuine, attributable client testimonials are available.

const HomePage = () => {
  return (
    <Layout>
      <Seo
        title="Lanos Logic - Production AI for Law Firms and Medical Practices"
        description="Lanos Logic builds production-grade AI for law firms and medical practices: intake, document processing, case management, AI agents and custom SaaS. Built to compliance standards, live in weeks. Book a 30-minute workflow review."
        path="/"
        jsonLd={[
          howToSchema,
          speakableWebPage({
            name: 'Lanos Logic - Production AI for Law Firms and Medical Practices',
            description:
              'Lanos Logic builds production-grade AI systems for law firms and medical practices: intake, document processing, case management, AI agents and custom SaaS, built to enterprise and government standards.',
            url: '/',
          }),
        ]}
      />
      <HeroSection />
      <AIToolsSection />
      <PartnersSection />
      <IndustriesSection />
      <ServicesSection />
      <CaseStudiesSection />
      <BenefitsSection />
      <ProcessSection />
      <OffersSection />
      <TestimonialsSection />
      <FaqSection
        faqs={homeFaqs}
        subheading="Answers to the questions businesses ask most about AI automation with Lanos Logic."
      />
      <CTASection />
      <ContactFormSection />
    </Layout>
  );
};

export default HomePage;
