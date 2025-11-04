
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowRight, Check, Globe, Shield } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Link } from 'react-router-dom';

const GetStarted = () => {
  const [step, setStep] = useState(1);
  const [planSelected, setPlanSelected] = useState<string | null>(null);
  
  const handleNextStep = () => {
    setStep(step + 1);
  };
  
  const handleSelectPlan = (plan: string) => {
    setPlanSelected(plan);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-3xl mx-auto glass-card rounded-2xl p-8 border border-white/20 shadow-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold mb-3 text-gradient">Get Started with GeoInsight</h1>
            <p className="text-foreground/70">
              Create your account and choose the perfect plan for your intelligence needs
            </p>
          </motion.div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= stepNumber 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-white/10 text-foreground/40'
                  }`}
                >
                  {step > stepNumber ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    stepNumber
                  )}
                </div>
                {stepNumber < 3 && (
                  <div 
                    className={`w-20 h-1 ${
                      step > stepNumber ? 'bg-primary' : 'bg-white/10'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          
          {/* Step 1: Choose Plan */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-xl font-semibold mb-6 text-center">Select your plan</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  {
                    id: 'starter',
                    name: 'Starter',
                    price: '$99',
                    description: 'Essential intelligence for individuals and small teams',
                    features: [
                      'News aggregation',
                      'Basic risk assessment',
                      'Global event monitoring',
                      'Weekly reports'
                    ]
                  },
                  {
                    id: 'professional',
                    name: 'Professional',
                    price: '$299',
                    description: 'Comprehensive intelligence for business professionals',
                    features: [
                      'All Starter features',
                      'Full API access',
                      'Custom alerts & notifications',
                      'Historical trend analysis'
                    ],
                    popular: true
                  },
                  {
                    id: 'enterprise',
                    name: 'Enterprise',
                    price: 'Custom',
                    description: 'Tailored solutions for organizations',
                    features: [
                      'All Professional features',
                      'Custom data integrations',
                      'Dedicated support',
                      'Custom model training'
                    ]
                  }
                ].map((plan) => (
                  <div 
                    key={plan.id}
                    className={`relative glass-card rounded-xl p-6 border ${
                      planSelected === plan.id
                        ? 'border-primary shadow-lg shadow-primary/10' 
                        : 'border-white/10 hover:border-white/30'
                    } cursor-pointer transition-all`}
                    onClick={() => handleSelectPlan(plan.id)}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-tr-xl rounded-bl-xl">
                        Popular
                      </div>
                    )}
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold">{plan.name}</h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-bold">{plan.price}</span>
                        {plan.price !== 'Custom' && <span className="text-sm text-foreground/60 ml-1">/month</span>}
                      </div>
                      <p className="text-sm text-foreground/70 mt-2">{plan.description}</p>
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-sm">
                          <Check className="h-4 w-4 text-primary shrink-0 mr-2 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center">
                <Button 
                  onClick={handleNextStep}
                  disabled={!planSelected}
                  className="px-8 bg-gradient-blue text-white hover:shadow-lg"
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}
          
          {/* Step 2: Account Details */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-xl font-semibold mb-6 text-center">Create your account</h2>
              
              <form className="space-y-5 max-w-md mx-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      className="bg-white/5 border-white/10 text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      className="bg-white/5 border-white/10 text-foreground"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="bg-white/5 border-white/10 text-foreground"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company">Company (Optional)</Label>
                  <Input
                    id="company"
                    placeholder="Acme Inc."
                    className="bg-white/5 border-white/10 text-foreground"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="bg-white/5 border-white/10 text-foreground"
                  />
                  <p className="text-xs text-foreground/60">
                    Must be at least 8 characters with uppercase, lowercase and a number
                  </p>
                </div>
                
                <div className="flex items-start space-x-2 pt-2">
                  <Checkbox id="terms" />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="terms"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to the{' '}
                      <a href="#" className="text-primary hover:underline">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="#" className="text-primary hover:underline">
                        Privacy Policy
                      </a>
                    </label>
                  </div>
                </div>
                
                <div className="flex justify-between pt-4">
                  <Button 
                    type="button" 
                    variant="outline"
                    className="border-white/20"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    className="px-8 bg-gradient-blue text-white hover:shadow-lg"
                  >
                    Continue
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
          
          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <Globe className="h-10 w-10 text-primary" />
              </div>
              
              <h2 className="text-2xl font-semibold mb-4">Almost there!</h2>
              <p className="text-foreground/70 mb-8 max-w-md mx-auto">
                Check your email to verify your account and complete your registration. Your selected plan will be activated upon verification.
              </p>
              
              <div className="glass-card rounded-xl p-6 max-w-md mx-auto mb-8 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium">Selected Plan:</h3>
                  <span className="font-semibold text-primary">
                    {planSelected === 'starter' ? 'Starter' : 
                     planSelected === 'professional' ? 'Professional' : 'Enterprise'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Next steps:</h3>
                  <span className="text-sm text-foreground/70">Email verification</span>
                </div>
              </div>
              
              <div className="flex justify-center gap-4">
                <Button asChild variant="outline" className="border-white/20">
                  <Link to="/">
                    Return to Home
                  </Link>
                </Button>
                <Button asChild className="px-8 bg-gradient-blue text-white hover:shadow-lg">
                  <Link to="/trial">
                    Start your free trial
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default GetStarted;
