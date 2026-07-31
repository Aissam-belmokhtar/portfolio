# 📸 Profile Image Setup

## Where to place your image

1. Add your profile photo to this folder:
   ```
   public/images/profile.jpg
   ```

2. **Recommended specs:**
   - Format: JPG or PNG
   - Size: 512x512px or larger (square aspect ratio works best)
   - Style: Professional headshot or creative portrait
   - Background: The circular crop will handle any background

## The ProfileImage component features

Your profile image will appear in two places:

### 1. Hero Section (Top of page)
- Size: 192x192px (large)
- Features:
  - Animated glowing border (cyan/purple gradient)
  - Rotating outer ring
  - Green "online" status dot
  - Hover: intensified glow effect

### 2. About Section
- Size: 256x256px (extra large)
- Same effects as hero, larger presence
- Positioned above the terminal

## Customization

To change the image path, edit:
- `app/sections/HeroSection.tsx` → `<ProfileImage src="/images/YOUR_IMAGE.jpg" ... />`
- `app/sections/AboutSection.tsx` → `<ProfileImage src="/images/YOUR_IMAGE.jpg" ... />`

## Design Effects Explained

```
┌─────────────────────────────┐
│  💫 Animated glow (blur)    │  ← Outer purple/cyan glow
│  ┌─────────────────────┐    │
│  │  🔄 Rotating ring   │    │  ← Spinning border ring
│  │  ┌─────────────┐    │    │
│  │  │  📷 Your    │    │    │
│  │  │     Image   │    │    │  ← Circular crop with border
│  │  │             │ 🟢 │    │  ← Green status dot
│  │  └─────────────┘    │    │
│  └─────────────────────┘    │
└─────────────────────────────┘
```

All effects are CSS-based (no extra libraries needed) and use your existing Tailwind theme colors.
