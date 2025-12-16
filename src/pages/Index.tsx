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
    
      <Header />

     
      <main>
       
        <Hero />

       
        <Features />

        
        <HowItWorks />

        
        <Testimonial />
      </main>

     
      <Footer />
    </div>
  );
};

export default Index;
