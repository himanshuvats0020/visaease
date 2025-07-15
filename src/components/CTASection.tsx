
import React from 'react';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <section className="py-20 modern-gradient text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to Start Your Visa Journey?
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed">
            Join 50,000+ travelers who chose VisaEase for hassle-free visa approvals. 
            Get the cheapest rates with the fastest processing in the market.
          </p>
          
          {/* Key benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="glass-effect rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">99.9% Success Rate</h3>
              <p className="text-white/80">Industry-leading approval guarantee</p>
            </div>
            <div className="glass-effect rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">24-48 Hour Processing</h3>
              <p className="text-white/80">Fastest visa service available</p>
            </div>
            <div className="glass-effect rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Cheapest Rates</h3>
              <p className="text-white/80">Best prices guaranteed</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold px-12 py-4 text-lg">
              Get Free Quote Now
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold px-12 py-4 text-lg">
              Call +91-9999-VISA
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
