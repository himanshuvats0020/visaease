
import React from 'react';
import { Check, Clock, Shield, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Check className="h-10 w-10 text-brand-blue" />,
      title: 'Guaranteed Approval',
      description: 'Our high success rate ensures your visa application gets approved on time.'
    },
    {
      icon: <Clock className="h-10 w-10 text-brand-blue" />,
      title: 'Fast Processing',
      description: 'Get your visa processed in as little as 24 hours depending on the destination.'
    },
    {
      icon: <Shield className="h-10 w-10 text-brand-blue" />,
      title: '100% Refund Policy',
      description: 'If your visa gets rejected, we provide a complete refund of our service fee.'
    },
    {
      icon: <Award className="h-10 w-10 text-brand-blue" />,
      title: 'Expert Guidance',
      description: 'Our visa experts guide you through every step of the application process.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose VisaEase</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            We make the visa application process simple, reliable, and stress-free for travelers worldwide.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 bg-brand-lightBlue p-3 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
