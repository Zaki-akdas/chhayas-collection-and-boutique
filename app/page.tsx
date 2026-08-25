'use client';

import { useState } from 'react';
import Preloader from '@/components/Preloader';
import Navbar from '@/components/Navbar';
import FullscreenMenu from '@/components/FullscreenMenu';
import Hero from '@/components/Hero';
import CollectionShowcase from '@/components/CollectionShowcase';
import FeaturedLook from '@/components/FeaturedLook';
import NewLooksRail from '@/components/NewLooksRail';
import Lookbook from '@/components/Lookbook';
import ProductGrid from '@/components/ProductGrid';
import EnquiryForm from '@/components/EnquiryForm';
import About from '@/components/About';
import Trust from '@/components/Trust';
import SocialSection from '@/components/SocialSection';
import LocationSection from '@/components/LocationSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import WhatsAppCTA from '@/components/WhatsAppCTA';

/**
 * CHHAYAS — THE STYLE EDIT
 * Journey: DISCOVER → EXPLORE → FIND A LOOK → ENQUIRE → WHATSAPP → VISIT
 */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Preloader />
      <Navbar onOpenMenu={() => setMenuOpen(true)} />
      <FullscreenMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero />
        <CollectionShowcase />
        <FeaturedLook />
        <NewLooksRail />
        <Lookbook />
        <ProductGrid />
        <EnquiryForm />
        <About />
        <Trust />
        <SocialSection />
        <LocationSection />
        <FinalCTA />
      </main>

      <Footer />
      <WhatsAppCTA />
    </>
  );
}
