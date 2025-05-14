
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "What is the guarantee on visa approval?",
      answer: "We offer a 100% service fee refund if your visa application is rejected. Our high success rate comes from our expert team that ensures all applications meet the specific requirements of each country."
    },
    {
      question: "How long does it take to process a visa?",
      answer: "Processing times vary by destination and visa type. Some visas like Dubai tourist visas can be processed in 24-48 hours, while others might take 5-15 business days. You can see the estimated processing time for each visa on its respective page."
    },
    {
      question: "What documents are required for a visa application?",
      answer: "Required documents vary by destination and visa type. Generally, you'll need a valid passport, photographs, proof of travel insurance, flight itinerary, hotel bookings, and financial statements. We provide a detailed checklist for each visa type."
    },
    {
      question: "Can you expedite my visa application?",
      answer: "Yes, we offer expedited processing for most visa types at an additional fee. This can reduce the processing time by 50% or more depending on the destination country."
    },
    {
      question: "What happens if my visa is delayed?",
      answer: "If your visa processing is delayed beyond the guaranteed timeframe, we'll either expedite it at no extra cost or provide a complete refund of our service fee if the delay affects your travel plans."
    }
  ];

  return (
    <section className="py-16 bg-brand-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Find answers to common questions about our visa services
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="bg-white rounded-lg shadow-sm">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="px-6 hover:no-underline hover:text-brand-blue">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
