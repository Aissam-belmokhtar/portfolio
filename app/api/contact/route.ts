import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/app/lib/validation";
import { checkRateLimit } from "@/app/lib/rate-limiter";
import { sendContactEmail } from "@/app/lib/email";
import type { ApiResponse } from "@/app/types/api";

/**
 * POST /api/contact
 * 
 * Handles contact form submissions:
 * 1. Extracts client IP for rate limiting
 * 2. Validates input with Zod schema
 * 3. Checks rate limit (5 submissions/hour per IP)
 * 4. Sends email via Nodemailer SMTP
 * 5. Returns JSON response
 */
export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    // ─── Step 1: Rate Limiting ──────────────────────────────────────
    // Get the client's IP address from headers (works with Vercel, Netlify, etc.)
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const { allowed, remaining } = await checkRateLimit(ip);

    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many messages sent. Please try again in an hour.",
        },
        { status: 429, headers: { "X-RateLimit-Remaining": String(remaining) } }
      );
    }

    // ─── Step 2: Parse & Validate Body ─────────────────────────────
    const body = await request.json();
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      // Return specific field errors for the frontend to display
      const errors = validationResult.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          success: false,
          message: "Please fix the errors in the form.",
          errors,
        },
        { status: 400 }
      );
    }

    const { name, email, message } = validationResult.data;

    // ─── Step 3: Send Email ────────────────────────────────────────
    const emailSent = await sendContactEmail({ name, email, message });

    if (!emailSent) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to send message. Please try again later.",
        },
        { status: 500 }
      );
    }

    // ─── Step 4: Success Response ──────────────────────────────────
    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully! I'll get back to you soon.",
      },
      {
        status: 200,
        headers: {
          "X-RateLimit-Remaining": String(remaining),
        },
      }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/contact
 * 
 * Health check endpoint - returns API status
 */
export async function GET(): Promise<NextResponse<ApiResponse>> {
  return NextResponse.json({
    success: true,
    message: "Contact API is running",
  });
}
