
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  return (
    <nav className="relative w-full z-20 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container flex items-center justify-between h-16 mx-auto px-4 md:px-6">
        <Link to="/" className="flex items-center">
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">VisaEase</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors font-medium">Home</Link>
          <Link to="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Countries</Link>
          <Link to="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Services</Link>
          <Link to="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Process</Link>
          <Link to="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">About Us</Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">Start Your Visa Journey</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
