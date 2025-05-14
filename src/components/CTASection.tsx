
import React from 'react';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-brand-blue to-blue-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Start Your Visa Application?</h2>
        <p className="max-w-2xl mx-auto mb-8 text-blue-100">
          Join thousands of travelers who have successfully obtained their visas through our guaranteed service.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-white text-brand-blue hover:bg-brand-lightBlue hover:text-brand-blue">Apply for Visa Now</Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10">
            Contact Support
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
