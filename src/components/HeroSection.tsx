
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import VisaQuoteForm from './VisaQuoteForm';
import { CheckCircle, Clock, Shield, DollarSign } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative modern-gradient text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                ✨ #1 Visa Success Rate in India
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Get Your Visa Approved, <span className="accent-gradient bg-clip-text text-transparent">Guaranteed</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Join 50,000+ travelers who trust us for hassle-free visa approvals with our expert guidance and unbeatable success rate.
              </p>
            </div>
            
            {/* Value Propositions */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 glass-effect rounded-lg p-4">
                <DollarSign className="w-6 h-6 text-yellow-400" />
                <div>
                  <p className="font-semibold">Cheapest Rates</p>
                  <p className="text-sm text-white/80">Best prices guaranteed</p>
                </div>
              </div>
              <div className="flex items-center gap-3 glass-effect rounded-lg p-4">
                <Clock className="w-6 h-6 text-green-400" />
                <div>
                  <p className="font-semibold">Fastest Processing</p>
                  <p className="text-sm text-white/80">24-48 hrs for most visas</p>
                </div>
              </div>
              <div className="flex items-center gap-3 glass-effect rounded-lg p-4">
                <CheckCircle className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="font-semibold">99.9% Success Rate</p>
                  <p className="text-sm text-white/80">Industry-leading approval</p>
                </div>
              </div>
              <div className="flex items-center gap-3 glass-effect rounded-lg p-4">
                <Shield className="w-6 h-6 text-purple-400" />
                <div>
                  <p className="font-semibold">100% Secure</p>
                  <p className="text-sm text-white/80">Your data is protected</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8">
                Start Your Journey
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8">
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 lg:pl-8">
            <VisaQuoteForm />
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
