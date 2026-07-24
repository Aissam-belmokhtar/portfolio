# 📬 Contact Form Backend Guide

This guide explains exactly how the contact form backend works and how to set it up.

---

## 🏗 Architecture Overview

```
┌─────────────────┐     POST /api/contact     ┌─────────────────┐
│   Contact Form  │ ────────────────────────→ │   API Route     │
│  (React/Next.js)│    {name, email, message} │  (Server-side)  │
└─────────────────┘                           └────────┬────────┘
                                                      │
                              ┌───────────────────────┼───────────────────────┐
                              │                       │                       │
                              ▼                       ▼                       ▼
                        ┌─────────┐           ┌──────────┐          ┌──────────┐
                        │  Zod    │           │  Rate    │          │ Nodemailer│
                        │Validate │           │  Limiter │          │   SMTP    │
                        └─────────┘           └──────────┘          └──────────┘
```

**Flow:**
1. User fills form → clicks "Send Message"
2. Frontend sends `POST` request to `/api/contact` with JSON body
3. API Route extracts client IP → checks rate limit (5/hour)
4. Zod validates the data (name length, email format, message size)
5. If valid → Nodemailer sends email via SMTP
6. Returns JSON response → frontend shows success/error

---

## 📁 Backend Files

| File | Purpose |
|------|---------|
| `app/api/contact/route.ts` | API endpoint handler (POST + GET) |
| `app/lib/validation.ts` | Zod schema for input validation |
| `app/lib/rate-limiter.ts` | In-memory rate limiting (5 req/hour per IP) |
| `app/lib/email.ts` | Nodemailer SMTP email sender |
| `app/types/api.ts` | TypeScript interfaces for API |
| `.env.local` | Your secrets (email credentials) |

---

## 🔐 Step 1: Configure Environment Variables

### For Gmail (Recommended for beginners)

1. **Go to Google Account → Security → 2-Step Verification** (must be ON)
2. **Go to App Passwords** → Select "Mail" → Select "Other" → Name it "Portfolio"
3. **Copy the 16-character password** (looks like: `abcd efgh ijkl mnop`)

4. **Edit `.env.local`:**

```env
TO_EMAIL=your-email@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=abcd efgh ijkl mnop   # ← Your App Password (no spaces)
RATE_LIMIT=5
```

> ⚠️ **NEVER use your regular Gmail password!** Always use an App Password.

### For Outlook/Hotmail

```env
TO_EMAIL=your-email@outlook.com
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
RATE_LIMIT=5
```

### For Custom Domain (e.g., Zoho, Namecheap)

```env
TO_EMAIL=you@yourdomain.com
SMTP_HOST=smtp.zoho.com
SMTP_PORT=587
SMTP_USER=you@yourdomain.com
SMTP_PASS=your-password
RATE_LIMIT=5
```

---

## 🚀 Step 2: Install & Run

```bash
# Install new dependencies (nodemailer + zod)
npm install

# Run dev server
npm run dev

# Test the API directly
curl -X GET http://localhost:3000/api/contact
# Should return: {"success":true,"message":"Contact API is running"}
```

---

## 🧪 Step 3: Test the Contact Form

1. Open `http://localhost:3000`
2. Scroll to Contact section
3. Fill the form → click "Send Message"
4. Check your email inbox!

### What happens on errors:

| Scenario | Frontend Shows |
|----------|---------------|
| Name too short | Red border + "Name must be at least 2 characters" |
| Invalid email | Red border + "Please enter a valid email address" |
| Message too short | Red border + "Message must be at least 10 characters" |
| Too many submissions | "Too many messages sent. Please try again in an hour." |
| SMTP fails | "Failed to send message. Please try again later." |

---

## 🔒 Security Features

### 1. Input Validation (Zod)
```typescript
contactSchema = z.object({
  name: z.string().min(2).max(100).regex(/^[a-zA-Z\s'-]+$/),
  email: z.string().email().max(254),
  message: z.string().min(10).max(5000),
});
```
- **Prevents XSS**: No HTML allowed in name field
- **Prevents injection**: Strict regex on name
- **Size limits**: Prevents abuse (5KB max message)

### 2. Rate Limiting
```typescript
// 5 submissions per IP per hour
const RATE_LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
```
- **IP-based tracking**: Uses `x-forwarded-for` header
- **In-memory store**: Resets on server restart
- **Production tip**: Replace with Redis for multi-server setups

