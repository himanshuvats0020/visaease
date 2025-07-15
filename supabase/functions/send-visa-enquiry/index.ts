import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface VisaEnquiryRequest {
  nationality: string;
  destination: string;
  travelDate: string;
  name: string;
  email: string;
  phone: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const enquiryData: VisaEnquiryRequest = await req.json();
    console.log("Received visa enquiry:", enquiryData);

    // Generate unique reference ID
    const referenceId = `VE${Date.now().toString().slice(-6)}`;
    const submissionTime = new Date().toLocaleString('en-US', { 
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Send notification email to admin
    const adminEmailResponse = await resend.emails.send({
      from: "VisaEase <noreply@resend.dev>",
      to: ["official.visaease@gmail.com"],
      subject: `🚨 NEW VISA ENQUIRY - ${enquiryData.destination} | REF: ${referenceId}`,
      html: `
        <div style="max-width: 700px; margin: 0 auto; font-family: Arial, sans-serif; background-color: #f8f9fa;">
          <div style="background-color: #dc3545; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🚨 NEW VISA ENQUIRY ALERT</h1>
            <p style="margin: 5px 0 0 0; font-size: 16px; opacity: 0.9;">Immediate Action Required</p>
          </div>
          
          <div style="background-color: white; padding: 30px; border: 1px solid #dee2e6; border-top: none;">
            <div style="background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin-bottom: 25px;">
              <h2 style="color: #856404; margin: 0 0 5px 0; font-size: 20px;">Reference ID: ${referenceId}</h2>
              <p style="color: #856404; margin: 0; font-size: 14px;">Submitted on: ${submissionTime}</p>
            </div>
            
            <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #007bff;">
              <h3 style="color: #0056b3; margin-top: 0; font-size: 18px;">👤 CLIENT CONTACT DETAILS</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #dee2e6; font-weight: bold; color: #495057; width: 30%;">Full Name:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #dee2e6; color: #212529;">${enquiryData.name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #dee2e6; font-weight: bold; color: #495057;">Email:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #dee2e6;">
                    <a href="mailto:${enquiryData.email}" style="color: #007bff; text-decoration: none; font-weight: 500;">${enquiryData.email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #495057;">Phone:</td>
                  <td style="padding: 8px 0;">
                    <a href="tel:${enquiryData.phone}" style="color: #28a745; text-decoration: none; font-weight: 500; font-size: 16px;">${enquiryData.phone}</a>
                  </td>
                </tr>
              </table>
            </div>
            
            <div style="background-color: #e8f4fd; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0dcaf0;">
              <h3 style="color: #055160; margin-top: 0; font-size: 18px;">✈️ TRAVEL REQUIREMENTS</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #b8daff; font-weight: bold; color: #055160; width: 30%;">Nationality:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #b8daff; color: #0a58ca; font-weight: 500;">${enquiryData.nationality}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #b8daff; font-weight: bold; color: #055160;">Destination:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #b8daff; color: #0a58ca; font-weight: 500; font-size: 16px;">${enquiryData.destination}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #055160;">Travel Date:</td>
                  <td style="padding: 8px 0; color: #0a58ca; font-weight: 500;">${enquiryData.travelDate}</td>
                </tr>
              </table>
            </div>
            
            <div style="background-color: #d1ecf1; border: 1px solid #bee5eb; border-radius: 8px; padding: 20px; margin: 25px 0; text-align: center;">
              <h3 style="color: #0c5460; margin-top: 0;">⚡ QUICK ACTIONS</h3>
              <div style="margin: 15px 0;">
                <a href="mailto:${enquiryData.email}?subject=RE: Your ${enquiryData.destination} Visa Enquiry - ${referenceId}&body=Dear ${enquiryData.name},%0D%0A%0D%0AThank you for your visa enquiry for ${enquiryData.destination}. I'm writing to provide you with a personalized quote and next steps.%0D%0A%0D%0AReference ID: ${referenceId}%0D%0A%0D%0ABest regards,%0D%0AVisaEase Team" 
                   style="background-color: #007bff; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; margin: 5px; display: inline-block; font-weight: bold;">
                  📧 Reply to Client
                </a>
                <a href="tel:${enquiryData.phone}" 
                   style="background-color: #28a745; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; margin: 5px; display: inline-block; font-weight: bold;">
                  📞 Call Client
                </a>
              </div>
            </div>
            
            <div style="background-color: #fff2cc; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0;">
              <h4 style="color: #856404; margin-top: 0;">⏰ ACTION REQUIRED</h4>
              <p style="color: #856404; margin: 0; font-weight: 500;">
                Client is expecting a response within 24 hours. Please contact them promptly to provide the best visa assistance and convert this lead.
              </p>
            </div>
          </div>
          
          <div style="background-color: #f8f9fa; text-align: center; padding: 20px; border-radius: 0 0 8px 8px; border-top: 1px solid #dee2e6;">
            <p style="color: #6c757d; font-size: 14px; margin: 0;">
              Generated by VisaEase CRM System • ${submissionTime}
            </p>
            <p style="color: #6c757d; font-size: 12px; margin: 5px 0 0 0;">
              This notification was sent to official.visaease@gmail.com
            </p>
          </div>
        </div>
      `,
    });

    console.log("Admin email sent:", adminEmailResponse);

    // Send confirmation email to customer
    const customerEmailResponse = await resend.emails.send({
      from: "VisaEase <noreply@resend.dev>",
      to: [enquiryData.email],
      subject: "Your Visa Enquiry Received - VisaEase",
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="text-align: center; padding: 20px 0; background-color: #3182ce; color: white; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 28px;">VisaEase</h1>
            <p style="margin: 5px 0 0 0; font-size: 16px;">Your Trusted Visa Partner</p>
          </div>
          
          <div style="padding: 30px; background-color: #ffffff; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
            <h2 style="color: #1a365d; margin-top: 0;">Thank You for Your Enquiry!</h2>
            
            <p style="color: #4a5568; line-height: 1.6;">
              Dear ${enquiryData.name},
            </p>
            
            <p style="color: #4a5568; line-height: 1.6;">
              We have successfully received your visa enquiry for <strong>${enquiryData.destination}</strong>. 
              Our visa experts are already working on preparing the best quote for your travel needs.
            </p>
            
            <div style="background-color: #f0fff4; border-left: 4px solid #38a169; padding: 15px; margin: 20px 0;">
              <h3 style="color: #22543d; margin-top: 0; font-size: 18px;">What's Next?</h3>
              <ul style="color: #2f855a; margin: 0; padding-left: 20px;">
                <li>Our experts will review your requirements</li>
                <li>You'll receive a personalized quote within 24 hours</li>
                <li>We'll guide you through the entire visa process</li>
              </ul>
            </div>
            
            <div style="background-color: #f7fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h4 style="color: #2d3748; margin-top: 0;">Your Enquiry Details:</h4>
              <p style="margin: 5px 0;"><strong>Travel From:</strong> ${enquiryData.nationality}</p>
              <p style="margin: 5px 0;"><strong>Travel To:</strong> ${enquiryData.destination}</p>
              <p style="margin: 5px 0;"><strong>Travel Date:</strong> ${enquiryData.travelDate}</p>
              <p style="margin: 5px 0;"><strong>Reference ID:</strong> ${referenceId}</p>
            </div>
            
            <div style="background-color: #edf2f7; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
              <h4 style="color: #2d3748; margin-top: 0;">Why Choose VisaEase?</h4>
              <div style="display: flex; justify-content: space-around; flex-wrap: wrap;">
                <div style="margin: 10px;">
                  <p style="font-weight: bold; color: #3182ce; margin: 0;">✓ Cheapest Rates</p>
                  <p style="font-size: 14px; color: #4a5568; margin: 5px 0 0 0;">Best prices guaranteed</p>
                </div>
                <div style="margin: 10px;">
                  <p style="font-weight: bold; color: #3182ce; margin: 0;">✓ 99.9% Success</p>
                  <p style="font-size: 14px; color: #4a5568; margin: 5px 0 0 0;">Highest approval rate</p>
                </div>
                <div style="margin: 10px;">
                  <p style="font-weight: bold; color: #3182ce; margin: 0;">✓ Fast Processing</p>
                  <p style="font-size: 14px; color: #4a5568; margin: 5px 0 0 0;">Quick turnaround time</p>
                </div>
              </div>
            </div>
            
            <p style="color: #4a5568; line-height: 1.6;">
              If you have any immediate questions, feel free to contact us at 
              <a href="mailto:official.visaease@gmail.com" style="color: #3182ce;">official.visaease@gmail.com</a>
            </p>
            
            <p style="color: #4a5568; line-height: 1.6;">
              Best regards,<br>
              <strong>VisaEase Team</strong>
            </p>
          </div>
          
          <div style="text-align: center; padding: 20px; background-color: #f7fafc; border-radius: 0 0 8px 8px;">
            <p style="color: #718096; font-size: 14px; margin: 0;">
              This is an automated confirmation email. Please do not reply to this email.
            </p>
          </div>
        </div>
      `,
    });

    console.log("Customer confirmation email sent:", customerEmailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Emails sent successfully",
        adminEmailId: adminEmailResponse.data?.id,
        customerEmailId: customerEmailResponse.data?.id
      }), 
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-visa-enquiry function:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);