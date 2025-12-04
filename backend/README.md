# FuelEU Maritime Compliance Backend

**Varuna Marine Services B.V. - Smart Sustainable Shipping**

Version 2.0.0 | Production-Ready | December 4, 2025

Backend API for the FuelEU Maritime Compliance System built with Node.js, Express, TypeScript, Prisma, and PostgreSQL.

## Architecture

The backend follows **Hexagonal Architecture (Ports & Adapters)**:

```
src/
  ├── core/
  │   ├── domain/         # Domain entities and constants
  │   ├── application/    # Business logic (use cases)
  │   └── ports/          # Interface definitions
  ├── adapters/
  │   ├── inbound/http/   # Express controllers
  │   └── outbound/       # External service adapters
  ├── infrastructure/     # Framework setup, error handling
  └── shared/             # Common utilities
```

## Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Initialize Database

**Ensure PostgreSQL is running on port 5432 with database `fueleu_maritime`**

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

**Sample data seeded**: 10 routes, 7 compliance records, 5 bank entries, 1 pool

### 3. Run Development Server

```bash
npm run dev
```

Server will run on `http://localhost:3001`

## API Endpoints

### Routes
- `GET /routes` - Get all routes with optional filters (vesselType, fuelType, year)
- `POST /routes/:id/baseline` - Set a route as baseline
- `GET /routes/comparison` - Compare baseline with other routes

### Compliance
- `GET /compliance/cb?shipId=&year=` - Compute compliance balance
- `GET /compliance/adjusted-cb?shipId=&year=` - Get CB after banking

### Banking
- `GET /banking/records?shipId=&year=` - Get banking records
- `POST /banking/bank` - Bank positive CB surplus
- `POST /banking/apply` - Apply banked surplus to deficit

### Pooling
- `GET /pools?year=` - Get all pools
- `POST /pools` - Create new pool with members

## Database

Uses **PostgreSQL 18.1** with Prisma ORM.

**Connection String**:  
`postgresql://postgres:12345@localhost:5432/fueleu_maritime`

### Tables
- **Route** - Voyage data with GHG intensity (10 routes)
- **ShipCompliance** - Computed compliance balance per ship/year (7 records)
- **BankEntry** - Banked surplus entries (5 transactions)
- **Pool** - Pooling arrangements (1 pool)
- **PoolMember** - Individual ship allocations in a pool

### Database Management
```bash
# View database in browser
npx prisma studio

# Reset database (WARNING: deletes data)
npx prisma db push --force-reset
npx prisma db seed

# Create migration
npx prisma migrate dev --name <name>
```

## Key Formulas

**Compliance Balance (CB):**
```
CB = (Target - Actual) × Energy in scope
Energy = fuelConsumption × 41,000 MJ/t
Target = 89.3368 gCO₂e/MJ (2025)
```

**Comparison:**
```
percentDiff = ((comparison / baseline) - 1) × 100
```

## Testing

```bash
npm test
npm run test:watch
```

## Environment Variables

Create `.env` file:

```
DATABASE_URL="file:./dev.db"
PORT=3001
NODE_ENV=development
```