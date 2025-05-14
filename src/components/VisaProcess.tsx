
import React from 'react';

const VisaProcess = () => {
  const steps = [
    {
      number: '01',
      title: 'Select Your Destination',
      description: 'Choose the country you want to visit and check the visa requirements.'
    },
    {
      number: '02',
      title: 'Submit Documents',
      description: 'Upload the required documents according to the visa type you need.'
    },
    {
      number: '03',
      title: 'Application Review',
      description: 'Our experts review your application to ensure everything is correct.'
    },
    {
      number: '04',
      title: 'Visa Processing',
      description: 'We submit your application to the embassy and track its progress.'
    },
    {
      number: '05',
      title: 'Receive Your Visa',
      description: 'Get your approved visa delivered to your email or doorstep.'
    }
  ];

  return (
    <section className="py-16 bg-brand-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How The Visa Process Works</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            We've simplified the visa application process into five easy steps
          </p>
        </div>
        
        <div className="relative">
          {/* Progress Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gray-200 z-0">
            <div className="h-full bg-brand-blue w-full"></div>
          </div>
          
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative z-10">
                <div className="flex flex-col items-center">
                  <div className="bg-brand-blue text-white w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl font-bold">
                    {step.number}
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm text-center h-48 flex flex-col justify-center">
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisaProcess;
