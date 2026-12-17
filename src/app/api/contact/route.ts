
import { NextResponse } from "next/server";
import { siteConfig } from "@/data/siteData";

export const runtime = "nodejs";

const BUSINESS_EMAILS = (
  process.env.CONTACT_RECIPIENTS || siteConfig.emails.join(",")
)
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

// Keep uploads below Vercel's default request-body limit.
const MAX_FILE_SIZE = 3 * 1024 * 1024;

const ALLOWED_EXTENSIONS = [
  ".pdf", ".ai", ".psd", ".indd",
  ".png", ".jpg", ".jpeg", ".doc", ".docx",
];

export async function POST(request: Request) {
  try {
    const form = await request.formData();

    const getField = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value.trim() : "";
    };

    const name = getField("name");
    const phone = getField("phone");
    const email = getField("email");
    const message = getField("message");
    const service = getField("service");
    const quantity = getField("quantity");
    const requirements = getField("requirements");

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

    const resendKey = process.env.RESEND_API_KEY;

    if (!resendKey) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    // Process optional uploaded file.
    const uploadedFile = form.get("file");
    const attachments: {
      filename: string;
      content: string;
      content_type: string;
    }[] = [];

    if (uploadedFile instanceof File && uploadedFile.size > 0) {
      if (uploadedFile.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: "File must be smaller than 3 MB." },
          { status: 413 }
        );
      }

      const extension =
        "." + (uploadedFile.name.split(".").pop() || "").toLowerCase();

      if (!ALLOWED_EXTENSIONS.includes(extension)) {
        return NextResponse.json(
          { error: "Unsupported file type." },
          { status: 400 }
        );
      }

      const buffer = Buffer.from(await uploadedFile.arrayBuffer());

      attachments.push({
        filename: uploadedFile.name.replace(/[^\w.\-() ]/g, "_"),
        content: buffer.toString("base64"),
        content_type:
          uploadedFile.type || "application/octet-stream",
      });
    }

    const emailPayload: Record<string, unknown> = {
      from:
        process.env.EMAIL_FROM ||
        "Guruji Prints <quotes@send.gurujiprints.bond>",
      to: BUSINESS_EMAILS,
      reply_to: email,
      subject,
      text: emailBody,
    };

    if (attachments.length > 0) {
      emailPayload.attachments = attachments;
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    if (!res.ok) {
      const providerError = await res.text();
      console.error("Resend error:", providerError);

      return NextResponse.json(
        { error: "Could not send your request. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been sent successfully!",
    });

  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
