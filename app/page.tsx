'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Hero from '@/components/Hero';

// Lazy load heavy components
const About = dynamic(() => import('@/components/About'), { loading: () => null });
const Services = dynamic(() => import('@/components/Services'), { loading: () => null });
const DesignCategories = dynamic(() => import('@/components/DesignCategories'), { loading: () => null });
const Portfolio = dynamic(() => import('@/components/Portfolio'), { loading: () => null });
const Testimonials = dynamic(() => import('@/components/Testimonials'), { loading: () => null });
const Contact = dynamic(() => import('@/components/Contact'), { loading: () => null });
const Footer = dynamic(() => import('@/components/Footer'), { loading: () => null });

export default function Home() {
  return (
    <main className="bg-primary overflow-hidden">
      <Header />
      <Hero />
      <About />
      <Services />
      <DesignCategories />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
