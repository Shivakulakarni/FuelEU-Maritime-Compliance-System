# Database Seed Data Summary

## Overview
The database has been populated with comprehensive test data representing realistic maritime compliance scenarios from 2024-2027.

## Data Statistics

### Routes: 48 Total
- **Structure**: 4 vessel types × 3 fuel types × 4 years
- **Vessel Types**: Container, BulkCarrier, Tanker, RoRo
- **Fuel Types**: HFO (Heavy Fuel Oil), LNG (Liquefied Natural Gas), MGO (Marine Gas Oil)
- **Years**: 2024 (baseline), 2025, 2026, 2027
- **Trend**: Progressive GHG intensity reduction year-over-year
  - 2024: 86.5 - 94.2 gCO₂e/MJ
  - 2025: 83.8 - 91.2 gCO₂e/MJ
  - 2026: 80.5 - 89.5 gCO₂e/MJ
  - 2027: 77.8 - 87.2 gCO₂e/MJ

### Ship Compliance Records: 100 Total
- **Ships**: 25 unique vessels (SHIP001 - SHIP025)
- **Coverage**: Each ship has data for 4 years (2024-2027)
- **Compliance Balance (CB)**:
  - Positive CB: Ships exceeding efficiency targets (surplus credits)
  - Negative CB: Ships below targets (deficit)
  - Range: -15M to +32M gCO₂eq
- **Baseline Intensity**: 91.0 gCO₂e/MJ for all ships
- **Actual Intensity**: Varies by ship performance (78.5 - 95.5 gCO₂e/MJ)

### Bank Entries: 93 Total
- **Purpose**: Ships banking surplus compliance credits for future use
- **Coverage**: Only ships with positive CB bank credits
- **Trend**: Increasing banking amounts over years
  - 2024: 17 ships banking (2.5M - 18M gCO₂eq each)
  - 2025: 19 ships banking (500K - 23M gCO₂eq each)
  - 2026: 20 ships banking (1.5M - 26M gCO₂eq each)
  - 2027: 23 ships banking (500K - 29M gCO₂eq each)

### Pools: 4 Total (One per Year)
Compliance pooling allows ships to share surplus/deficit balances.

#### 2024 Pool - Global Maritime Consortium
- **Total CB**: 101M gCO₂eq
- **Members**: 12 ships
- **Mix**: 8 surplus ships, 4 deficit ships
- **Benefit**: Deficit ships improve compliance through pooling

#### 2025 Pool - Expanded International Fleet
- **Total CB**: 151M gCO₂eq
- **Members**: 15 ships
- **Mix**: 12 surplus ships, 3 deficit ships
- **Growth**: 50% increase in pooled credits

#### 2026 Pool - Advanced Efficiency Network
- **Total CB**: 184M gCO₂eq
- **Members**: 16 ships
- **Mix**: 16 surplus ships (all positive after pooling adjustments)
- **Achievement**: All members compliant through cooperation

#### 2027 Pool - Global Decarbonization Alliance
- **Total CB**: 215M gCO₂eq
- **Members**: 18 ships
- **Mix**: 16 surplus ships, 2 deficit ships
- **Peak Performance**: Highest pooled credits, demonstrates long-term benefits

## Realistic Scenarios Included

### 1. High Performers
- **SHIP007, SHIP011, SHIP023**: Consistently high surplus credits (20M - 32M)
- **Strategy**: Early adoption of LNG, efficient operations
- **Result**: Banking large surpluses annually

### 2. Improving Ships
- **SHIP002**: -8M (2024) → 1.5M (2027)
- **SHIP014**: -6M (2024) → 5M (2027)
- **Recovery**: Deficit to surplus through efficiency investments

### 3. Consistent Performers
- **SHIP001, SHIP003, SHIP005**: Steady 15M - 28M surplus each year
- **Strategy**: Maintain efficiency, incremental improvements

### 4. Struggling Ships (Deficit)
- **SHIP006, SHIP012**: Negative CB in early years
- **Benefit**: Pooling helps meet compliance without penalties

### 5. Banking Strategy Examples
- **Progressive Banking**: Ships bank more each year as efficiency improves
- **Credit Accumulation**: Banked credits can be used in future deficit years
- **Risk Management**: Banking provides buffer against future challenges

## Data Access Examples

### Query Routes by Year
```sql
SELECT * FROM "Route" WHERE year = 2025 ORDER BY ghgIntensity;
```

### Find Ships with Deficits
```sql
SELECT * FROM "ShipCompliance" WHERE cbGco2eq < 0 AND year = 2024;
```

### View Pool Benefits
```sql
SELECT 
  pm.shipId,
  pm.cbBefore,
  pm.cbAfter,
  (pm.cbAfter - pm.cbBefore) as improvement
FROM "PoolMember" pm
JOIN "Pool" p ON pm.poolId = p.id
WHERE p.year = 2027
ORDER BY improvement DESC;
```

### Check Banking History
```sql
SELECT shipId, year, amountGco2eq, bankedYear
FROM "BankEntry"
WHERE shipId = 'SHIP007'
ORDER BY year;
```

## Testing Scenarios

This seed data supports testing:

1. **Compliance Calculation**: Various GHG intensities and fuel types
2. **Banking Mechanism**: Surplus credit storage and retrieval
3. **Pooling Benefits**: CB redistribution among members
4. **Year-over-Year Trends**: Performance improvements
5. **Deficit Recovery**: Ships moving from negative to positive CB
6. **API Endpoints**: All backend routes with realistic data
7. **UI Components**: Charts, tables, comparison views
8. **Edge Cases**: Near-zero CB, maximum surplus, pooling with deficits

## Reseeding

To reset and reseed the database:

```powershell
# Reset database (clears all data)
npx prisma migrate reset --force

# Or just seed (if tables exist)
npx prisma db seed
```

## Notes

- All monetary values in gCO₂eq (grams CO₂ equivalent)
- Baseline year 2024 established as reference point
- Progressive improvement trend reflects industry decarbonization goals
- Pool unique constraint: one pool per year
- Route unique constraint: one route per (year, vesselType, fuelType)
- Ship compliance unique constraint: one record per (shipId, year)