### 3. Environment Variables
- `.env.local` is **gitignored** — never committed
- `.env.example` shows the template without real values
- Server-side only: Frontend can't access these

### 4. SMTP Security
```typescript
tls: { rejectUnauthorized: true }  // Reject invalid certificates
```
- Enforces TLS encryption
- Prevents man-in-the-middle attacks

---

## 📧 The Email You Receive

When someone submits the form, you get a beautifully formatted email:

```
From: Portfolio Contact <your-email@gmail.com>
To: your-email@gmail.com
Reply-To: sender@their-email.com
Subject: 📬 New Message from John Doe — Portfolio Contact

[Dark-themed HTML email with their name, email, and message]
```

**Key feature:** The `Reply-To` header is set to the sender's email, so you can just hit "Reply" in Gmail/Outlook to respond directly to them!

---

## 🌍 Deployment Notes

### Vercel (Recommended)
```bash
# Add environment variables in Vercel Dashboard:
# Project Settings → Environment Variables

# Or use CLI:
vercel env add TO_EMAIL
vercel env add SMTP_HOST
vercel env add SMTP_PORT
vercel env add SMTP_USER
vercel env add SMTP_PASS
vercel env add RATE_LIMIT
```

### Netlify
```bash
# Add in Site Settings → Environment Variables
# Or in netlify.toml:
[build.environment]
  TO_EMAIL = "your-email@gmail.com"
  SMTP_HOST = "smtp.gmail.com"
  # ... etc
```

### Important: Static Export Limitation

If you're using `output: 'export'` (static HTML), **API Routes won't work** because there's no server!

**Solutions:**

1. **Remove static export** (recommended):
   ```js
   // next.config.js
   const nextConfig = {
     // Remove: output: 'export'
     // Remove: distDir: 'dist'
   };
   ```
   Then deploy to Vercel/Netlify with serverless functions.

2. **Use a separate backend**:
   - Deploy API to Vercel/Railway/Render
   - Point frontend form to that URL

3. **Use a form backend service**:
   - Formspree: `action="https://formspree.io/f/YOUR_ID"`
   - Getform, Web3Forms, etc.

---

## 🛠 Troubleshooting

### "Failed to send message"

1. **Check .env.local exists** in project root
2. **Verify Gmail App Password** (not regular password)
3. **Check SMTP settings** match your email provider
4. **Check server logs** for detailed error

### "Too many messages sent"

- Wait 1 hour, or restart dev server (resets in-memory store)
- For testing, change `RATE_LIMIT=100` in `.env.local`

### Validation errors not showing

- Check browser console for network errors
- Verify API is running: `curl http://localhost:3000/api/contact`

### CORS errors

- Next.js API Routes handle CORS automatically in dev
- In production, add to `next.config.js`:
  ```js
  async headers() {
    return [{
      source: "/api/contact",
      headers: [
        { key: "Access-Control-Allow-Origin", value: "*" },
        { key: "Access-Control-Allow-Methods", value: "POST" },
      ],
    }];
  }
  ```

---

## 🚀 Production Improvements

| Improvement | Why | How |
|-------------|-----|-----|
| **Redis for rate limiting** | Multi-server support | Use Upstash Redis (free tier) |
| **reCAPTCHA v3** | Bot protection | Add `@google-cloud/recaptcha-enterprise` |
| **Email queue** | Handle high volume | Use BullMQ with Redis |
| **Database logging** | Track submissions | Save to PostgreSQL via Prisma |
| **Webhook notifications** | Slack/Discord alerts | Add webhook call after send |
| **Attachment support** | File uploads | Use `formidable` or `multer` |

---

## 📝 API Reference

### POST /api/contact

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello! I want to hire you for a project..."
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Message sent successfully! I'll get back to you soon."
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Please fix the errors in the form.",
  "errors": {
    "email": ["Please enter a valid email address"],
    "message": ["Message must be at least 10 characters"]
  }
}
```

**Rate Limit (429):**
```json
{
  "success": false,
  "message": "Too many messages sent. Please try again in an hour."
}
```

### GET /api/contact

**Health check:**
```json
{
  "success": true,
  "message": "Contact API is running"
}
```

---

Built with ❤️ and Node.js 🚀
