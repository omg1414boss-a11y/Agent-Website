# AI Social Media Content Agent Landing Page

A modern, fully responsive landing page for an AI-powered social media content creation and scheduling platform.

## 🎯 Features Implemented

### ✅ Hero Section
- Stunning gradient background with animated waves
- Compelling headline: "Your AI Social Media Manager That Never Sleeps"
- Dual CTA buttons (Start Creating, Watch Demo)
- Trust indicators (No Credit Card, 14-Day Free Trial, Cancel Anytime)

### ✅ Features Section
- Three main feature cards with icons:
  - Content Creation (AI-powered copywriting)
  - Smart Scheduling (Optimal timing)
  - Content Repurposing (Multi-format transformation)
- Hover effects and visual hierarchy

### ✅ How It Works Section
- 3-step process with numbered cards
- Clear explanations for each step
- Visual icons for each stage

### ✅ Key Features Grid
- 8 feature boxes with icons
- Multi-platform support, analytics, brand voice learning, etc.
- Responsive grid layout

### ✅ Benefits Section
- Statistical highlights with large numbers
- 10+ Hours Saved Per Week
- 3x More Content Output
- 45% Engagement Increase

### ✅ Dynamic Pricing Section
- Interactive pricing calculator with filters:
  - Content Volume (Basic/Standard/Unlimited)
  - Platforms (1-2/3-5/All)
  - Features (Core/Advanced/Enterprise)
- Monthly/Annual billing toggle with 20% discount
- Three pricing tiers:
  - Starter Agent ($29-35/month)
  - Growth Agent ($79-95/month) - Most Popular
  - Enterprise Agent ($199-239/month)
- Real-time price calculation based on filters

### ✅ Use Cases Section
- Target audience cards (Solo Entrepreneurs, Small Businesses, Agencies, Creators)
- Relevant descriptions for each segment

### ✅ Social Proof Section
- Three testimonial cards with:
  - Star ratings
  - User quotes
  - Name, title, company

### ✅ FAQ Section
- Accordion-style expandable questions
- 6 key questions covering:
  - Setup time
  - Platform support
  - Content quality
  - Cancellation policy
  - Data security
  - Free trial details

### ✅ Final CTA Section
- Strong closing headline
- Dual CTA buttons
- Money-back guarantee messaging

### ✅ Footer
- Company info and logo
- Quick links (Product, Company, Legal)
- Social media links
- Copyright notice

### ✅ Navigation
- Sticky navigation bar with logo
- Desktop menu with smooth scroll links
- Mobile-responsive hamburger menu
- Sign In and Get Started buttons

## 🎨 Design Features

- **Modern Aesthetic**: Apple Minimalist design style with professional vibrancy
- **Responsive Design**: Mobile-first approach, works flawlessly on all devices
- **Custom Assets**: 
  - AI-generated logo (blue-to-purple gradient robot head)
  - Hero background (flowing gradient waves)
- **Smooth Animations**: Hover effects, transitions, and interactive elements
- **Color Scheme**: Professional blue and purple gradients with white accents
- **Typography**: Clear hierarchy with bold headlines and readable body text
- **Icons**: Lucide React icons throughout for visual consistency

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React hooks (useState)

## 📁 Project Structure

```
ai-social-agent/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   ├── globals.css         # Global styles
│   └── favicon.ico
├── components/
│   └── ui/                 # shadcn/ui components
├── public/
│   └── images/
│       ├── logo.png        # AI-generated logo
│       └── hero-bg.png     # Hero background
├── lib/
│   └── utils.ts            # Utility functions
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- npm or bun package manager

### Installation

```bash
# Navigate to project directory
cd ai-social-agent

# Install dependencies (already done)
npm install
# or
bun install

# Start development server
npm run dev
# or
bun dev
```

The site will be available at `http://localhost:3000`

## 📝 Environment Variables

Create a `.env.local` file (already configured):
```bash
# No external API keys required for this landing page
# Add as needed for future integrations
```

## 🎯 Key Sections Breakdown

### Pricing Calculator
The pricing section includes dynamic filtering:
- Adjust content volume, platforms, and features
- Prices update in real-time
- Toggle between monthly and annual billing
- Annual billing shows 20% discount

### Interactive Elements
- Smooth scroll navigation
- Hover effects on cards and buttons
- Mobile menu toggle
- Accordion FAQ section
- Pricing filter controls

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

All sections are optimized for each breakpoint.

## ✨ SEO & Metadata

- Comprehensive metadata in `layout.tsx`
- Open Graph tags for social sharing
- Twitter Card configuration
- Semantic HTML structure
- Proper heading hierarchy

## 🔒 Security & Best Practices

- No sensitive data stored
- Environment variables for configuration
- Secure external links
- Accessible form inputs
- WCAG compliant color contrast

## 📊 Performance

- Optimized images with Next.js Image component
- Lazy loading for images
- Minimal CSS bundle
- Fast page load times
- Turbopack for development

## 🎨 Customization

### Colors
Edit Tailwind classes in `page.tsx`:
- Primary: `bg-blue-600`, `text-blue-600`
- Secondary: `bg-purple-600`, `text-purple-600`
- Accent: `bg-pink-600`, `text-pink-600`

### Content
Update text directly in component sections:
- Headlines in `<h1>`, `<h2>`, `<h3>` tags
- Descriptions in `<p>` tags
- Feature lists in Card components

### Images
Replace images in `/public/images/`:
- `logo.png` - Company logo
- `hero-bg.png` - Hero section background

## 📄 License

This project is provided as-is for the AI Social Media Content Agent landing page.

## 🤝 Support

For questions or modifications, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)

---

**Built with ❤️ using Next.js, shadcn/ui, and Tailwind CSS**
