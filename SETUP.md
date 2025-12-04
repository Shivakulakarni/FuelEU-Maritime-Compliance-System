# FuelEU Maritime Compliance System - Complete Setup Guide

**Varuna Marine Services B.V. - Smart Sustainable Shipping**

Version 2.0.0 | Production-Ready | December 4, 2025

## 🚀 Quick Start (3 Commands)

### Prerequisites
- **Node.js** 18+ and npm
- **PostgreSQL** 18.1+
- Database: `fueleu_maritime`
- Default credentials: `postgres:12345@localhost:5432`

### Terminal 1: Backend Setup

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

**Expected Output:**
```
🚀 Server running on http://localhost:3001
✅ PostgreSQL database connected via Prisma
✅ 10 routes, 7 compliance, 5 bank entries seeded
```

### Terminal 2: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

**Expected Output:**
```
  VITE v5.4.21  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Enterprise Features Available:**
- 🎤 Voice Assistant ("Hey Compliance")
- 🌙 Dark Mode (theme toggle)
- 🔔 Notification System (bell icon)
- ⚡ Quick Search (Ctrl+K)
- ⌨️ Keyboard Shortcuts

---

## 📋 Complete Installation Steps

### Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Initialize Prisma database (creates dev.db and migrations)
npx prisma migrate dev

# Seed database with sample data
npx ts-node prisma/seed.ts

# Start development server
npm run dev
```

**What This Does:**
- Connects to PostgreSQL database (`fueleu_maritime`)
- Generates Prisma client
- Pushes schema to database
- Seeds 10 routes, 7 compliance records, 5 bank entries, 1 pool
- Starts Express server on port 3001

### Step 2: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**What This Does:**
- Installs React and dependencies
- Starts Vite dev server on port 5173
- Opens browser to dashboard

### Step 3: Verify Installation

Open browser to:
```
http://localhost:3000
```

You should see:
- **AnnouncementBar** at top (dismissible)
- **Navbar** with notification bell, search icon, theme toggle
- **Landing Page** with hero, services, client showcase, statistics
- **FloatingCTA** button (bottom-left for quick actions)
- **Footer** with newsletter subscription and social links

**Navigation Pages:**
- Landing Page (`/`)
- Routes Management (`/routes`)
- Compliance Comparison (`/compare`)
- Banking System (`/banking`)
- Pooling System (`/pooling`)
- Contact Page (`/contact`)
- Innovations (`/innovations`)
- Projects (`/projects`)
- Testimonials (`/testimonials`)

---

## 🧪 Testing the Application

### Test Routes Page
1. Click **Routes** in sidebar
2. See table with 5 routes (R001-R005)
3. Try filters: Vessel Type, Fuel Type, Year
4. Click "Set Baseline" on non-baseline route

### Test Compare Page
1. Click **Compare** in sidebar
2. Select year (2024 or 2025)
3. View bar chart with baseline vs routes
4. See compliance status (✅ or ❌)

### Test Banking Page
1. Click **Banking** in sidebar
2. Enter Ship ID: `SHIP001` (any ID)
3. Click "Fetch Data"
4. Try "Bank Surplus" (if CB > 0)
5. Try "Apply Banked Surplus"

### Test Pooling Page
1. Click **Pooling** in sidebar
2. Enter Ship IDs: `SHIP001, SHIP002, SHIP003`
3. Click "Create Pool"
4. View pool members and CB allocations

---

## 🔧 Database Operations

### View Database
```bash
cd backend
npx prisma studio
```
Opens Prisma Studio on http://localhost:5555

### Reset Database (WARNING: Deletes all data)
```bash
cd backend
npx prisma db push --force-reset
npx prisma db seed
```

### Add More Sample Data
Edit `backend/prisma/seed.ts` and re-run:
```bash
cd backend
npx prisma db seed
```

### Create Migration
```bash
cd backend
npx prisma migrate dev --name <migration_name>
```

---

## 📚 API Reference

### Health Check
```bash
curl http://localhost:3001/health
```

### Get All Routes
```bash
curl http://localhost:3001/routes
```

### Get Routes by Filter
```bash
curl "http://localhost:3001/routes?vesselType=Container&year=2024"
```

### Set Baseline
```bash
curl -X POST http://localhost:3001/routes/{id}/baseline
```

### Get Compliance Balance
```bash
curl "http://localhost:3001/compliance/cb?shipId=SHIP001&year=2024"
```

### Get Comparison
```bash
curl "http://localhost:3001/routes/comparison?year=2024"
```

---

## 🐛 Troubleshooting

### Issue: "Database is locked"
**Solution:**
```bash
# Stop server, remove database, restart
cd backend
rm dev.db dev.db-*
npx prisma migrate dev
```

### Issue: "Port 3001 already in use"
**Solution:**
```bash
# Change port in .env
PORT=3002

# Or kill existing process
# On Windows PowerShell:
Get-Process -Name node | Stop-Process
```

### Issue: "Frontend can't connect to backend"
**Solution:**
- Ensure backend is running on http://localhost:3001
- Check API base URL in `frontend/src/adapters/infrastructure/apiClient.ts`
- Browser console (F12) shows actual error

