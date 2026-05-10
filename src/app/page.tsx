import React from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { CategoryGrid } from '@/components/CategoryGrid';
import { PopularItems } from '@/components/PopularItems';
import { InfoSection } from '@/components/InfoSection';
import { ReservationCTA } from '@/components/ReservationCTA';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <CategoryGrid />
      <PopularItems />
      <InfoSection />
      <ReservationCTA />
      <ContactSection />
      <Footer />
    </main>
  );
}
