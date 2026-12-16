import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message, service, quantity, requirements } =
      body;

    // Validate required fields
    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // In production, integrate with an email service like:
    // - SendGrid (sendgrid.com)
    // - Resend (resend.com)
    // - EmailJS (emailjs.com)
    // - Nodemailer with SMTP
    //
    // Example with environment variables:
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send({ ... });

    console.log("=== New Inquiry from Guruji Prints Website ===");
    console.log("Type:", service ? "Quote Request" : "Contact Form");
    console.log("Name:", name);
    console.log("Phone:", phone);
    console.log("Email:", email);
    console.log("Service:", service || "N/A");
    console.log("Quantity:", quantity || "N/A");
    console.log("Requirements:", requirements || "N/A");
    console.log("Message:", message || "N/A");
    console.log("==============================================");

    // Return success
    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for your inquiry! We will get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
