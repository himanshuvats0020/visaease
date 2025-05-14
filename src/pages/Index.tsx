
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import CountryCard from '@/components/CountryCard';
import WhyChooseUs from '@/components/WhyChooseUs';
import VisaProcess from '@/components/VisaProcess';
import Testimonials from '@/components/Testimonials';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';

// Sample data for the country cards
const countries = [
  {
    id: 'dubai',
    name: 'Dubai',
    imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹6,500',
    processingTime: '24-48 hours',
    visaType: 'Tourist'
  },
  {
    id: 'usa',
    name: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹14,999',
    processingTime: '10-15 days',
    visaType: 'Tourist'
  },
  {
    id: 'uk',
    name: 'UK',
    imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹12,500',
    processingTime: '7-10 days',
    visaType: 'Tourist'
  },
  {
    id: 'schengen',
    name: 'Schengen',
    imageUrl: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹10,999',
    processingTime: '10-15 days',
    visaType: 'Tourist'
  },
  {
    id: 'canada',
    name: 'Canada',
    imageUrl: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹13,500',
    processingTime: '10-15 days',
    visaType: 'Tourist'
  },
  {
    id: 'australia',
    name: 'Australia',
    imageUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹12,999',
    processingTime: '10-15 days',
    visaType: 'Tourist'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    imageUrl: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹6,999',
    processingTime: '3-5 days',
    visaType: 'Tourist'
  },
  {
    id: 'thailand',
    name: 'Thailand',
    imageUrl: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80',
    price: '₹5,999',
    processingTime: '3-5 days',
    visaType: 'Tourist'
  }
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <HeroSection />
        
        {/* Popular visa destinations section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Popular Visa Destinations</h2>
              <p className="max-w-2xl mx-auto text-gray-600">
                Explore our most requested visa services with guaranteed approval and fast processing
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {countries.map((country) => (
                <CountryCard
                  key={country.id}
                  id={country.id}
                  name={country.name}
                  imageUrl={country.imageUrl}
                  price={country.price}
                  processingTime={country.processingTime}
                  visaType={country.visaType}
                />
              ))}
            </div>
          </div>
        </section>
        
        <WhyChooseUs />
        <VisaProcess />
        <Testimonials />
        <FAQSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
