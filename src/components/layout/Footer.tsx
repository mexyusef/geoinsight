
import React from 'react';
import { Globe, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-16 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Globe className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-gradient">GeoInsight</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Real-time geopolitical and geoeconomic intelligence platform for businesses, investors, and policymakers.
            </p>
            <div className="flex space-x-4 pt-2">
              <SocialIcon icon={<Twitter className="w-5 h-5" />} />
              <SocialIcon icon={<Linkedin className="w-5 h-5" />} />
              <SocialIcon icon={<Github className="w-5 h-5" />} />
              <SocialIcon icon={<Mail className="w-5 h-5" />} />
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Product</h3>
            <ul className="space-y-3">
              <FooterLink href="#features">Features</FooterLink>
              <FooterLink href="#dashboard">Dashboard</FooterLink>
              <FooterLink href="#pricing">Pricing</FooterLink>
              <FooterLink href="#api">API</FooterLink>
              <FooterLink href="#enterprise">Enterprise</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <FooterLink href="#about">About</FooterLink>
              <FooterLink href="#blog">Blog</FooterLink>
              <FooterLink href="#careers">Careers</FooterLink>
              <FooterLink href="#contact">Contact</FooterLink>
              <FooterLink href="#support">Support</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              <FooterLink href="#terms">Terms</FooterLink>
              <FooterLink href="#privacy">Privacy</FooterLink>
              <FooterLink href="#cookies">Cookies</FooterLink>
              <FooterLink href="#security">Security</FooterLink>
              <FooterLink href="#compliance">Compliance</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} GeoInsight. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2 md:mt-0">
            Made with precision and intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
  <a 
    href="#" 
    className="w-8 h-8 rounded-full flex items-center justify-center bg-muted hover:bg-primary/10 text-foreground/80 hover:text-primary transition-colors"
  >
    {icon}
  </a>
);

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li>
    <a 
      href={href} 
      className="text-foreground/70 hover:text-primary transition-colors text-sm"
    >
      {children}
    </a>
  </li>
);

export default Footer;
