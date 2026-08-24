import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureStory from '@/components/FeatureStory';
import AppShowcase from '@/components/AppShowcase';
import GuidesAndToolsSection from '@/components/GuidesAndToolsSection';
import HumanSection from '@/components/HumanSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col justify-between overflow-hidden bg-white">
      <Navbar />
      <article>
        <Hero />
        <FeatureStory />
        <AppShowcase />
        <GuidesAndToolsSection />
        <HumanSection />
        <FinalCTA />
      </article>
      <Footer />
    </main>
  );
}
