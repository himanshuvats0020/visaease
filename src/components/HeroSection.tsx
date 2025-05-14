
import React from 'react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-r from-brand-blue to-blue-600 text-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="w-full md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Get Your Visa Approved, <span className="text-brand-yellow font-bold">Guaranteed</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-blue-100">
              We simplify your visa application process with our expert guidance and guaranteed approval service. Travel with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white text-brand-blue hover:bg-brand-lightBlue hover:text-brand-blue">Find Your Visa</Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">Learn More</Button>
            </div>
          </div>
          <div className="w-full md:w-1/2 md:pl-10">
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Visa Finder</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Your Nationality</label>
                  <select className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-blue text-gray-800">
                    <option value="">Select your country</option>
                    <option value="in">India</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                    <option value="ca">Canada</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Destination Country</label>
                  <select className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-blue text-gray-800">
                    <option value="">Select destination</option>
                    <option value="ae">UAE</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                    <option value="eu">European Union</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Travel Date</label>
                  <input 
                    type="date" 
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-brand-blue text-gray-800"
                  />
                </div>
                <Button className="w-full bg-brand-blue hover:bg-brand-blue/90">Check Visa Requirements</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120">
          <path fill="#ffffff" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;
