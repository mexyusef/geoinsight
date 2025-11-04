
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  value,
  label,
  trend,
  className = '',
  delay = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: delay * 0.1 }}
      className={cn(
        "glass-card rounded-lg p-4 flex items-start",
        className
      )}
    >
      <div className="bg-primary/10 p-2 rounded-md text-primary mr-4">
        {icon}
      </div>
      
      <div>
        <div className="flex items-baseline">
          <h3 className="text-2xl font-bold">{value}</h3>
          
          {trend && (
            <span className={cn(
              "ml-2 text-xs flex items-center",
              trend.isPositive ? "text-green-500" : "text-red-500"
            )}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
          )}
        </div>
        
        <p className="text-sm text-foreground/70">{label}</p>
      </div>
    </motion.div>
  );
};

export default StatCard;
