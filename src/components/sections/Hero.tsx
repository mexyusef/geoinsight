
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, BarChart2, PieChart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const phrases = [
  'geopolitical risks',
  'economic opportunities',
  'market insights',
  'global trends',
  'strategic decisions'
];

const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 pb-10">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl" aria-hidden="true">
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary to-secondary opacity-20"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
      </div>
      
      <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Left side - content */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:w-1/2 flex flex-col items-start"
        >
          <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
            Introducing GeoInsight Luminary
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Real-time intelligence for{' '}
            <span className="relative">
              <span className="relative inline-block text-gradient">
                {phrases[phraseIndex]}
              </span>
            </span>
          </h1>
          
          <p className="text-lg text-foreground/80 mb-8 max-w-lg">
            Navigate global complexity with precision. Our AI-powered platform delivers real-time geopolitical and geoeconomic intelligence to help your organization make informed decisions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="bg-gradient-blue text-white hover:shadow-lg px-6 py-6">
              <Link to="/trial">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-white/20 hover:bg-white/10 py-6">
              <Link to="/get-started">
                Schedule Demo
              </Link>
            </Button>
          </div>
          
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 text-sm">
            <div className="flex items-center">
              <div className="h-px w-6 bg-primary/80"></div>
              <p className="ml-2">Real-time Analysis</p>
            </div>
            <div className="flex items-center">
              <div className="h-px w-6 bg-primary/80"></div>
              <p className="ml-2">AI-Powered Insights</p>
            </div>
            <div className="flex items-center">
              <div className="h-px w-6 bg-primary/80"></div>
              <p className="ml-2">Global Coverage</p>
            </div>
            <div className="flex items-center">
              <div className="h-px w-6 bg-primary/80"></div>
              <p className="ml-2">Enterprise API</p>
            </div>
            <div className="flex items-center">
              <div className="h-px w-6 bg-primary/80"></div>
              <p className="ml-2">Interactive Dashboards</p>
            </div>
            <div className="flex items-center">
              <div className="h-px w-6 bg-primary/80"></div>
              <p className="ml-2">Risk Assessment</p>
            </div>
          </div>
        </motion.div>
        
        {/* Right side - visualization */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:w-1/2"
        >
          <div className="relative">
            <div className="glass-card rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-white/20">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 backdrop-blur-sm"></div>
              
              <div className="relative p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Globe className="h-6 w-6 text-primary mr-2" />
                    <h3 className="font-semibold">Global Risk Dashboard</h3>
                  </div>
                  
                  <div className="flex space-x-1">
                    {[1, 2, 3].map((i) => (
                      <div 
                        key={i} 
                        className="w-2 h-2 rounded-full" 
                        style={{ 
                          backgroundColor: i === 1 ? '#f43f5e' : i === 2 ? '#eab308' : '#22c55e',
                          opacity: 0.8
                        }}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="h-64 sm:h-80 relative rounded-lg overflow-hidden mb-4 bg-black/10 backdrop-blur-sm border border-white/10">
                  <div className="absolute top-2 left-2 text-xs px-2 py-1 rounded-full glass-card text-white/80">
                    <MapPin className="h-3 w-3 inline-block mr-1" />
                    Global View
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <svg 
                      className="w-full h-full text-blue-500/20" 
                      viewBox="0 0 1200 600" 
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <use href="/world-map.svg#svg-object" />
                    </svg>
                    
                    {/* Animated hotspots */}
                    {[
                      { x: '30%', y: '40%', color: '#f43f5e', delay: 0.1 },
                      { x: '70%', y: '30%', color: '#eab308', delay: 0.2 },
                      { x: '50%', y: '60%', color: '#22c55e', delay: 0.3 },
                      { x: '80%', y: '50%', color: '#f43f5e', delay: 0.4 },
                      { x: '40%', y: '20%', color: '#eab308', delay: 0.5 },
                    ].map((spot, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: spot.delay + 0.7 }}
                        className="absolute w-3 h-3 rounded-full"
                        style={{ 
                          left: spot.x, 
                          top: spot.y, 
                          backgroundColor: spot.color,
                        }}
                      >
                        <motion.div
                          animate={{ scale: [1, 2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
                          className="absolute inset-0 rounded-full opacity-60"
                          style={{ backgroundColor: spot.color }}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
                
                <div className="grid grid-cols-3 gap-3">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.0 }}
                    className="glass-card rounded-lg p-3"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xs font-medium">Risk Index</h4>
                      <BarChart2 className="h-3 w-3 text-orange-500" />
                    </div>
                    <p className="text-lg font-semibold">67.8</p>
                    <p className="text-xs text-red-400">+4.2%</p>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.1 }}
                    className="glass-card rounded-lg p-3"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xs font-medium">Active Events</h4>
                      <PieChart className="h-3 w-3 text-blue-500" />
                    </div>
                    <p className="text-lg font-semibold">128</p>
                    <p className="text-xs text-green-400">+12</p>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                    className="glass-card rounded-lg p-3"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xs font-medium">Alerts</h4>
                      <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    </div>
                    <p className="text-lg font-semibold">5</p>
                    <p className="text-xs text-red-400">Critical</p>
                  </motion.div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-500/10 rounded-full blur-xl"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
