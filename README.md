# FuelEU Maritime Compliance System
## Varuna Marine Services B.V. - Smart Sustainable Shipping

A comprehensive enterprise-grade full-stack application for managing Fuel EU Maritime compliance, featuring vessel route management, compliance balance tracking, banking, pooling allocation, and AI-powered maritime solutions.

## 🎯 Overview

This project implements the **Fuel EU Maritime Regulation (EU) 2023/1805** compliance management system with:

- **Backend**: Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend**: React 18, Vite, TypeScript, TailwindCSS 3, Framer Motion
- **Architecture**: Hexagonal (Ports & Adapters) pattern
- **Database**: PostgreSQL 18.1 (localhost)
- **AI Features**: Voice-enabled chatbot with Web Speech API
- **Enterprise UX**: Dark mode, notifications, keyboard shortcuts, real-time search

## 📁 Project Structure

```
fueleu-maritime-compliance/
├── backend/
│   ├── src/
│   │   ├── core/            # Domain logic & use cases
│   │   ├── adapters/        # Controllers & API layer
│   │   ├── infrastructure/  # Error handling, DB config
│   │   └── shared/          # Utilities
│   ├── prisma/              # Database schema & seed
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── core/            # Domain entities
│   │   ├── adapters/        # Pages, components, API client
│   │   └── shared/          # Utilities
│   ├── package.json
│   └── README.md
├── AGENT_WORKFLOW.md        # AI agent usage documentation
├── REFLECTION.md            # Project reflection & learnings
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 18.1 running on localhost:5432
- Database: `fueleu_maritime`
- User: `postgres` / Password: `12345`

### Backend Setup (Terminal 1)

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npx ts-node prisma/seed.ts
npm run dev
```

Server runs on `http://localhost:3001`  
Prisma Studio: `npx prisma studio` (port 5555)

### Frontend Setup (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

App opens at `http://localhost:5173`

## 📋 Features

### Core Compliance Features

#### Routes Management
- View all vessel routes with GHG intensity data
- Filter by vessel type, fuel type, year
- Set baseline for compliance comparison
- Real-time data updates

#### Compliance Comparison
- Compare baseline vs actual routes
- Visualize with bar charts
- Show compliance status (✅/❌)
- Display percent difference from baseline

#### Banking (Article 20)
- Calculate compliance balance (CB)
- Bank positive surplus for future use
- Apply banked surplus to deficits
- Track banking history with toast notifications

#### Pooling (Article 21)
- Create pools with multiple vessels
- Automatic greedy allocation algorithm
- Validate pool constraints
- Show before/after CB allocations

### Enterprise Features

#### User Experience
- **Dark Mode** - Full theme toggle with localStorage persistence
- **Quick Search** - Ctrl+K command palette for instant navigation
- **Keyboard Shortcuts** - 7 shortcuts (Ctrl+D, Alt+H, Alt+R, Alt+C, etc.)
- **Breadcrumb Navigation** - Auto-generated path indicators
- **Progress Bar** - Loading indicator on route changes
- **Back to Top** - Appears after 400px scroll
- **Network Status** - Online/offline detection with notifications
- **Error Boundary** - Graceful error handling

#### Interactive Components
- **Voice-Enabled LiveChat** - AI chatbot with speech-to-text input and text-to-speech output
- **Notification Bell** - Activity feed with 3 notification types
- **Floating CTA** - Quick actions menu (call, email, chat)
- **Announcement Bar** - Dismissible top banner for updates
- **Toast System** - Success/error/info notifications
- **Mobile Menu** - Responsive hamburger navigation

#### Content Sections
- **Trust Badges** - ISO 9001:2015, IMO, GDPR certifications
- **Pricing Table** - 3-tier comparison (Starter €499, Pro €1,499, Enterprise)
- **FAQ Section** - 8 questions with category filters
- **Client Showcase** - Animated cards for 9 maritime companies
- **Newsletter** - Email validation with success animation

## 🧮 Core Formulas

**Compliance Balance (CB):**
```
CB = (Target - Actual) × Energy in scope
Energy in scope = fuelConsumption × 41,000 MJ/t
Target = 89.3368 gCO₂e/MJ (2025)
```

**Route Comparison:**
```
percentDiff = ((comparison / baseline) - 1) × 100
Compliant = comparison ≤ target
```

## 🗄️ Database Schema

**PostgreSQL Database**: `fueleu_maritime` on localhost:5432

