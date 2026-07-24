"use server";

import nodemailer from "nodemailer";
import type { ContactFormData } from "@/app/types/api";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: true,
  },
});

export async function sendContactEmail(data: ContactFormData): Promise<boolean> {
  const { name, email, message } = data;

  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to: process.env.TO_EMAIL,
    replyTo: email,
    subject: `📬 New Message from ${name}`,
    text: `
Name: ${name}
Email: ${email}

Message:
${message}

---
Sent from your portfolio contact form
    `.trim(),
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #050505; color: #e2e8f0; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08);">
        <div style="text-align: center; margin-bottom: 24px;">
          <div style="display: inline-block; padding: 8px 20px; background: rgba(6,182,212,0.1); border: 1px solid rgba(6,182,212,0.3); border-radius: 100px; color: #06b6d4; font-size: 14px; font-weight: 600;">
            📬 New Portfolio Message
          </div>
        </div>
        <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 24px; margin-bottom: 16px;">
          <p style="margin: 0 0 12px 0; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">From</p>
          <p style="margin: 0; font-size: 18px; font-weight: 600; color: #fff;">${name}</p>
          <p style="margin: 4px 0 0 0; color: #06b6d4; font-size: 14px;">${email}</p>
        </div>
        <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 24px;">
          <p style="margin: 0 0 12px 0; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Message</p>
          <p style="margin: 0; line-height: 1.7; white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</p>
        </div>
        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08); text-align: center; color: #64748b; font-size: 12px;">
          Sent from your portfolio contact form
        </div>
      </div>
    `.trim(),
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Failed to send email:", error);
    return false;
  }
}
