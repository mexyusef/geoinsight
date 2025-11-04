
import React, { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import Pricing from '../components/sections/Pricing';
import { Button } from '@/components/ui/button';

const Index = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        
        {/* Dashboard Preview Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/50">
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Interactive Intelligence Dashboard
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Monitor global risks, track emerging trends, and access actionable insights through our comprehensive intelligence dashboard.
              </p>
              <Button asChild size="lg" className="bg-gradient-blue text-white hover:shadow-lg">
                <Link to="/dashboard">
                  Explore Full Dashboard
                </Link>
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mt-12 rounded-xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-[16/9] w-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden p-2">
                <div className="w-full h-full rounded-lg border border-white/10 overflow-hidden relative">
                  <img 
                    src="/placeholder.svg" 
                    alt="Dashboard Preview" 
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                      <Link to="/dashboard">
                        View Live Dashboard
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        
        <Pricing />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
