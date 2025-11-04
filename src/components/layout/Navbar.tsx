
import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all-300 py-4 ${
        isScrolled ? 'glass-card backdrop-blur-md bg-white/10 shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Globe className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-gradient">GeoInsight</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-8">
              <NavItem href="#features" label="Features" />
              <NavItem to="/dashboard" label="Dashboard" />
              <NavItem href="#pricing" label="Pricing" />
              <NavItem to="/about" label="About" />
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild className="text-foreground hover:text-primary transition-colors">
                <Link to="/sign-in">Sign In</Link>
              </Button>
              <Button asChild className="bg-gradient-blue text-white hover:shadow-md">
                <Link to="/get-started">Get Started</Link>
              </Button>
            </div>
          </div>
          
          <button className="md:hidden" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-card border-t border-white/10 mt-4 animate-fade-in-up">
          <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
            <MobileNavItem href="#features" label="Features" onClick={toggleMobileMenu} />
            <MobileNavItem to="/dashboard" label="Dashboard" onClick={toggleMobileMenu} />
            <MobileNavItem href="#pricing" label="Pricing" onClick={toggleMobileMenu} />
            <MobileNavItem to="/about" label="About" onClick={toggleMobileMenu} />
            
            <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
              <Button variant="outline" asChild className="w-full justify-center">
                <Link to="/sign-in" onClick={toggleMobileMenu}>Sign In</Link>
              </Button>
              <Button asChild className="w-full justify-center bg-gradient-blue text-white">
                <Link to="/get-started" onClick={toggleMobileMenu}>Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

interface NavItemProps {
  href?: string;
  to?: string;
  label: string;
}

const NavItem = ({ href, to, label }: NavItemProps) => {
  if (to) {
    return (
      <Link
        to={to}
        className="font-medium text-foreground/80 hover:text-primary transition-colors relative group"
      >
        {label}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
      </Link>
    );
  }
  
  return (
    <a
      href={href}
      className="font-medium text-foreground/80 hover:text-primary transition-colors relative group"
    >
      {label}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
    </a>
  );
};

interface MobileNavItemProps {
  href?: string;
  to?: string;
  label: string;
  onClick: () => void;
}

const MobileNavItem = ({ href, to, label, onClick }: MobileNavItemProps) => {
  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className="py-3 font-medium text-foreground/80 hover:text-primary transition-colors"
      >
        {label}
      </Link>
    );
  }
  
  return (
    <a
      href={href}
      onClick={onClick}
      className="py-3 font-medium text-foreground/80 hover:text-primary transition-colors"
    >
      {label}
    </a>
  );
};

export default Navbar;
