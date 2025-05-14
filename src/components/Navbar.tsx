
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  return (
    <nav className="relative w-full z-20 bg-white shadow-sm">
      <div className="container flex items-center justify-between h-16 mx-auto px-4 md:px-6">
        <Link to="/" className="flex items-center">
          <span className="text-2xl font-bold text-brand-blue">VisaEase</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-600 hover:text-brand-blue transition">Home</Link>
          <Link to="#" className="text-gray-600 hover:text-brand-blue transition">Countries</Link>
          <Link to="#" className="text-gray-600 hover:text-brand-blue transition">Services</Link>
          <Link to="#" className="text-gray-600 hover:text-brand-blue transition">Process</Link>
          <Link to="#" className="text-gray-600 hover:text-brand-blue transition">About Us</Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="outline" className="hidden md:inline-flex">Log In</Button>
          <Button className="bg-brand-blue hover:bg-brand-blue/90">Get Started</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
