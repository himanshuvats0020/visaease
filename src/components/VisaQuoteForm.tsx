import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, User, Mail, Phone, CheckCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface FormData {
  nationality: string;
  destination: string;
  travelDate: string;
  name: string;
  email: string;
  phone: string;
}

const VisaQuoteForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    nationality: '',
    destination: '',
    travelDate: '',
    name: '',
    email: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (step === 1 && formData.nationality && formData.destination && formData.travelDate) {
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) return;
    
    setIsSubmitting(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('send-visa-enquiry', {
        body: formData
      });

      if (error) {
        console.error('Error submitting form:', error);
        toast({
          title: "Error",
          description: "Failed to submit your enquiry. Please try again.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      console.log('Form submitted successfully:', data);
      toast({
        title: "Success!",
        description: "Your visa enquiry has been submitted. Check your email for confirmation.",
      });
      
      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (error) {
      setIsSubmitting(false);
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Failed to submit your enquiry. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (isSubmitted) {
    return (
      <Card className="bg-white shadow-xl border-0 backdrop-blur-md">
        <CardContent className="p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-foreground mb-2">Request Submitted!</h3>
          <p className="text-muted-foreground mb-6">
            Our visa experts will contact you within 24 hours with the best quote for your travel needs.
          </p>
          <Badge variant="secondary" className="text-sm">
            Reference ID: VE{Date.now().toString().slice(-6)}
          </Badge>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/95 backdrop-blur-md shadow-xl border-0">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
          {step === 1 ? (
            <>
              <MapPin className="w-5 h-5 text-primary" />
              Travel Information
            </>
          ) : (
            <>
              <User className="w-5 h-5 text-primary" />
              Contact Details
            </>
          )}
        </CardTitle>
        <div className="flex gap-2 mt-4">
          <div className={`h-2 rounded-full flex-1 ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
          <div className={`h-2 rounded-full flex-1 ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {step === 1 ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="nationality" className="text-sm font-medium text-foreground">Your Nationality</Label>
              <select 
                id="nationality"
                className="w-full p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-background"
                value={formData.nationality}
                onChange={(e) => updateFormData('nationality', e.target.value)}
              >
                <option value="">Select your country</option>
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="destination" className="text-sm font-medium text-foreground">Destination Country</Label>
              <select 
                id="destination"
                className="w-full p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-background"
                value={formData.destination}
                onChange={(e) => updateFormData('destination', e.target.value)}
              >
                <option value="">Select destination</option>
                <option value="UAE">UAE</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Schengen (Europe)">Schengen (Europe)</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Singapore">Singapore</option>
                <option value="Thailand">Thailand</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="travelDate" className="text-sm font-medium text-foreground">Travel Date</Label>
              <Input 
                type="date" 
                id="travelDate"
                className="w-full p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                value={formData.travelDate}
                onChange={(e) => updateFormData('travelDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <Button 
              onClick={handleNextStep}
              disabled={!formData.nationality || !formData.destination || !formData.travelDate}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 font-medium"
              size="lg"
            >
              Continue
            </Button>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</Label>
              <Input 
                type="text" 
                id="name"
                placeholder="Enter your full name"
                className="w-full p-3"
                value={formData.name}
                onChange={(e) => updateFormData('name', e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</Label>
              <Input 
                type="email" 
                id="email"
                placeholder="Enter your email"
                className="w-full p-3"
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</Label>
              <Input 
                type="tel" 
                id="phone"
                placeholder="Enter your phone number"
                className="w-full p-3"
                value={formData.phone}
                onChange={(e) => updateFormData('phone', e.target.value)}
              />
            </div>
            
            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button 
                onClick={handleSubmit}
                disabled={!formData.name || !formData.email || !formData.phone || isSubmitting}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                size="lg"
              >
                {isSubmitting ? 'Submitting...' : 'Get Quote'}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default VisaQuoteForm;