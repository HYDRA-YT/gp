import { NextResponse } from "next/server";
import { siteConfig } from "@/data/siteData";

const BUSINESS_EMAILS = (process.env.CONTACT_RECIPIENTS || siteConfig.emails.join(","))
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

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

    const isQuote = Boolean(service);
    const subject = isQuote
      ? `New Quote Request from ${name}`
      : `New Contact Message from ${name}`;

    const emailBody = [
      `Type: ${isQuote ? "Quote Request" : "Contact Form"}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${service || "N/A"}`,
      `Quantity: ${quantity || "N/A"}`,
      `Requirements: ${requirements || "N/A"}`,
      `Message: ${message || "N/A"}`,
    ].join("\n");

    // In production, configure an email provider (for example Resend) with
    // RESEND_API_KEY and send this inquiry to every business address below.
    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || "Guruji Prints <onboarding@resend.dev>",
          to: BUSINESS_EMAILS,
          reply_to: email,
          subject,
          text: emailBody,
        }),
      });

      if (!res.ok) {
        const providerError = await res.text();
        console.error("Email provider error:", providerError);
        return NextResponse.json(
          {
            error:
              "Could not send your request right now. Please call or email us.",
          },
          { status: 502 }
        );
      }
    } else {
      console.log("=== New Inquiry from Guruji Prints Website ===");
      console.log("Send to:", BUSINESS_EMAILS.join(", "));
      console.log("Subject:", subject);
      console.log(emailBody);
      console.log("==============================================");
    }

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
