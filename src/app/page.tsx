'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Navigation } from '@/components/ui/Navigation';
import { Footer } from '@/components/ui/Footer';
import { SceneBoundary } from '@/components/three/SceneBoundary';
import { FAQ } from '@/components/sections/FAQ';
import { HorizontalScroll } from '@/components/three/HorizontalScroll';

// Dynamic imports for heavy components
const DetailingScene = dynamic(() => import('@/components/three/DetailingScene').then((mod) => mod.DetailingScene), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#11191f]" role="status" aria-label="Loading 3D studio" />,
});

const ServiceTiers = dynamic(() => import('@/components/ui/ServiceTiers').then((mod) => mod.ServiceTiers), {
  loading: () => <div className="h-96" />,
});

const BookingForm = dynamic(() => import('@/components/ui/BookingForm').then((mod) => mod.BookingForm), {
  loading: () => <div className="h-96" />,
});

const ProcessSection = dynamic(() => import('@/components/sections/ProcessSection').then((mod) => mod.ProcessSection), {
  loading: () => <div className="h-96" />,
});

const GallerySection = dynamic(() => import('@/components/sections/GallerySection').then((mod) => mod.GallerySection), {
  loading: () => <div className="h-96" />,
});

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(2);
  const handleStageChange = useCallback((stage: number) => {
    setCurrentStage(stage);
  }, []);

  return (
    <div className="relative min-h-screen material-background text-white overflow-x-hidden">
      <a href="#services" className="skip-link">Skip to content</a>
      {/* Navigation */}
      <Navigation />

      {/* Horizontal Scroll Experience */}
      <HorizontalScroll
        scrollProgress={scrollProgress}
        setScrollProgress={setScrollProgress}
        currentStage={currentStage}
        setCurrentStage={setCurrentStage}
        onStageChange={handleStageChange}
      >
        <SceneBoundary><DetailingScene currentStage={currentStage} scrollProgress={scrollProgress} /></SceneBoundary>
      </HorizontalScroll>

      {/* Content Sections (Vertical Scroll After Horizontal) */}
      <main className="relative z-20">
        <ServiceTiers />
        <ProcessSection />
        <GallerySection />
        <FAQ />
        <BookingForm />
      </main>
      <Footer />

    </div>
  );
}
