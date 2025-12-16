/**
 * Index Page - Main Landing Page
 * Task Management SaaS Landing Page
 * 
 * Assembles all landing page sections:
 * - Header (Navigation)
 * - Hero Section
 * - Features Section
 * - How It Works Section
 * - Testimonial Section
 * - Footer
 */

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonial from "@/components/landing/Testimonial";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Fixed navigation header */}
      <Header />

      {/* Main content */}
      <main>
        {/* Hero: Main headline, description, CTAs */}
        <Hero />

        {/* Features: 3 core product features */}
        <Features />

        {/* How It Works: 3-step process explanation */}
        <HowItWorks />

        {/* Testimonial: Client feedback section */}
        <Testimonial />
      </main>

      {/* Footer: Links and copyright */}
      <Footer />
    </div>
  );
};

export default Index;
