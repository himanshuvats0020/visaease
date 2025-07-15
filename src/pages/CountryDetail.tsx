
import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

// Sample visa details
const visaDetails = {
  dubai: {
    name: 'Dubai',
    title: 'Dubai Visa Information',
    images: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
      'https://images.unsplash.com/photo-1577240534224-8f80ad17d909?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80',
      'https://images.unsplash.com/photo-1582672119347-e1e0d61bf377?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80'
    ],
    types: [
      { 
        name: 'Tourist Visa',
        price: '₹6,500',
        processingTime: '24-48 hours',
        validity: '30 days',
        entry: 'Single',
        description: 'Ideal for short vacations and tourism purposes in Dubai.'
      },
      { 
        name: 'Business Visa',
        price: '₹8,500',
        processingTime: '3-5 days',
        validity: '90 days',
        entry: 'Multiple',
        description: 'Perfect for business meetings and professional visits to Dubai.'
      }
    ],
    documents: [
      'Valid passport with minimum 6 months validity',
      'Recent passport size photographs with white background',
      'Confirmed return flight tickets',
      'Hotel booking confirmations',
      'Bank statements for the last 3 months',
      'Travel insurance'
    ],
    process: [
      {
        title: 'Submit Application',
        description: 'Fill out the online application form with your details and upload the required documents.'
      },
      {
        title: 'Document Verification',
        description: 'Our expert team verifies your documents to ensure they meet all requirements.'
      },
      {
        title: 'Application Submission',
        description: 'We submit your application to the Dubai immigration authorities.'
      },
      {
        title: 'Visa Processing',
        description: 'Your application is processed by the Dubai immigration department.'
      },
      {
        title: 'Visa Delivery',
        description: 'Once approved, your e-visa is delivered to your email.'
      }
    ],
    faqs: [
      {
        question: 'How long does it take to get a Dubai visa?',
        answer: 'Tourist visas are typically processed within 24-48 hours, while business visas may take 3-5 business days.'
      },
      {
        question: 'Can I extend my Dubai tourist visa?',
        answer: 'Yes, you can extend a 30-day tourist visa for an additional 30 days by paying an extension fee before your current visa expires.'
      },
      {
        question: 'Do I need travel insurance for a Dubai visa?',
        answer: 'While not mandatory, we highly recommend having travel insurance that covers medical emergencies during your stay in Dubai.'
      },
      {
        question: 'What is the validity period of a Dubai visa?',
        answer: 'Tourist visas are valid for 30 days, while business visas are typically valid for 90 days from the date of issue.'
      }
    ]
  },
  // Add more countries with their visa details as needed
};

