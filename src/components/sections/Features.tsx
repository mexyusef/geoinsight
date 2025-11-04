
import React from 'react';
import { motion } from 'framer-motion';
import { 
  GlobeIcon, 
  BrainCircuit, 
  BarChartBig, 
  Newspaper, 
  Shield, 
  Zap 
} from 'lucide-react';
import FeatureCard from '../ui/FeatureCard';

const Features = () => {
  const features = [
    {
      icon: <Newspaper className="h-6 w-6" />,
      title: "News & Data Aggregation",
      description: "Continuously collect geopolitical and economic news from various sources for quick retrieval and trend analysis."
    },
    {
      icon: <BrainCircuit className="h-6 w-6" />,
      title: "AI-Powered Risk Analysis",
      description: "Get risk assessment scores for geopolitical events and generate predictive insights based on historical trends."
    },
    {
      icon: <BarChartBig className="h-6 w-6" />,
      title: "Interactive Dashboard",
      description: "View, filter, and analyze data through an interactive UI with global heatmaps of geopolitical risks."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Enterprise API & Webhooks",
      description: "Access data programmatically via API and receive real-time notifications for critical geopolitical events."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Secure Authentication",
      description: "Role-based access control with secure multi-factor authentication to protect sensitive intelligence."
    },
    {
      icon: <GlobeIcon className="h-6 w-6" />,
      title: "Global Coverage",
      description: "Comprehensive coverage of geopolitical and geoeconomic developments across all major regions."
    }
  ];

  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-background to-transparent -z-10"></div>
      
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Powerful Features for Global Intelligence
          </h2>
          <p className="text-lg text-foreground/70">
            Our platform combines advanced AI with comprehensive data sources to deliver actionable intelligence for your strategic decisions.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
