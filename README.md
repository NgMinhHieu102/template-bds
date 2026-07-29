# Boomerang Landing Page

Full-viewport marketing landing page for **Boomerang** - a conversational AI platform for financial institutions.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Lucide React (ArrowRight icon)

## Features

- **Boomerang Video Background**: Advanced video capture and ping-pong playback using canvas
- **Custom Fonts**: P22 Mackinac W01 Book (serif) + Inter (sans-serif)
- **Responsive Design**: Mobile-first approach with breakpoint-specific styling
- **Smooth Interactions**: Subtle hover effects and transitions (200ms)

## Installation & Setup

Since npm is experiencing disk space issues, you can install dependencies manually:

```bash
cd boomerang-landing

# If you have disk space, try:
npm install

# Or install dependencies one by one:
npm install react react-dom
npm install -D @types/react @types/react-dom
npm install -D vite @vitejs/plugin-react
npm install -D typescript
npm install -D tailwindcss postcss autoprefixer
npm install lucide-react
```

## Development

```bash
npm run dev
```

Open your browser to `http://localhost:5173`

## Build

```bash
npm run build
```

## Key Implementation Details

### Boomerang Video Playback
- Captures video frames to canvas during first playback
- Implements ping-pong loop (forward → reverse) at 30fps
- Max capture width: 960px for performance
- Uses `requestVideoFrameCallback` when available

### Design System
- Primary color: `#191919`
- Background: `#FFFFFF`
- Accent gray: `#F4F3F3`
- Glass panel: `white/90` with backdrop blur

### Typography
- Display (Mackinac): Used for headlines
- UI (Inter): Used for body text and interface elements

## Video Source

CloudFront URL: `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_090628_7052d8a6-a094-4341-a4a2-ad58493a67a9.mp4`
