
import React from 'react';
import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SubscriptionFeature {
  name: string;
  included: boolean;
}

interface SubscriptionCardProps {
  name: string;
  price: string;
  description: string;
  features: SubscriptionFeature[];
  isPopular?: boolean;
  ctaText?: string;
  className?: string;
  delay?: number;
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  name,
  price,
  description,
  features,
  isPopular = false,
  ctaText = 'Get Started',
  className = '',
  delay = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className={cn(
        "glass-card rounded-xl overflow-hidden transition-all duration-300",
        isPopular ? "border-primary/30 shadow-lg shadow-primary/5" : "border-white/10",
        className
      )}
    >
      {isPopular && (
        <div className="bg-primary text-primary-foreground text-xs font-semibold py-1.5 text-center">
          MOST POPULAR
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-semibold">{name}</h3>
        <div className="mt-2 mb-3">
          <span className="text-3xl font-bold">{price}</span>
          {price !== 'Custom' && <span className="text-sm text-foreground/70">/month</span>}
        </div>
        <p className="text-sm text-foreground/70 mb-6">{description}</p>
        
        <Button 
          className={cn(
            "w-full mb-6",
            isPopular 
              ? "bg-gradient-blue text-white hover:shadow-md" 
              : "bg-white/10 hover:bg-white/20 text-foreground"
          )}
        >
          {ctaText}
        </Button>
        
        <div className="space-y-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start">
              {feature.included ? (
                <Check className="w-5 h-5 text-green-500 shrink-0 mr-3" />
              ) : (
                <X className="w-5 h-5 text-foreground/30 shrink-0 mr-3" />
              )}
              <span className={feature.included ? "text-sm" : "text-sm text-foreground/50"}>
                {feature.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SubscriptionCard;