- **Route** - Voyage data with GHG intensity (10 seed records)
- **ShipCompliance** - Calculated CB per ship/year (7 records)
- **BankEntry** - Banked surplus entries (5 records)
- **Pool** - Pooling arrangements (1 seed pool: "North Sea Alliance")
- **PoolMember** - Individual ship allocations (4 members)

**Connection String:**
```
postgresql://postgres:12345@localhost:5432/fueleu_maritime?schema=public
```

## 📚 API Endpoints

### Routes
- `GET /routes` - Get all routes
- `POST /routes/:id/baseline` - Set baseline
- `GET /routes/comparison` - Compare with baseline

### Compliance
- `GET /compliance/cb?shipId=&year=` - Get CB
- `GET /compliance/adjusted-cb?shipId=&year=` - Get CB + banking

### Banking
- `GET /banking/records?shipId=&year=` - Get records
- `POST /banking/bank` - Bank surplus
- `POST /banking/apply` - Apply surplus

### Pooling
- `GET /pools?year=` - Get pools
- `POST /pools` - Create pool

## 🔧 Development

### Backend Commands
```bash
npm run dev          # Start development server
npm run build        # Compile TypeScript
npm run test         # Run tests
npm run test:watch   # Watch mode
```

### Frontend Commands
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter
```

## 📖 Documentation

- **[AGENT_WORKFLOW.md](./AGENT_WORKFLOW.md)** - AI agent usage & prompts
- **[REFLECTION.md](./REFLECTION.md)** - Project learnings & improvements
- **[backend/README.md](./backend/README.md)** - Backend documentation
- **[frontend/README.md](./frontend/README.md)** - Frontend documentation

## 📊 Sample Data

The database is seeded with 10 sample routes, 7 compliance records, 5 bank entries, and 1 pool:

### Routes (10 total)
| routeId | vesselType | fuelType | year | ghgIntensity | fuelConsumption |
|---------|-----------|----------|------|-------------|-----------------|
| R001    | Container | HFO      | 2024 | 91.0        | 5000            |
| R002    | BulkCarrier | LNG    | 2024 | 88.0        | 4800            |
| R003    | Tanker    | MGO      | 2024 | 93.5        | 5100            |
| R004    | RoRo      | HFO      | 2025 | 89.2        | 4900            |
| R005    | Container | LNG      | 2025 | 90.5        | 4950            |

## ⚙️ Architecture Highlights

### Hexagonal Pattern Benefits
- **Decoupling**: Core logic independent of frameworks
- **Testability**: Easy to test use cases in isolation
- **Scalability**: Add new adapters without modifying core
- **Maintainability**: Clear separation of concerns

### Key Design Decisions
1. **SQLite Database** - No setup required, embedded
2. **Prisma ORM** - Type-safe queries
3. **Express** - Lightweight HTTP framework
4. **React with Hooks** - Functional components
5. **TailwindCSS** - Utility-first styling

## 🤖 AI Agent Workflow

See [AGENT_WORKFLOW.md](./AGENT_WORKFLOW.md) for details on:
- Agents used (GitHub Copilot, Claude)
- Prompt examples
- Code generation validation
- Efficiency gains

## 🎓 Learnings

See [REFLECTION.md](./REFLECTION.md) for insights on:
- AI-assisted development benefits
- Code quality improvements
- Workflow optimization
- Future enhancements

## 📞 Contact Information

**Varuna Marine Services B.V.**

- **Visiting Address**: H.J.E. Wenckebachweg 58, 1114 AD Amsterdam-Duivendrecht, The Netherlands
- **Registered Address**: Kraaipanstraat 46, 1091 PM Amsterdam, The Netherlands
- **Phone**: +31 107 640 935
- **Email**: info@varunamarine.eu
- **Website**: https://varunamarine.eu
- **LinkedIn**: https://www.linkedin.com/company/varuna-marine-services/
- **Twitter**: https://x.com/Varunamarine

**Business Details:**
- KvK: 77988728
- VAT: NL861224139B01
- Certification: DNV Approved ISO 9001:2015

## 📝 License

MIT License - See LICENSE file for details

## 👤 Author

Developed for Varuna Marine Services B.V. - Smart Sustainable Shipping

---

**Status**: ✅ Production-Ready with Enterprise Features  
**Last Updated**: December 4, 2025  
**Version**: 2.0.0