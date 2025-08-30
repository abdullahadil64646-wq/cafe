# CaféCraft - Artisan Coffee Website

A modern, responsive coffee shop website built with React, TypeScript, and Supabase. Features online ordering, table reservations, and a beautiful showcase of artisan coffee products.

## 🚀 Project Overview

CaféCraft is a full-stack web application for a premium coffee shop that offers:
- **Hero Landing Page** with stunning coffee imagery
- **Product Showcase** featuring curated coffee blends
- **Online Ordering System** with menu and cart functionality
- **Table Reservation System** with date/time selection
- **Authentication** via email magic links and Google OAuth
- **Admin Dashboard** for managing orders and reservations
- **Image Upload** functionality for café photos
- **Contact Information** and café location details

## 🛠 Technology Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework with custom design tokens
- **shadcn/ui** - High-quality, accessible UI components
- **React Router Dom** - Client-side routing
- **React Hook Form** - Form handling with validation
- **Lucide React** - Beautiful icon library

### Backend & Database
- **Supabase** - Backend-as-a-Service with PostgreSQL database
- **Row Level Security (RLS)** - Database-level authorization
- **Supabase Auth** - Authentication with magic links and OAuth
- **Supabase Storage** - File storage for images

### State Management & APIs
- **TanStack Query** - Server state management and caching
- **Custom React Hooks** - Reusable state logic
- **RESTful API patterns** - Clean API design

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   ├── Hero.tsx         # Landing page hero section
│   ├── Header.tsx       # Navigation header with auth
│   ├── FeaturedProducts.tsx # Product showcase
│   ├── About.tsx        # Company story section
│   ├── Contact.tsx      # Contact information
│   ├── Footer.tsx       # Site footer
│   ├── AuthButton.tsx   # Authentication controls
│   ├── OrderForm.tsx    # Online ordering form
│   ├── ReservationForm.tsx # Table booking form
│   └── CafeImageUpload.tsx # Image upload component
├── pages/               # Route components
│   ├── Index.tsx        # Home page layout
│   ├── Order.tsx        # Ordering page
│   ├── Reservation.tsx  # Reservation page
│   ├── Dashboard.tsx    # Admin dashboard
│   └── NotFound.tsx     # 404 error page
├── api/                 # API layer functions
│   ├── cafe.ts          # Café data operations
│   ├── orders.ts        # Order management
│   ├── reservations.ts  # Reservation handling
│   └── upload.ts        # File upload utilities
├── hooks/               # Custom React hooks
│   ├── supabaseauth.ts  # Authentication hook
│   ├── useCafe.ts       # Café data hook
│   └── use-mobile.tsx   # Mobile detection
├── integrations/        # Third-party integrations
│   └── supabase/        # Supabase configuration
└── lib/                 # Utility functions
    └── utils.ts         # Helper functions
```

## 🎨 Design System

The project uses a comprehensive design system with:
- **Custom Color Palette** - Coffee-themed colors (coffee-dark, coffee-medium, warm-accent, cream)
- **Semantic Tokens** - HSL color values defined in index.css
- **Responsive Design** - Mobile-first approach with Tailwind breakpoints
- **Component Variants** - Consistent button, card, and form styling
- **Typography Scale** - Harmonious text sizing and spacing

## 🗄 Database Schema

### Tables
- **orders** - Customer orders with items and status
- **reservations** - Table bookings with date/time and party size
- **cafe_images** - Uploaded café photos with metadata

### Authentication
- Uses Supabase Auth with Row Level Security
- Magic link email authentication
- Google OAuth integration
- User session management

## 🔧 Development Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account (for backend services)

### Environment Variables
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd cafecraft

# Install dependencies
npm install

# Start development server
npm run dev
```

### Development Server
- Runs on port 8080
- Hot reload enabled
- TypeScript type checking

## 📱 Features in Detail

### Landing Page
- Responsive hero section with coffee imagery
- Featured products grid with ratings and pricing
- Company story and values section
- Contact information with location details

### Authentication System
- Email magic link authentication
- Google OAuth integration
- Session persistence
- Protected routes for admin features

### Online Ordering
- Menu display with product details
- Shopping cart functionality
- Order form with customer information
- Order status tracking

### Reservation System
- Date and time picker
- Party size selection
- Customer contact information
- Reservation confirmation

### Admin Dashboard
- Order management interface
- Reservation overview
- Image upload for café gallery
- Analytics and reporting

## 🚀 Deployment

### Lovable Platform
1. Visit the [Lovable Project](https://lovable.dev/projects/74bd9fc4-52c0-487c-8d01-67d183f74b7d)
2. Click "Share" → "Publish"
3. Configure custom domain if needed

### Self-Hosting
The project can be deployed to any static hosting provider:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is built with [Lovable](https://lovable.dev) and follows modern web development best practices.