### Issue: "npm ERR! ERESOLVE unable to resolve dependency tree"
**Solution:**
```bash
npm install --legacy-peer-deps
```

---

## 📁 Project Structure

```
fueleu-maritime-compliance/
├── backend/
│   ├── src/
│   │   ├── main.ts                 # Express entry point
│   │   ├── core/
│   │   │   ├── domain/             # Entities & constants
│   │   │   └── application/        # Use cases & logic
│   │   ├── adapters/
│   │   │   └── inbound/http/       # Controllers
│   │   ├── infrastructure/         # Error handling
│   │   └── shared/                 # Utilities
│   ├── prisma/
│   │   ├── schema.prisma           # Database schema
│   │   └── seed.ts                 # Sample data
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx                 # Main app with router
│   │   ├── main.tsx                # Entry point
│   │   ├── core/
│   │   │   └── domain/             # Types & entities
│   │   ├── adapters/
│   │   │   ├── ui/
│   │   │   │   ├── pages/          # Routes, Compare, Banking, Pooling
│   │   │   │   └── components/     # Reusable components
│   │   │   └── infrastructure/     # API client
│   │   └── styles/
│   │       └── globals.css         # TailwindCSS
│   ├── index.html
│   ├── package.json
│   └── README.md
│
├── AGENT_WORKFLOW.md               # AI agent documentation
├── REFLECTION.md                   # Project learnings
└── README.md
```

---

## 🚀 Build for Production

### Backend
```bash
cd backend
npm run build
npm run start
```

### Frontend
```bash
cd frontend
npm run build
# Outputs to frontend/dist/
```

---

## 📊 Key Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/routes` | All routes with filters |
| POST | `/routes/:id/baseline` | Set baseline route |
| GET | `/routes/comparison` | Baseline comparison |
| GET | `/compliance/cb` | Compliance balance |
| GET | `/compliance/adjusted-cb` | CB with banking |
| GET | `/banking/records` | Banking history |
| POST | `/banking/bank` | Bank surplus |
| POST | `/banking/apply` | Apply banked surplus |
| GET | `/pools` | List pools |
| POST | `/pools` | Create pool |

---

## 💡 Sample Data

5 routes pre-loaded in database:

| routeId | Vessel Type | Fuel Type | Year | Intensity |
|---------|-----------|----------|------|-----------|
| R001 | Container | HFO | 2024 | 91.0 |
| R002 | BulkCarrier | LNG | 2024 | 88.0 |
| R003 | Tanker | MGO | 2024 | 93.5 |
| R004 | RoRo | HFO | 2025 | 89.2 |
| R005 | Container | LNG | 2025 | 90.5 |

R001 is set as baseline by default.

---

## 🎯 Technology Stack

### Backend
- Node.js 18+
- Express 4.18
- TypeScript 5.3
- Prisma 5.7
- PostgreSQL 18.1

### Frontend
- React 18.2
- Vite 5.4.21
- TypeScript 5.2
- TailwindCSS 3.3
- Chart.js 4.4
- Framer Motion
- Axios 1.6

---

## 📞 Support & Contact

### Varuna Marine Services B.V.

**Visiting Address**:  
H.J.E. Wenckebachweg 58  
1114 AD Amsterdam-Duivendrecht  
Netherlands

**Registered Address**:  
Kraaipanstraat 46  
1091 PM Amsterdam  
Netherlands

**Contact**:  
📞 Phone: +31 107 640 935  
📧 Email: info@varunamarine.eu  
🌐 Website: https://varunamarine.eu

**Business Details**:  
KvK: 77988728  
VAT: NL861224139B01

**Certification**:  
DNV ISO 9001:2015 Certified

**Social Media**:  
🔗 LinkedIn: linkedin.com/company/varuna-marine-services  
🐦 Twitter: @Varunamarine

**Support**: 24/7 Support Available

### Documentation Files
- `README.md` - Project overview
- `QUICK_REFERENCE.md` - Quick commands and shortcuts
- `backend/README.md` - Backend API details
- `frontend/README.md` - Frontend components
- `AGENT_WORKFLOW.md` - AI agent usage
- `REFLECTION.md` - Project learnings
- `PROJECT_STATUS.md` - Current development status

### Common Tasks
- **Change port**: Edit `.env` in backend
- **Change API URL**: Edit `apiClient.ts` in frontend
- **Add routes**: Edit `seed.ts` and run `npx prisma db seed`
- **Reset database**: `npx prisma db push --force-reset`

---

## ✅ Verification Checklist

- [ ] Backend running on port 3001
- [ ] Frontend running on port 5173
- [ ] Can see 5 routes in Routes page
- [ ] Can set baseline route
- [ ] Can see comparison chart
- [ ] Can fetch compliance data
- [ ] Can create pools
- [ ] API responds to health check

---

## 🎉 You're All Set!

The FuelEU Maritime Compliance System is now ready to use. Start with the Routes page to explore the application.

For detailed information, see the documentation files listed above.

**Happy compliance tracking! ⚓**
