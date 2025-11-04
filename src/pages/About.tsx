
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, BarChart2, PieChart, MapPin, Users, Shield, Award, Zap } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    { name: 'Emma Wright', role: 'CEO & Founder', image: 'https://i.pravatar.cc/150?img=1' },
    { name: 'James Chen', role: 'CTO', image: 'https://i.pravatar.cc/150?img=3' },
    { name: 'Sarah Johnson', role: 'Lead Data Scientist', image: 'https://i.pravatar.cc/150?img=5' },
    { name: 'Michael Patel', role: 'Head of Research', image: 'https://i.pravatar.cc/150?img=7' },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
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
          
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                About <span className="text-gradient">GeoInsight</span>
              </h1>
              <p className="text-lg text-foreground/80 mb-8">
                We're on a mission to demystify global politics and economics through cutting-edge AI technology and data analysis, enabling better decision-making for organizations worldwide.
              </p>
            </motion.div>
          </div>
        </section>
        
        {/* Our Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:w-1/2"
              >
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-foreground/80 mb-4">
                  Founded in 2023, GeoInsight emerged from a simple observation: the world is increasingly complex, interconnected, and rapidly changing. Organizations struggle to make sense of geopolitical and economic developments that impact their operations.
                </p>
                <p className="text-foreground/80 mb-4">
                  Our team of data scientists, geopolitical analysts, and software engineers came together with a shared vision — to build an intelligence platform that transforms raw global data into actionable insights.
                </p>
                <p className="text-foreground/80">
                  Today, GeoInsight serves clients across industries, from multinational corporations to government agencies, providing them with real-time intelligence and forecasting capabilities that drive strategic decision-making.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:w-1/2"
              >
                <div className="glass-card rounded-2xl overflow-hidden border border-white/20 p-6">
                  <div className="aspect-w-16 aspect-h-9 bg-black/20 rounded-lg mb-6">
                    <div className="flex items-center justify-center h-full">
                      <Globe className="h-20 w-20 text-primary/60" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="glass-card rounded-lg p-4 text-center">
                      <h3 className="font-semibold mb-2">200+</h3>
                      <p className="text-sm text-foreground/70">Global Data Sources</p>
                    </div>
                    <div className="glass-card rounded-lg p-4 text-center">
                      <h3 className="font-semibold mb-2">50+</h3>
                      <p className="text-sm text-foreground/70">Countries Covered</p>
                    </div>
                    <div className="glass-card rounded-lg p-4 text-center">
                      <h3 className="font-semibold mb-2">24/7</h3>
                      <p className="text-sm text-foreground/70">Real-time Analysis</p>
                    </div>
                    <div className="glass-card rounded-lg p-4 text-center">
                      <h3 className="font-semibold mb-2">100+</h3>
                      <p className="text-sm text-foreground/70">Enterprise Clients</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Our Values */}
        <section className="py-20 bg-gradient-to-b from-transparent to-black/10">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl font-bold mb-6">Our Values</h2>
              <p className="text-foreground/80">
                The principles that guide our work and define our approach to global intelligence
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Shield className="h-10 w-10 text-primary" />,
                  title: 'Accuracy',
                  description: 'We prioritize factual correctness and verify all information with multiple sources.'
                },
                {
                  icon: <Zap className="h-10 w-10 text-primary" />,
                  title: 'Innovation',
                  description: 'We continuously improve our technology to deliver cutting-edge intelligence solutions.'
                },
                {
                  icon: <Users className="h-10 w-10 text-primary" />,
                  title: 'Collaboration',
                  description: 'We believe in the power of diverse perspectives and collaborative analysis.'
                },
                {
                  icon: <Award className="h-10 w-10 text-primary" />,
                  title: 'Excellence',
                  description: 'We strive for excellence in all aspects of our work, from data collection to insights.'
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-6 text-center"
                >
                  <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl font-bold mb-6">Our Leadership Team</h2>
              <p className="text-foreground/80">
                Meet the experts behind GeoInsight's cutting-edge intelligence platform
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-6 text-center"
                >
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2 border-primary/30">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-foreground/70 mb-4">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl border border-white/20 p-10 text-center max-w-3xl mx-auto"
            >
              <h2 className="text-3xl font-bold mb-6">Ready to Experience GeoInsight?</h2>
              <p className="text-foreground/80 mb-8">
                Join organizations worldwide that rely on our intelligence platform for strategic decision-making.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild className="bg-gradient-blue text-white hover:shadow-lg">
                  <Link to="/get-started">
                    Get Started
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-white/20">
                  <Link to="/contact">
                    Contact Sales
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
