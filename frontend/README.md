# FuelEU Maritime Compliance Frontend

**Varuna Marine Services B.V. - Smart Sustainable Shipping**

Version 2.0.0 | Production-Ready | December 4, 2025

Frontend application for the FuelEU Maritime Compliance System built with React, Vite, TypeScript, TailwindCSS, and Framer Motion.

## Enterprise Features 🌟

- 🎤 **Voice Assistant**: "Hey Compliance" command recognition
- 🌙 **Dark Mode**: Persistent theme toggle
- 🔔 **Notifications**: Real-time alerts with badge
- ⚡ **Quick Search**: Ctrl+K keyboard shortcut
- ⌨️ **Keyboard Shortcuts**: 5+ shortcuts for power users
- 📨 **Floating CTA**: Quick access to call, email, chat
- 📢 **Announcement Bar**: Dismissible promotional banner
- ✅ **Trust Badges**: 6 certification badges
- 💰 **Pricing Table**: 3-tier comparison
- ❓ **FAQ System**: 8 questions with category filters
- 📧 **Newsletter**: Working email subscription
- 🏛️ **Client Showcase**: 9 companies with animations
- 📱 **Mobile Menu**: Responsive hamburger navigation

## Architecture

The frontend follows **Hexagonal Architecture (Ports & Adapters)**:

```
src/
  ├── core/
  │   ├── domain/         # Domain entities and types
  │   └── application/    # Use cases
  ├── adapters/
  │   ├── ui/
  │   │   ├── pages/      # React pages
  │   │   └── components/ # Reusable components
  │   └── infrastructure/ # API client
  └── shared/             # Common utilities
```

## Features

### Core Pages
- **Landing Page**: Hero, services, client showcase, statistics, pricing, FAQ
- **Routes Management**: View and manage vessel routes with baseline setting
- **Compliance Comparison**: Compare routes with baseline and visualize data
- **Banking System**: Manage compliance balance banking and surplus application
- **Pooling System**: Create and manage compliance pools with multiple vessels
- **Contact Page**: Real Varuna Marine contact details with Google Maps
- **Innovations**: AI-powered features and green technology
- **Projects**: Case studies and client success stories
- **Testimonials**: Client reviews and ratings

### New Components
- **FloatingCTA**: Quick actions button (call, email, chat)
- **AnnouncementBar**: Top promotional banner
- **TrustBadges**: 6 certification badges
- **ComparisonTable**: Pricing tiers with features
- **FAQ**: Questions with category filters
- **Enhanced Navbar**: Notifications, search, theme toggle, mobile menu
- **Enhanced Footer**: Newsletter, social links, company info

## Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Application opens at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
npm run preview
```

## API Integration

The frontend connects to the backend API at `http://localhost:3001`.

### Endpoints Used

- `GET /routes` - Fetch all routes
- `POST /routes/:id/baseline` - Set baseline route
- `GET /routes/comparison` - Get comparison data
- `GET /compliance/cb` - Get compliance balance
- `GET /compliance/adjusted-cb` - Get adjusted balance with banking
- `POST /banking/bank` - Bank surplus
- `POST /banking/apply` - Apply banked surplus
- `GET /pools` - Get pools
- `POST /pools` - Create pool

## Pages

### Routes
- Display all routes with filtering by vessel type, fuel type, year
- Set baseline route for comparison
- Show GHG intensity and emissions data

### Compare
- Compare baseline with other routes
- Bar chart showing intensity comparison
- Compliance status indicators
- Percent difference calculation

### Banking
- View current compliance balance
- Bank surplus for future use
- Apply banked surplus to deficit
- KPI display (CB before/after, banked amount)

### Pooling
- Create pools with multiple ships
- Validate pool allocation rules
- Display member allocations
- Show total pool CB and member changes

## Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Chart.js** - Data visualization
- **Axios** - HTTP client
- **React Router** - Navigation

## Environment

Backend URL is configured in `src/adapters/infrastructure/apiClient.ts`:

```typescript
const API_BASE_URL = "http://localhost:3001";
```

Change this for different backend endpoints.

## Development

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter
- `npm test` - Run tests