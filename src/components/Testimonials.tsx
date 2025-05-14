
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      content: "VisaEase made my Dubai visa application incredibly simple. I received my visa in just 24 hours without any hassle. Highly recommended!",
      author: "Priya Sharma",
      position: "Business Traveler, India"
    },
    {
      content: "I was worried about my USA visa application, but the team at VisaEase guided me through every step. Got my visa approved on the first try!",
      author: "Michael Chen",
      position: "Student, Singapore"
    },
    {
      content: "Their guaranteed visa service is truly reliable. When my first application was delayed, they quickly resolved the issue and I got my Schengen visa on time.",
      author: "Ahmed Hassan",
      position: "Tourist, Egypt"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Thousands of travelers have successfully obtained their visas through our services
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm">
              <div className="mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="inline-block w-5 h-5 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
