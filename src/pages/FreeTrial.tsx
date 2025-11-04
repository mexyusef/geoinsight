
import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Check, Zap, Shield, BarChart2, Globe, Loader2 } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/use-toast'

const trialSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name').max(120),
  email: z.string().email('Enter a valid work email'),
  organization: z.string().min(2, 'Organization is required').max(180),
  companySize: z.string().min(1, 'Select a company size'),
  useCase: z.string().min(10, 'Tell us a bit more about your use case').max(500),
  website: z.string().max(0).optional(),
})

type TrialFormValues = z.infer<typeof trialSchema>

const FreeTrial = () => {
  const { toast } = useToast()
  const [activation, setActivation] = useState<{
    tenantId: string
    trialEndsAt: string
  } | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const trialLengthDays = Number(import.meta.env.VITE_TRIAL_DAYS ?? '14')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TrialFormValues>({
    resolver: zodResolver(trialSchema),
    defaultValues: {
      fullName: '',
      email: '',
      organization: '',
      companySize: '',
      useCase: '',
      website: '',
    },
  })

  const companySizes = useMemo(
    () => [
      '1-10',
      '11-50',
      '51-200',
      '201-500',
      '501-1000',
      '1000+',
    ],
    []
  )

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null)
    setActivation(null)

    if (values.website && values.website.trim().length > 0) {
      toast({
        title: 'Unable to submit',
        description: 'Please remove invalid characters and try again.',
        variant: 'destructive',
      })
      return
    }

    try {
      const response = await fetch('/api/trial/activate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: values.email,
          fullName: values.fullName,
          organization: values.organization,
          companySize: values.companySize,
          useCase: values.useCase,
        }),
      })

      if (!response.ok) {
        const message = await response.json().catch(() => ({ message: 'Unknown error' }))
        const humanMessage = message?.message ?? 'Failed to activate trial'
        setServerError(humanMessage)
        toast({ title: 'Activation failed', description: humanMessage, variant: 'destructive' })
        return
      }

      const payload = (await response.json()) as { tenantId: string; trialEndsAt: string }
      setActivation(payload)
      reset()
      toast({
        title: 'Trial activated',
        description: 'We just sent you the workspace details. Check your inbox shortly.',
      })
    } catch (error) {
      console.error('Trial activation failed', error)
      setServerError('Network error. Please try again in a moment.')
      toast({
        title: 'Network error',
        description: 'Please verify your connection and retry.',
        variant: 'destructive',
      })
    }
  })

  const trialFeatures = [
    {
      icon: <Globe className="h-6 w-6 text-primary" />,
      title: 'Global Coverage',
      description: 'Access intelligence from over 50 countries and regions worldwide'
    },
    {
      icon: <BarChart2 className="h-6 w-6 text-primary" />,
      title: 'Interactive Dashboards',
      description: 'Explore interactive maps, charts and visualizations'
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: 'Real-time Updates',
      description: 'Receive live updates on critical global events'
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: 'Risk Assessment',
      description: 'Access basic geopolitical risk assessment for key regions'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Start Your <span className="text-gradient">14-Day Free Trial</span>
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Experience the full power of GeoInsight with no commitment required.
              Explore all premium features and discover how we can transform your geopolitical intelligence.
            </p>
          </motion.div>
          
          {/* Trial Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-2xl border border-white/20 p-8 mb-16"
          >
            <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div>
                <h2 className="text-2xl font-bold mb-4">Professional Plan</h2>
                <p className="text-foreground/70 mb-6">
                  Get full access to our Professional plan features for 14 days, completely free.
                  No credit card required.
                </p>

                {activation ? (
                  <div className="glass-card border border-emerald-500/40 bg-emerald-500/10 p-4 rounded-xl mb-6">
                    <h3 className="font-semibold text-emerald-400 mb-2">Trial activated</h3>
                    <p className="text-sm text-foreground/70 mb-3">
                      Workspace is provisioning. Check your inbox for access instructions.
                    </p>
                    <div className="text-xs text-foreground/60">
                      <p><span className="font-semibold text-foreground/70">Tenant ID:</span> {activation.tenantId}</p>
                      <p><span className="font-semibold text-foreground/70">Expires:</span> {new Date(activation.trialEndsAt).toLocaleString()}</p>
                    </div>
                  </div>
                ) : null}

                <ul className="space-y-3 mb-8">
                  {[
                    'News aggregation & sentiment analysis',
                    'Advanced risk assessment',
                    'Global event monitoring',
                    'Daily intelligence reports',
                    'Full API access',
                    'Custom alerts & notifications',
                    'Historical trend analysis',
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-primary shrink-0 mr-3" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="glass-card rounded-xl border border-white/10 p-6">
                  <h3 className="text-lg font-semibold mb-4">What You'll Get</h3>

                  <div className="space-y-6">
                    {trialFeatures.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                        className="flex items-start"
                      >
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mr-4 shrink-0">
                          {feature.icon}
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">{feature.title}</h4>
                          <p className="text-sm text-foreground/70">{feature.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-xl border border-white/10 p-6">
                <h3 className="text-lg font-semibold mb-4">Activate Your Trial</h3>
                <p className="text-sm text-foreground/70 mb-6">
                  Tell us a little about your team and use case. We’ll create a dedicated workspace and deliver access details via email.
                </p>

                {serverError ? (
                  <div className="mb-4 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                    {serverError}
                  </div>
                ) : null}

                <form className="space-y-4" onSubmit={onSubmit} noValidate>
                  <div>
                    <label className="block text-sm font-medium mb-1">Full name</label>
                    <Input placeholder="Jane Doe" {...register('fullName')} />
                    {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Work email</label>
                    <Input placeholder="you@company.com" type="email" autoComplete="email" {...register('email')} />
                    {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Organization</label>
                    <Input placeholder="Company name" {...register('organization')} />
                    {errors.organization && <p className="mt-1 text-xs text-red-400">{errors.organization.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Company size</label>
                    <select
                      className="w-full rounded-md border border-white/10 bg-background/80 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      {...register('companySize')}
                    >
                      <option value="">Select a range</option>
                      {companySizes.map((size) => (
                        <option key={size} value={size}>
                          {size} employees
                        </option>
                      ))}
                    </select>
                    {errors.companySize && <p className="mt-1 text-xs text-red-400">{errors.companySize.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">How do you plan to use GeoInsight?</label>
                    <Textarea
                      placeholder="Share your intelligence goals, target regions, or workflows you want to improve."
                      rows={4}
                      {...register('useCase')}
                    />
                    {errors.useCase && <p className="mt-1 text-xs text-red-400">{errors.useCase.message}</p>}
                  </div>

                  <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register('website')} />

                  <Button type="submit" className="w-full bg-gradient-blue text-white hover:shadow-lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Activating trial…
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        Activate Trial
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </span>
                    )}
                  </Button>

                  <p className="text-xs text-foreground/60 text-center">
                    No credit card required. Trial automatically ends after {trialLengthDays} days.
                  </p>
                </form>
              </div>
            </div>
          </motion.div>
          
          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl font-bold mb-10">Trusted by Global Organizations</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  quote: "GeoInsight has transformed our international market entry strategy. The intelligence we get is indispensable.",
                  author: "Sarah Chen",
                  role: "VP of Strategy, Global Ventures Inc."
                },
                {
                  quote: "The real-time alerts and risk assessment have helped us navigate complex geopolitical situations with confidence.",
                  author: "Michael Rodriguez",
                  role: "Chief Risk Officer, Nexus Group"
                },
                {
                  quote: "The level of detail and accuracy in GeoInsight's reports is unmatched. It's become our go-to intelligence platform.",
                  author: "Emma Thompson",
                  role: "Director, International Relations"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                  className="glass-card rounded-xl p-6"
                >
                  <p className="italic mb-4 text-foreground/80">"{testimonial.quote}"</p>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="glass-card rounded-2xl border border-white/20 p-8"
          >
            <h2 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              {[
                {
                  question: "What happens after the trial period ends?",
                  answer: "After the 14-day trial, you can choose to subscribe to any of our plans to continue using GeoInsight. If you decide not to subscribe, your account will be automatically downgraded to the limited free version."
                },
                {
                  question: "Is a credit card required to start the free trial?",
                  answer: "No, you can start your trial without entering any payment information. We'll only ask for payment details if you decide to continue with a paid subscription after the trial."
                },
                {
                  question: "Can I cancel my trial at any time?",
                  answer: "Yes, you can cancel your trial at any time with no obligation. Your access will continue until the end of the 14-day period."
                },
                {
                  question: "What features are included in the free trial?",
                  answer: "The free trial includes all features from our Professional plan, including advanced risk assessment, API access, custom alerts, and historical trend analysis."
                }
              ].map((faq, index) => (
                <div key={index} className="border-b border-white/10 pb-6 last:border-0">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-foreground/70">{faq.answer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default FreeTrial