const CountryDetail = () => {
  const { id } = useParams<{ id: string }>();
  const visa = visaDetails[id as keyof typeof visaDetails] || visaDetails.dubai;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero section with country images slider */}
        <div className="bg-brand-gray">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Left: Image slider */}
              <div className="w-full md:w-1/2">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <img 
                    src={visa.images[0]} 
                    alt={`${visa.name} visa`} 
                    className="w-full h-80 object-cover rounded-md"
                  />
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {visa.images.map((image, index) => (
                      <img 
                        key={index}
                        src={image} 
                        alt={`${visa.name} ${index + 1}`} 
                        className="w-full h-24 object-cover rounded-md cursor-pointer border-2 border-transparent hover:border-brand-blue"
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Right: Visa info */}
              <div className="w-full md:w-1/2">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h1 className="text-2xl font-bold mb-6 border-b pb-4">{visa.title}</h1>
                  
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-lightBlue p-2 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Visa Type</p>
                        <p className="font-medium">E-Visa</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-lightBlue p-2 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Length of Stay</p>
                        <p className="font-medium">{visa.types[0].validity}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-lightBlue p-2 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Validity</p>
                        <p className="font-medium">{visa.types[0].validity}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="bg-brand-lightBlue p-2 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Entry</p>
                        <p className="font-medium">{visa.types[0].entry}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-primary text-primary-foreground rounded-lg p-6 mb-6">
                    <div className="flex justify-center items-center gap-2 mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-lg font-medium">Visa guaranteed on</span>
                    </div>
                    <div className="text-center text-xl font-bold">16 May 2025 at 04:36 PM</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>Government fee</span>
                      </div>
                      <div className="font-semibold">₹6,500 × 1</div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-brand-blue font-medium">VisaEase Fees</span>
                      </div>
                      <div><span className="line-through text-gray-400 mr-2">₹500</span> <span className="font-medium text-green-600">₹0 for now</span></div>
                    </div>
                    
                    <div className="text-sm text-gray-500 bg-blue-50 p-3 rounded-md">
                      You pay ₹500 only when we deliver your visa on time
                    </div>
                    
                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="font-semibold text-lg">Total Amount</div>
                      <div className="font-bold text-xl">₹6,500</div>
                    </div>
                    
                    <Button className="w-full bg-brand-yellow hover:bg-brand-yellow/90 text-black">Start Application</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Tab content */}
        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              <TabsTrigger value="details">Visa Details</TabsTrigger>
              <TabsTrigger value="documents">Required Documents</TabsTrigger>
              <TabsTrigger value="process">How It Works</TabsTrigger>
              <TabsTrigger value="faqs">FAQs</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-2xl font-bold mb-6">{visa.name} Visa Types</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {visa.types.map((type, index) => (
                  <div key={index} className="border rounded-lg p-6 hover:border-brand-blue">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-semibold">{type.name}</h3>
                      <Badge>{type.entry} Entry</Badge>
                    </div>
                    <p className="text-gray-600 mb-4">{type.description}</p>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Processing Time:</span>
                        <span className="font-medium">{type.processingTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Validity:</span>
                        <span className="font-medium">{type.validity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Price:</span>
                        <span className="font-medium text-brand-blue">{type.price}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-6">Apply Now</Button>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="documents" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Required Documents for {visa.name} Visa</h2>
              
              <div className="space-y-4">
                {visa.documents.map((document, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-brand-lightBlue p-1 rounded-full">
                      <Check className="h-5 w-5 text-brand-blue" />
                    </div>
                    <div className="text-gray-700">{document}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <div className="flex items-start gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Important Note</h4>
                    <p className="text-gray-600">All documents must be in English or accompanied by certified translations. Scanned copies should be clear and in color. Our document team will verify all submissions and guide you if any corrections are needed.</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="process" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-2xl font-bold mb-6">How {visa.name} Visa Process Works</h2>
              
              <div className="space-y-8">
                {visa.process.map((step, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="relative">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-brand-blue text-white font-bold">
                        {index + 1}
                      </div>
                      {index < visa.process.length - 1 && (
                        <div className="absolute top-10 bottom-0 left-5 w-0.5 bg-brand-blue"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="faqs" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions about {visa.name} Visa</h2>
              
              <div className="space-y-6">
                {visa.faqs.map((faq, index) => (
                  <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                    <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="reviews" className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
              
              <div className="flex items-center mb-8">
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-6 h-6 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                    ))}
                    <span className="text-xl font-bold ml-2">4.9/5</span>
                  </div>
                  <p className="text-gray-500">Based on 1,256 verified reviews</p>
                </div>
                <Button>Write a Review</Button>
              </div>
              
              <div className="space-y-8">
                {[...Array(3)].map((_, index) => (
                  <div key={index} className="border-b border-gray-200 pb-8 last:border-0">
                    <div className="flex justify-between mb-2">
                      <h3 className="font-semibold">John Doe</h3>
                      <p className="text-gray-500 text-sm">2 weeks ago</p>
                    </div>
                    <div className="flex items-center mb-3">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-700">The process was incredibly smooth. Got my Dubai visa in just 24 hours as promised. The customer support was helpful throughout the process.</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-center">
                <Button variant="outline">Load More Reviews</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CountryDetail;
