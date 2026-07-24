# 🚀 My Portfolio

A stunning, modern portfolio built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

![Portfolio Preview](public/images/preview.png)

## ✨ Features

- 🧠 **Interactive Neural Network Hero** — Canvas API particle system that responds to mouse movement
- 🎨 **Dark Cinematic Design** — Deep space blacks with electric cyan accents and glassmorphism
- 💻 **Terminal-Style About** — CLI aesthetic showing your tech stack
- 🃏 **3D Tilt Project Cards** — Perspective transforms on hover
- ⚡ **Scroll Animations** — Framer Motion powered fade-ins and slide-ups
- 📱 **Fully Responsive** — Perfect on mobile, tablet, and desktop
- 🔍 **SEO Optimized** — Meta tags, Open Graph, and structured data
- 🚀 **Static Export** — Deploy anywhere (Vercel, Netlify, GitHub Pages)

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Inter + JetBrains Mono |

## 📁 Project Structure

```
my-portfolio/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── NeuralCanvas.tsx
│   │   ├── Navbar.tsx
│   │   ├── SectionLabel.tsx
│   │   ├── SkillCard.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Terminal.tsx
│   │   ├── ScrollIndicator.tsx
│   │   └── GridBackground.tsx
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── FooterSection.tsx
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page
│   └── globals.css          # Global styles
├── public/                  # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to the project:**
   ```bash
   cd my-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)**

### Build for Production

```bash
npm run build
```

This generates a static export in the `dist/` folder, ready for deployment.

## 📝 Customization Guide

### 1. Personal Info

Edit these files to add your personal details:

- **`app/layout.tsx`** — Update metadata (title, description, author)
- **`app/sections/HeroSection.tsx`** — Update headline and bio
- **`app/sections/AboutSection.tsx`** — Update about text
- **`app/sections/ContactSection.tsx`** — Update social links and email

### 2. Projects

Edit **`app/sections/ProjectsSection.tsx`** and replace the `projects` array:

```typescript
const projects: Project[] = [
  {
    id: "your-project",
    title: "Your Project Name",
    description: "Brief description...",
    image: "Placeholder Text", // This appears on the card
    tags: ["React", "Node.js"],
    liveUrl: "https://your-project.com",
    sourceUrl: "https://github.com/you/repo",
  },
  // Add more...
];
```

### 3. Skills

Edit **`app/sections/SkillsSection.tsx`** and modify the `skills` array.

### 4. Colors & Theme

Edit **`tailwind.config.ts`** to change the color scheme:

```typescript
colors: {
  primary: {
    DEFAULT: "#06b6d4", // Change this to your brand color
    glow: "rgba(6, 182, 212, 0.4)",
  },
}
```

### 5. Contact Form Backend

The contact form currently simulates submission. To make it functional:

**Option A: API Route (Next.js)**
Create `app/api/contact/route.ts`:

```typescript
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  // Send email using nodemailer, Resend, or SendGrid
  // Or save to database

  return NextResponse.json({ success: true });
}
```

**Option B: External Service**
Use [Formspree](https://formspree.io), [Getform](https://getform.io), or [Web3Forms](https://web3forms.com).

### 6. Images

Replace placeholder project images:
1. Add your screenshots to `public/images/`
2. Update the `image` field in projects to use actual image paths:
   ```typescript
   image: "/images/project-screenshot.png",
   ```
3. Update `ProjectCard.tsx` to render `<Image>` components instead of placeholder text.

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the `dist` folder to Netlify
```

### GitHub Pages
```bash
# Update next.config.js:
// output: 'export',
// distDir: 'dist',
// basePath: '/your-repo-name',

npm run build
# Push `dist` to gh-pages branch
```

## 📄 License

MIT — feel free to use this template for your own portfolio!

---

Built with ❤️ and a lot of coffee ☕
