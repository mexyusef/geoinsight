
import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SubscriptionCard from '../ui/SubscriptionCard';

const Pricing = () => {
  const subscriptions = [
    {
      name: "Starter",
      price: "$99",
      description: "Essential intelligence for individuals and small teams.",
      features: [
        { name: "News aggregation & sentiment analysis", included: true },
        { name: "Basic risk assessment", included: true },
        { name: "Global event monitoring", included: true },
        { name: "Weekly intelligence reports", included: true },
        { name: "Limited API access", included: false },
        { name: "Custom alerts & notifications", included: false },
        { name: "Historical trend analysis", included: false },
        { name: "Dedicated support", included: false },
      ],
      isPopular: false,
      ctaText: "Start Free Trial"
    },
    {
      name: "Professional",
      price: "$299",
      description: "Comprehensive intelligence for business professionals and analysts.",
      features: [
        { name: "News aggregation & sentiment analysis", included: true },
        { name: "Advanced risk assessment", included: true },
        { name: "Global event monitoring", included: true },
        { name: "Daily intelligence reports", included: true },
        { name: "Full API access", included: true },
        { name: "Custom alerts & notifications", included: true },
        { name: "Historical trend analysis", included: true },
        { name: "Dedicated support", included: false },
      ],
      isPopular: true,
      ctaText: "Start Free Trial"
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored intelligence solutions for organizations and institutions.",
      features: [
        { name: "News aggregation & sentiment analysis", included: true },
        { name: "Advanced risk assessment", included: true },
        { name: "Global event monitoring", included: true },
        { name: "Real-time intelligence reports", included: true },
        { name: "Unlimited API access", included: true },
        { name: "Custom alerts & notifications", included: true },
        { name: "Historical trend analysis", included: true },
        { name: "Dedicated support", included: true },
      ],
      isPopular: false,
      ctaText: "Contact Sales"
    }
  ];

  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-1/2 bottom-0 -z-10 translate-x-1/2 blur-3xl" aria-hidden="true">
          <div
            className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary to-secondary opacity-10"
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Subscription Plans for Every Need
          </h2>
          <p className="text-lg text-foreground/70">
            Choose the intelligence package that fits your organization's requirements and scale as your needs evolve.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {subscriptions.map((subscription, index) => (
            <SubscriptionCard
              key={index}
              name={subscription.name}
              price={subscription.price}
              description={subscription.description}
              features={subscription.features}
              isPopular={subscription.isPopular}
              ctaText={subscription.ctaText}
              delay={index}
            />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <div className="glass-card rounded-xl border border-white/20 max-w-4xl mx-auto p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-3">Enterprise Features</h3>
              <p className="text-foreground/70">
                All Enterprise plans include these premium features to support your organization's intelligence needs.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Custom data integrations",
                "On-premise deployment options",
                "SSO & advanced security",
                "24/7 priority support",
                "Custom model training",
                "Dedicated account manager",
                "Quarterly strategy sessions",
                "Custom reporting & dashboards",
                "Unlimited users & workspaces"
              ].map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="mr-3 mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
