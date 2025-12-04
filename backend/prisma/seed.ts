import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface RouteData {
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumption: number;
  distance: number;
  totalEmissions: number;
  isBaseline: boolean;
}

async function main(): Promise<void> {
  // Clear existing data
  await prisma.poolMember.deleteMany({});
  await prisma.pool.deleteMany({});
  await prisma.bankEntry.deleteMany({});
  await prisma.shipCompliance.deleteMany({});
  await prisma.route.deleteMany({});

  // Seed routes with comprehensive dataset
  // Note: Only ONE route per (year, vesselType, fuelType) combination due to unique constraint
  // 4 vessel types × 3 fuel types × 4 years = 48 unique routes
  const routes: RouteData[] = [
    // 2024 Routes - Baseline year
    { routeId: "R001", vesselType: "Container", fuelType: "HFO", year: 2024, ghgIntensity: 91.0, fuelConsumption: 5000, distance: 12000, totalEmissions: 4500, isBaseline: true },
    { routeId: "R002", vesselType: "Container", fuelType: "LNG", year: 2024, ghgIntensity: 88.7, fuelConsumption: 4750, distance: 12400, totalEmissions: 4213, isBaseline: false },
    { routeId: "R003", vesselType: "Container", fuelType: "MGO", year: 2024, ghgIntensity: 89.5, fuelConsumption: 4700, distance: 12200, totalEmissions: 4200, isBaseline: false },
    { routeId: "R004", vesselType: "BulkCarrier", fuelType: "HFO", year: 2024, ghgIntensity: 94.2, fuelConsumption: 5400, distance: 11000, totalEmissions: 5100, isBaseline: false },
    { routeId: "R005", vesselType: "BulkCarrier", fuelType: "LNG", year: 2024, ghgIntensity: 88.0, fuelConsumption: 4800, distance: 11500, totalEmissions: 4200, isBaseline: false },
    { routeId: "R006", vesselType: "BulkCarrier", fuelType: "MGO", year: 2024, ghgIntensity: 90.2, fuelConsumption: 4850, distance: 12100, totalEmissions: 4370, isBaseline: false },
    { routeId: "R007", vesselType: "Tanker", fuelType: "HFO", year: 2024, ghgIntensity: 92.8, fuelConsumption: 5300, distance: 13000, totalEmissions: 4900, isBaseline: false },
    { routeId: "R008", vesselType: "Tanker", fuelType: "LNG", year: 2024, ghgIntensity: 86.5, fuelConsumption: 4500, distance: 13200, totalEmissions: 3890, isBaseline: false },
    { routeId: "R009", vesselType: "Tanker", fuelType: "MGO", year: 2024, ghgIntensity: 89.8, fuelConsumption: 4900, distance: 12600, totalEmissions: 4400, isBaseline: false },
    { routeId: "R010", vesselType: "RoRo", fuelType: "HFO", year: 2024, ghgIntensity: 92.5, fuelConsumption: 5100, distance: 11300, totalEmissions: 4720, isBaseline: false },
    { routeId: "R011", vesselType: "RoRo", fuelType: "LNG", year: 2024, ghgIntensity: 87.3, fuelConsumption: 4600, distance: 12800, totalEmissions: 4000, isBaseline: false },
    { routeId: "R012", vesselType: "RoRo", fuelType: "MGO", year: 2024, ghgIntensity: 89.2, fuelConsumption: 4900, distance: 11800, totalEmissions: 4300, isBaseline: false },
    
    // 2025 Routes - Improved performance
    { routeId: "R013", vesselType: "Container", fuelType: "HFO", year: 2025, ghgIntensity: 88.9, fuelConsumption: 5000, distance: 12100, totalEmissions: 4445, isBaseline: false },
    { routeId: "R014", vesselType: "Container", fuelType: "LNG", year: 2025, ghgIntensity: 86.2, fuelConsumption: 4620, distance: 12800, totalEmissions: 3983, isBaseline: false },
    { routeId: "R015", vesselType: "Container", fuelType: "MGO", year: 2025, ghgIntensity: 86.7, fuelConsumption: 4550, distance: 13000, totalEmissions: 3945, isBaseline: false },
    { routeId: "R016", vesselType: "BulkCarrier", fuelType: "HFO", year: 2025, ghgIntensity: 91.2, fuelConsumption: 5250, distance: 11200, totalEmissions: 4790, isBaseline: false },
    { routeId: "R017", vesselType: "BulkCarrier", fuelType: "LNG", year: 2025, ghgIntensity: 85.2, fuelConsumption: 4500, distance: 13500, totalEmissions: 3830, isBaseline: false },
    { routeId: "R018", vesselType: "BulkCarrier", fuelType: "MGO", year: 2025, ghgIntensity: 87.5, fuelConsumption: 4650, distance: 12900, totalEmissions: 4069, isBaseline: false },
    { routeId: "R019", vesselType: "Tanker", fuelType: "HFO", year: 2025, ghgIntensity: 89.8, fuelConsumption: 5100, distance: 12700, totalEmissions: 4580, isBaseline: false },
    { routeId: "R020", vesselType: "Tanker", fuelType: "LNG", year: 2025, ghgIntensity: 83.8, fuelConsumption: 4300, distance: 13800, totalEmissions: 3603, isBaseline: false },
    { routeId: "R021", vesselType: "Tanker", fuelType: "MGO", year: 2025, ghgIntensity: 87.2, fuelConsumption: 4720, distance: 13100, totalEmissions: 4116, isBaseline: false },
    { routeId: "R022", vesselType: "RoRo", fuelType: "HFO", year: 2025, ghgIntensity: 90.3, fuelConsumption: 4980, distance: 11500, totalEmissions: 4496, isBaseline: false },
    { routeId: "R023", vesselType: "RoRo", fuelType: "LNG", year: 2025, ghgIntensity: 84.5, fuelConsumption: 4400, distance: 13300, totalEmissions: 3720, isBaseline: false },
    { routeId: "R024", vesselType: "RoRo", fuelType: "MGO", year: 2025, ghgIntensity: 88.5, fuelConsumption: 4850, distance: 11600, totalEmissions: 4280, isBaseline: false },
    
    // 2026 Routes - Further improvements
    { routeId: "R025", vesselType: "Container", fuelType: "HFO", year: 2026, ghgIntensity: 86.5, fuelConsumption: 4780, distance: 12800, totalEmissions: 4135, isBaseline: false },
    { routeId: "R026", vesselType: "Container", fuelType: "LNG", year: 2026, ghgIntensity: 82.5, fuelConsumption: 4200, distance: 14000, totalEmissions: 3465, isBaseline: false },
    { routeId: "R027", vesselType: "Container", fuelType: "MGO", year: 2026, ghgIntensity: 84.2, fuelConsumption: 4350, distance: 13700, totalEmissions: 3663, isBaseline: false },
    { routeId: "R028", vesselType: "BulkCarrier", fuelType: "HFO", year: 2026, ghgIntensity: 89.5, fuelConsumption: 5000, distance: 11800, totalEmissions: 4475, isBaseline: false },
    { routeId: "R029", vesselType: "BulkCarrier", fuelType: "LNG", year: 2026, ghgIntensity: 83.7, fuelConsumption: 4380, distance: 13600, totalEmissions: 3666, isBaseline: false },
    { routeId: "R030", vesselType: "BulkCarrier", fuelType: "MGO", year: 2026, ghgIntensity: 85.8, fuelConsumption: 4480, distance: 13400, totalEmissions: 3844, isBaseline: false },
    { routeId: "R031", vesselType: "Tanker", fuelType: "HFO", year: 2026, ghgIntensity: 87.5, fuelConsumption: 4900, distance: 13000, totalEmissions: 4288, isBaseline: false },
    { routeId: "R032", vesselType: "Tanker", fuelType: "LNG", year: 2026, ghgIntensity: 81.3, fuelConsumption: 4100, distance: 14200, totalEmissions: 3333, isBaseline: false },
    { routeId: "R033", vesselType: "Tanker", fuelType: "MGO", year: 2026, ghgIntensity: 84.8, fuelConsumption: 4550, distance: 13500, totalEmissions: 3857, isBaseline: false },
    { routeId: "R034", vesselType: "RoRo", fuelType: "HFO", year: 2026, ghgIntensity: 88.2, fuelConsumption: 4850, distance: 11900, totalEmissions: 4277, isBaseline: false },
    { routeId: "R035", vesselType: "RoRo", fuelType: "LNG", year: 2026, ghgIntensity: 82.0, fuelConsumption: 4250, distance: 13900, totalEmissions: 3485, isBaseline: false },
    { routeId: "R036", vesselType: "RoRo", fuelType: "MGO", year: 2026, ghgIntensity: 85.0, fuelConsumption: 4520, distance: 13200, totalEmissions: 3842, isBaseline: false },
    
    // 2027 Routes - Advanced efficiency
    { routeId: "R037", vesselType: "Container", fuelType: "HFO", year: 2027, ghgIntensity: 84.2, fuelConsumption: 4580, distance: 13300, totalEmissions: 3856, isBaseline: false },
    { routeId: "R038", vesselType: "Container", fuelType: "LNG", year: 2027, ghgIntensity: 79.8, fuelConsumption: 3980, distance: 14800, totalEmissions: 3175, isBaseline: false },
    { routeId: "R039", vesselType: "Container", fuelType: "MGO", year: 2027, ghgIntensity: 81.5, fuelConsumption: 4150, distance: 14300, totalEmissions: 3382, isBaseline: false },
    { routeId: "R040", vesselType: "BulkCarrier", fuelType: "HFO", year: 2027, ghgIntensity: 87.2, fuelConsumption: 4850, distance: 12500, totalEmissions: 4228, isBaseline: false },
    { routeId: "R041", vesselType: "BulkCarrier", fuelType: "LNG", year: 2027, ghgIntensity: 81.0, fuelConsumption: 4180, distance: 14200, totalEmissions: 3386, isBaseline: false },
    { routeId: "R042", vesselType: "BulkCarrier", fuelType: "MGO", year: 2027, ghgIntensity: 83.2, fuelConsumption: 4280, distance: 13900, totalEmissions: 3562, isBaseline: false },
    { routeId: "R043", vesselType: "Tanker", fuelType: "HFO", year: 2027, ghgIntensity: 85.0, fuelConsumption: 4650, distance: 13500, totalEmissions: 3953, isBaseline: false },
    { routeId: "R044", vesselType: "Tanker", fuelType: "LNG", year: 2027, ghgIntensity: 78.5, fuelConsumption: 3850, distance: 15100, totalEmissions: 3023, isBaseline: false },
    { routeId: "R045", vesselType: "Tanker", fuelType: "MGO", year: 2027, ghgIntensity: 82.3, fuelConsumption: 4280, distance: 14000, totalEmissions: 3523, isBaseline: false },
    { routeId: "R046", vesselType: "RoRo", fuelType: "HFO", year: 2027, ghgIntensity: 86.0, fuelConsumption: 4720, distance: 12300, totalEmissions: 4059, isBaseline: false },
    { routeId: "R047", vesselType: "RoRo", fuelType: "LNG", year: 2027, ghgIntensity: 79.2, fuelConsumption: 4050, distance: 14600, totalEmissions: 3208, isBaseline: false },
    { routeId: "R048", vesselType: "RoRo", fuelType: "MGO", year: 2027, ghgIntensity: 82.5, fuelConsumption: 4320, distance: 13800, totalEmissions: 3564, isBaseline: false },
  ];

  for (const route of routes) {
    await prisma.route.create({
      data: route,
    });
  }

  // Seed ShipCompliance records - 25 ships over 4 years with realistic compliance scenarios
  const shipCompliances = [
    // 2024 - Mixed performance year
    { shipId: "SHIP001", year: 2024, cbGco2eq: 15000000, baselineIntensity: 91.0, actualIntensity: 88.0 },
    { shipId: "SHIP002", year: 2024, cbGco2eq: -8000000, baselineIntensity: 91.0, actualIntensity: 93.5 },
    { shipId: "SHIP003", year: 2024, cbGco2eq: 12000000, baselineIntensity: 91.0, actualIntensity: 89.2 },
    { shipId: "SHIP004", year: 2024, cbGco2eq: 5000000, baselineIntensity: 91.0, actualIntensity: 90.5 },
    { shipId: "SHIP005", year: 2024, cbGco2eq: 8500000, baselineIntensity: 91.0, actualIntensity: 89.8 },
    { shipId: "SHIP006", year: 2024, cbGco2eq: -12000000, baselineIntensity: 91.0, actualIntensity: 94.2 },
    { shipId: "SHIP007", year: 2024, cbGco2eq: 20000000, baselineIntensity: 91.0, actualIntensity: 86.5 },
    { shipId: "SHIP008", year: 2024, cbGco2eq: -3000000, baselineIntensity: 91.0, actualIntensity: 92.8 },
    { shipId: "SHIP009", year: 2024, cbGco2eq: 17000000, baselineIntensity: 91.0, actualIntensity: 87.2 },
    { shipId: "SHIP010", year: 2024, cbGco2eq: 6500000, baselineIntensity: 91.0, actualIntensity: 90.0 },
    { shipId: "SHIP011", year: 2024, cbGco2eq: 22000000, baselineIntensity: 91.0, actualIntensity: 85.8 },
    { shipId: "SHIP012", year: 2024, cbGco2eq: -15000000, baselineIntensity: 91.0, actualIntensity: 95.5 },
    { shipId: "SHIP013", year: 2024, cbGco2eq: 9500000, baselineIntensity: 91.0, actualIntensity: 89.5 },
    { shipId: "SHIP014", year: 2024, cbGco2eq: -6000000, baselineIntensity: 91.0, actualIntensity: 93.2 },
    { shipId: "SHIP015", year: 2024, cbGco2eq: 13000000, baselineIntensity: 91.0, actualIntensity: 88.7 },
    { shipId: "SHIP016", year: 2024, cbGco2eq: 4500000, baselineIntensity: 91.0, actualIntensity: 90.3 },
    { shipId: "SHIP017", year: 2024, cbGco2eq: 18000000, baselineIntensity: 91.0, actualIntensity: 87.5 },
    { shipId: "SHIP018", year: 2024, cbGco2eq: -9500000, baselineIntensity: 91.0, actualIntensity: 94.0 },
    { shipId: "SHIP019", year: 2024, cbGco2eq: 11000000, baselineIntensity: 91.0, actualIntensity: 89.0 },
    { shipId: "SHIP020", year: 2024, cbGco2eq: 7200000, baselineIntensity: 91.0, actualIntensity: 89.9 },
    { shipId: "SHIP021", year: 2024, cbGco2eq: -4500000, baselineIntensity: 91.0, actualIntensity: 92.5 },
    { shipId: "SHIP022", year: 2024, cbGco2eq: 14500000, baselineIntensity: 91.0, actualIntensity: 88.3 },
    { shipId: "SHIP023", year: 2024, cbGco2eq: 19000000, baselineIntensity: 91.0, actualIntensity: 87.0 },
    { shipId: "SHIP024", year: 2024, cbGco2eq: -7000000, baselineIntensity: 91.0, actualIntensity: 93.8 },
    { shipId: "SHIP025", year: 2024, cbGco2eq: 10500000, baselineIntensity: 91.0, actualIntensity: 89.3 },
    
    // 2025 - Improved performance
    { shipId: "SHIP001", year: 2025, cbGco2eq: 18000000, baselineIntensity: 91.0, actualIntensity: 87.5 },
    { shipId: "SHIP002", year: 2025, cbGco2eq: -5000000, baselineIntensity: 91.0, actualIntensity: 92.0 },
    { shipId: "SHIP003", year: 2025, cbGco2eq: 14000000, baselineIntensity: 91.0, actualIntensity: 88.5 },
    { shipId: "SHIP004", year: 2025, cbGco2eq: 7000000, baselineIntensity: 91.0, actualIntensity: 89.8 },
    { shipId: "SHIP005", year: 2025, cbGco2eq: 22000000, baselineIntensity: 91.0, actualIntensity: 86.0 },
    { shipId: "SHIP006", year: 2025, cbGco2eq: -8000000, baselineIntensity: 91.0, actualIntensity: 93.5 },
    { shipId: "SHIP007", year: 2025, cbGco2eq: 25000000, baselineIntensity: 91.0, actualIntensity: 85.2 },
    { shipId: "SHIP008", year: 2025, cbGco2eq: 3000000, baselineIntensity: 91.0, actualIntensity: 90.5 },
    { shipId: "SHIP009", year: 2025, cbGco2eq: 19000000, baselineIntensity: 91.0, actualIntensity: 86.8 },
    { shipId: "SHIP010", year: 2025, cbGco2eq: 9000000, baselineIntensity: 91.0, actualIntensity: 89.2 },
    { shipId: "SHIP011", year: 2025, cbGco2eq: 26000000, baselineIntensity: 91.0, actualIntensity: 84.8 },
    { shipId: "SHIP012", year: 2025, cbGco2eq: -10000000, baselineIntensity: 91.0, actualIntensity: 94.2 },
    { shipId: "SHIP013", year: 2025, cbGco2eq: 12500000, baselineIntensity: 91.0, actualIntensity: 88.2 },
    { shipId: "SHIP014", year: 2025, cbGco2eq: -2000000, baselineIntensity: 91.0, actualIntensity: 91.8 },
    { shipId: "SHIP015", year: 2025, cbGco2eq: 16000000, baselineIntensity: 91.0, actualIntensity: 87.8 },
    { shipId: "SHIP016", year: 2025, cbGco2eq: 8000000, baselineIntensity: 91.0, actualIntensity: 89.5 },
    { shipId: "SHIP017", year: 2025, cbGco2eq: 21000000, baselineIntensity: 91.0, actualIntensity: 86.5 },
    { shipId: "SHIP018", year: 2025, cbGco2eq: -6000000, baselineIntensity: 91.0, actualIntensity: 92.8 },
    { shipId: "SHIP019", year: 2025, cbGco2eq: 15000000, baselineIntensity: 91.0, actualIntensity: 88.0 },
    { shipId: "SHIP020", year: 2025, cbGco2eq: 10500000, baselineIntensity: 91.0, actualIntensity: 89.0 },
    { shipId: "SHIP021", year: 2025, cbGco2eq: 1000000, baselineIntensity: 91.0, actualIntensity: 90.8 },
    { shipId: "SHIP022", year: 2025, cbGco2eq: 17000000, baselineIntensity: 91.0, actualIntensity: 87.5 },
    { shipId: "SHIP023", year: 2025, cbGco2eq: 23000000, baselineIntensity: 91.0, actualIntensity: 85.8 },
    { shipId: "SHIP024", year: 2025, cbGco2eq: -4000000, baselineIntensity: 91.0, actualIntensity: 92.2 },
    { shipId: "SHIP025", year: 2025, cbGco2eq: 13500000, baselineIntensity: 91.0, actualIntensity: 88.3 },
    
    // 2026 - Further improvements
    { shipId: "SHIP001", year: 2026, cbGco2eq: 21000000, baselineIntensity: 91.0, actualIntensity: 86.5 },
    { shipId: "SHIP002", year: 2026, cbGco2eq: -2000000, baselineIntensity: 91.0, actualIntensity: 91.5 },
    { shipId: "SHIP003", year: 2026, cbGco2eq: 17000000, baselineIntensity: 91.0, actualIntensity: 87.8 },
    { shipId: "SHIP004", year: 2026, cbGco2eq: 10000000, baselineIntensity: 91.0, actualIntensity: 89.0 },
    { shipId: "SHIP005", year: 2026, cbGco2eq: 25000000, baselineIntensity: 91.0, actualIntensity: 85.2 },
    { shipId: "SHIP006", year: 2026, cbGco2eq: -5000000, baselineIntensity: 91.0, actualIntensity: 92.8 },
    { shipId: "SHIP007", year: 2026, cbGco2eq: 28000000, baselineIntensity: 91.0, actualIntensity: 84.5 },
    { shipId: "SHIP008", year: 2026, cbGco2eq: 6000000, baselineIntensity: 91.0, actualIntensity: 90.0 },
    { shipId: "SHIP009", year: 2026, cbGco2eq: 22000000, baselineIntensity: 91.0, actualIntensity: 86.2 },
    { shipId: "SHIP010", year: 2026, cbGco2eq: 12000000, baselineIntensity: 91.0, actualIntensity: 88.7 },
    { shipId: "SHIP011", year: 2026, cbGco2eq: 29000000, baselineIntensity: 91.0, actualIntensity: 84.2 },
    { shipId: "SHIP012", year: 2026, cbGco2eq: -6500000, baselineIntensity: 91.0, actualIntensity: 93.2 },
    { shipId: "SHIP013", year: 2026, cbGco2eq: 15500000, baselineIntensity: 91.0, actualIntensity: 87.5 },
    { shipId: "SHIP014", year: 2026, cbGco2eq: 2000000, baselineIntensity: 91.0, actualIntensity: 90.7 },
    { shipId: "SHIP015", year: 2026, cbGco2eq: 19000000, baselineIntensity: 91.0, actualIntensity: 87.0 },
    { shipId: "SHIP016", year: 2026, cbGco2eq: 11000000, baselineIntensity: 91.0, actualIntensity: 88.9 },
    { shipId: "SHIP017", year: 2026, cbGco2eq: 24000000, baselineIntensity: 91.0, actualIntensity: 85.8 },
    { shipId: "SHIP018", year: 2026, cbGco2eq: -3000000, baselineIntensity: 91.0, actualIntensity: 91.8 },
    { shipId: "SHIP019", year: 2026, cbGco2eq: 18000000, baselineIntensity: 91.0, actualIntensity: 87.3 },
    { shipId: "SHIP020", year: 2026, cbGco2eq: 13000000, baselineIntensity: 91.0, actualIntensity: 88.5 },
    { shipId: "SHIP021", year: 2026, cbGco2eq: 5000000, baselineIntensity: 91.0, actualIntensity: 90.3 },
    { shipId: "SHIP022", year: 2026, cbGco2eq: 20000000, baselineIntensity: 91.0, actualIntensity: 86.8 },
    { shipId: "SHIP023", year: 2026, cbGco2eq: 26000000, baselineIntensity: 91.0, actualIntensity: 85.0 },
    { shipId: "SHIP024", year: 2026, cbGco2eq: -1000000, baselineIntensity: 91.0, actualIntensity: 91.2 },
    { shipId: "SHIP025", year: 2026, cbGco2eq: 16000000, baselineIntensity: 91.0, actualIntensity: 87.7 },
    
    // 2027 - Advanced efficiency
    { shipId: "SHIP001", year: 2027, cbGco2eq: 24000000, baselineIntensity: 91.0, actualIntensity: 85.8 },
    { shipId: "SHIP002", year: 2027, cbGco2eq: 1500000, baselineIntensity: 91.0, actualIntensity: 90.8 },
    { shipId: "SHIP003", year: 2027, cbGco2eq: 20000000, baselineIntensity: 91.0, actualIntensity: 86.9 },
    { shipId: "SHIP004", year: 2027, cbGco2eq: 13000000, baselineIntensity: 91.0, actualIntensity: 88.5 },
    { shipId: "SHIP005", year: 2027, cbGco2eq: 28000000, baselineIntensity: 91.0, actualIntensity: 84.5 },
    { shipId: "SHIP006", year: 2027, cbGco2eq: -2000000, baselineIntensity: 91.0, actualIntensity: 91.8 },
    { shipId: "SHIP007", year: 2027, cbGco2eq: 31000000, baselineIntensity: 91.0, actualIntensity: 83.8 },
    { shipId: "SHIP008", year: 2027, cbGco2eq: 9000000, baselineIntensity: 91.0, actualIntensity: 89.5 },
    { shipId: "SHIP009", year: 2027, cbGco2eq: 25000000, baselineIntensity: 91.0, actualIntensity: 85.5 },
    { shipId: "SHIP010", year: 2027, cbGco2eq: 15000000, baselineIntensity: 91.0, actualIntensity: 88.0 },
    { shipId: "SHIP011", year: 2027, cbGco2eq: 32000000, baselineIntensity: 91.0, actualIntensity: 83.5 },
    { shipId: "SHIP012", year: 2027, cbGco2eq: -4000000, baselineIntensity: 91.0, actualIntensity: 92.5 },
    { shipId: "SHIP013", year: 2027, cbGco2eq: 18500000, baselineIntensity: 91.0, actualIntensity: 87.2 },
    { shipId: "SHIP014", year: 2027, cbGco2eq: 5000000, baselineIntensity: 91.0, actualIntensity: 90.2 },
    { shipId: "SHIP015", year: 2027, cbGco2eq: 22000000, baselineIntensity: 91.0, actualIntensity: 86.3 },
    { shipId: "SHIP016", year: 2027, cbGco2eq: 14000000, baselineIntensity: 91.0, actualIntensity: 88.3 },
    { shipId: "SHIP017", year: 2027, cbGco2eq: 27000000, baselineIntensity: 91.0, actualIntensity: 85.0 },
    { shipId: "SHIP018", year: 2027, cbGco2eq: 500000, baselineIntensity: 91.0, actualIntensity: 90.9 },
    { shipId: "SHIP019", year: 2027, cbGco2eq: 21000000, baselineIntensity: 91.0, actualIntensity: 86.7 },
    { shipId: "SHIP020", year: 2027, cbGco2eq: 16000000, baselineIntensity: 91.0, actualIntensity: 87.8 },
    { shipId: "SHIP021", year: 2027, cbGco2eq: 8000000, baselineIntensity: 91.0, actualIntensity: 89.7 },
    { shipId: "SHIP022", year: 2027, cbGco2eq: 23000000, baselineIntensity: 91.0, actualIntensity: 86.0 },
    { shipId: "SHIP023", year: 2027, cbGco2eq: 29000000, baselineIntensity: 91.0, actualIntensity: 84.2 },
    { shipId: "SHIP024", year: 2027, cbGco2eq: 2500000, baselineIntensity: 91.0, actualIntensity: 90.5 },
    { shipId: "SHIP025", year: 2027, cbGco2eq: 19000000, baselineIntensity: 91.0, actualIntensity: 87.0 },
  ];

  for (const compliance of shipCompliances) {
    await prisma.shipCompliance.create({ data: compliance });
  }

  // Seed BankEntry records - Ships banking surplus credits for future use
  const bankEntries = [
    // 2024 Banking (ships with positive CB)
    { shipId: "SHIP001", year: 2024, amountGco2eq: 10000000, bankedYear: 2024 },
    { shipId: "SHIP003", year: 2024, amountGco2eq: 8000000, bankedYear: 2024 },
    { shipId: "SHIP004", year: 2024, amountGco2eq: 3000000, bankedYear: 2024 },
    { shipId: "SHIP005", year: 2024, amountGco2eq: 5000000, bankedYear: 2024 },
    { shipId: "SHIP007", year: 2024, amountGco2eq: 15000000, bankedYear: 2024 },
    { shipId: "SHIP009", year: 2024, amountGco2eq: 12000000, bankedYear: 2024 },
    { shipId: "SHIP010", year: 2024, amountGco2eq: 4000000, bankedYear: 2024 },
    { shipId: "SHIP011", year: 2024, amountGco2eq: 18000000, bankedYear: 2024 },
    { shipId: "SHIP013", year: 2024, amountGco2eq: 7000000, bankedYear: 2024 },
    { shipId: "SHIP015", year: 2024, amountGco2eq: 9000000, bankedYear: 2024 },
    { shipId: "SHIP016", year: 2024, amountGco2eq: 2500000, bankedYear: 2024 },
    { shipId: "SHIP017", year: 2024, amountGco2eq: 14000000, bankedYear: 2024 },
    { shipId: "SHIP019", year: 2024, amountGco2eq: 8500000, bankedYear: 2024 },
    { shipId: "SHIP020", year: 2024, amountGco2eq: 5500000, bankedYear: 2024 },
    { shipId: "SHIP022", year: 2024, amountGco2eq: 11000000, bankedYear: 2024 },
    { shipId: "SHIP023", year: 2024, amountGco2eq: 15500000, bankedYear: 2024 },
    { shipId: "SHIP025", year: 2024, amountGco2eq: 8000000, bankedYear: 2024 },
    
    // 2025 Banking (increased surpluses)
    { shipId: "SHIP001", year: 2025, amountGco2eq: 15000000, bankedYear: 2025 },
    { shipId: "SHIP003", year: 2025, amountGco2eq: 10000000, bankedYear: 2025 },
    { shipId: "SHIP004", year: 2025, amountGco2eq: 5000000, bankedYear: 2025 },
    { shipId: "SHIP005", year: 2025, amountGco2eq: 20000000, bankedYear: 2025 },
    { shipId: "SHIP007", year: 2025, amountGco2eq: 22000000, bankedYear: 2025 },
    { shipId: "SHIP008", year: 2025, amountGco2eq: 2000000, bankedYear: 2025 },
    { shipId: "SHIP009", year: 2025, amountGco2eq: 16000000, bankedYear: 2025 },
    { shipId: "SHIP010", year: 2025, amountGco2eq: 7000000, bankedYear: 2025 },
    { shipId: "SHIP011", year: 2025, amountGco2eq: 23000000, bankedYear: 2025 },
    { shipId: "SHIP013", year: 2025, amountGco2eq: 9500000, bankedYear: 2025 },
    { shipId: "SHIP015", year: 2025, amountGco2eq: 13000000, bankedYear: 2025 },
    { shipId: "SHIP016", year: 2025, amountGco2eq: 6000000, bankedYear: 2025 },
    { shipId: "SHIP017", year: 2025, amountGco2eq: 18000000, bankedYear: 2025 },
    { shipId: "SHIP019", year: 2025, amountGco2eq: 12000000, bankedYear: 2025 },
    { shipId: "SHIP020", year: 2025, amountGco2eq: 8500000, bankedYear: 2025 },
    { shipId: "SHIP021", year: 2025, amountGco2eq: 500000, bankedYear: 2025 },
    { shipId: "SHIP022", year: 2025, amountGco2eq: 14000000, bankedYear: 2025 },
    { shipId: "SHIP023", year: 2025, amountGco2eq: 20000000, bankedYear: 2025 },
    { shipId: "SHIP025", year: 2025, amountGco2eq: 11000000, bankedYear: 2025 },
    
    // 2026 Banking (growing surpluses)
    { shipId: "SHIP001", year: 2026, amountGco2eq: 18000000, bankedYear: 2026 },
    { shipId: "SHIP003", year: 2026, amountGco2eq: 14000000, bankedYear: 2026 },
    { shipId: "SHIP004", year: 2026, amountGco2eq: 8000000, bankedYear: 2026 },
    { shipId: "SHIP005", year: 2026, amountGco2eq: 22000000, bankedYear: 2026 },
    { shipId: "SHIP007", year: 2026, amountGco2eq: 25000000, bankedYear: 2026 },
    { shipId: "SHIP008", year: 2026, amountGco2eq: 4500000, bankedYear: 2026 },
    { shipId: "SHIP009", year: 2026, amountGco2eq: 19000000, bankedYear: 2026 },
    { shipId: "SHIP010", year: 2026, amountGco2eq: 10000000, bankedYear: 2026 },
    { shipId: "SHIP011", year: 2026, amountGco2eq: 26000000, bankedYear: 2026 },
    { shipId: "SHIP013", year: 2026, amountGco2eq: 13000000, bankedYear: 2026 },
    { shipId: "SHIP014", year: 2026, amountGco2eq: 1500000, bankedYear: 2026 },
    { shipId: "SHIP015", year: 2026, amountGco2eq: 16000000, bankedYear: 2026 },
    { shipId: "SHIP016", year: 2026, amountGco2eq: 9000000, bankedYear: 2026 },
    { shipId: "SHIP017", year: 2026, amountGco2eq: 21000000, bankedYear: 2026 },
    { shipId: "SHIP019", year: 2026, amountGco2eq: 15000000, bankedYear: 2026 },
    { shipId: "SHIP020", year: 2026, amountGco2eq: 11000000, bankedYear: 2026 },
    { shipId: "SHIP021", year: 2026, amountGco2eq: 3500000, bankedYear: 2026 },
    { shipId: "SHIP022", year: 2026, amountGco2eq: 17000000, bankedYear: 2026 },
    { shipId: "SHIP023", year: 2026, amountGco2eq: 23000000, bankedYear: 2026 },
    { shipId: "SHIP025", year: 2026, amountGco2eq: 13500000, bankedYear: 2026 },
    
    // 2027 Banking (maximum efficiency)
    { shipId: "SHIP001", year: 2027, amountGco2eq: 21000000, bankedYear: 2027 },
    { shipId: "SHIP002", year: 2027, amountGco2eq: 1000000, bankedYear: 2027 },
    { shipId: "SHIP003", year: 2027, amountGco2eq: 17000000, bankedYear: 2027 },
    { shipId: "SHIP004", year: 2027, amountGco2eq: 11000000, bankedYear: 2027 },
    { shipId: "SHIP005", year: 2027, amountGco2eq: 25000000, bankedYear: 2027 },
    { shipId: "SHIP007", year: 2027, amountGco2eq: 28000000, bankedYear: 2027 },
    { shipId: "SHIP008", year: 2027, amountGco2eq: 7500000, bankedYear: 2027 },
    { shipId: "SHIP009", year: 2027, amountGco2eq: 22000000, bankedYear: 2027 },
    { shipId: "SHIP010", year: 2027, amountGco2eq: 13000000, bankedYear: 2027 },
    { shipId: "SHIP011", year: 2027, amountGco2eq: 29000000, bankedYear: 2027 },
    { shipId: "SHIP013", year: 2027, amountGco2eq: 16000000, bankedYear: 2027 },
    { shipId: "SHIP014", year: 2027, amountGco2eq: 4000000, bankedYear: 2027 },
    { shipId: "SHIP015", year: 2027, amountGco2eq: 19000000, bankedYear: 2027 },
    { shipId: "SHIP016", year: 2027, amountGco2eq: 12000000, bankedYear: 2027 },
    { shipId: "SHIP017", year: 2027, amountGco2eq: 24000000, bankedYear: 2027 },
    { shipId: "SHIP018", year: 2027, amountGco2eq: 500000, bankedYear: 2027 },
    { shipId: "SHIP019", year: 2027, amountGco2eq: 18000000, bankedYear: 2027 },
    { shipId: "SHIP020", year: 2027, amountGco2eq: 14000000, bankedYear: 2027 },
    { shipId: "SHIP021", year: 2027, amountGco2eq: 6500000, bankedYear: 2027 },
    { shipId: "SHIP022", year: 2027, amountGco2eq: 20000000, bankedYear: 2027 },
    { shipId: "SHIP023", year: 2027, amountGco2eq: 26000000, bankedYear: 2027 },
    { shipId: "SHIP024", year: 2027, amountGco2eq: 2000000, bankedYear: 2027 },
    { shipId: "SHIP025", year: 2027, amountGco2eq: 16500000, bankedYear: 2027 },
  ];

  for (const bank of bankEntries) {
    await prisma.bankEntry.create({ data: bank });
  }

  // Seed Pool with members - One pool per year (unique constraint on year)
  // Each pool can have multiple members representing different ships
  
  // 2024 Pool - Global Maritime Consortium
  const pool2024 = await prisma.pool.create({
    data: {
      year: 2024,
      totalCb: 101000000, // Sum of all positive CBs minus deficits
      members: {
        create: [
          { shipId: "SHIP001", cbBefore: 15000000, cbAfter: 12500000 },
          { shipId: "SHIP002", cbBefore: -8000000, cbAfter: -5000000 },
          { shipId: "SHIP003", cbBefore: 12000000, cbAfter: 10000000 },
          { shipId: "SHIP004", cbBefore: 5000000, cbAfter: 7000000 },
          { shipId: "SHIP007", cbBefore: 20000000, cbAfter: 18000000 },
          { shipId: "SHIP008", cbBefore: -3000000, cbAfter: -1000000 },
          { shipId: "SHIP009", cbBefore: 17000000, cbAfter: 15000000 },
          { shipId: "SHIP011", cbBefore: 22000000, cbAfter: 20000000 },
          { shipId: "SHIP012", cbBefore: -15000000, cbAfter: -10000000 },
          { shipId: "SHIP014", cbBefore: -6000000, cbAfter: -3000000 },
          { shipId: "SHIP017", cbBefore: 18000000, cbAfter: 16500000 },
          { shipId: "SHIP019", cbBefore: 11000000, cbAfter: 10000000 },
        ],
      },
    },
  });

  // 2025 Pool - Expanded International Fleet
  const pool2025 = await prisma.pool.create({
    data: {
      year: 2025,
      totalCb: 151000000,
      members: {
        create: [
          { shipId: "SHIP001", cbBefore: 18000000, cbAfter: 16500000 },
          { shipId: "SHIP002", cbBefore: -5000000, cbAfter: -2000000 },
          { shipId: "SHIP003", cbBefore: 14000000, cbAfter: 12800000 },
          { shipId: "SHIP005", cbBefore: 22000000, cbAfter: 20500000 },
          { shipId: "SHIP007", cbBefore: 25000000, cbAfter: 23500000 },
          { shipId: "SHIP008", cbBefore: 3000000, cbAfter: 4500000 },
          { shipId: "SHIP009", cbBefore: 19000000, cbAfter: 17800000 },
          { shipId: "SHIP011", cbBefore: 26000000, cbAfter: 24500000 },
          { shipId: "SHIP012", cbBefore: -10000000, cbAfter: -6000000 },
          { shipId: "SHIP014", cbBefore: -2000000, cbAfter: 1000000 },
          { shipId: "SHIP015", cbBefore: 16000000, cbAfter: 15000000 },
          { shipId: "SHIP017", cbBefore: 21000000, cbAfter: 19800000 },
          { shipId: "SHIP018", cbBefore: -6000000, cbAfter: -3000000 },
          { shipId: "SHIP020", cbBefore: 10500000, cbAfter: 9800000 },
          { shipId: "SHIP023", cbBefore: 23000000, cbAfter: 22000000 },
        ],
      },
    },
  });

  // 2026 Pool - Advanced Efficiency Network
  const pool2026 = await prisma.pool.create({
    data: {
      year: 2026,
      totalCb: 184000000,
      members: {
        create: [
          { shipId: "SHIP001", cbBefore: 21000000, cbAfter: 20000000 },
          { shipId: "SHIP002", cbBefore: -2000000, cbAfter: 1000000 },
          { shipId: "SHIP003", cbBefore: 17000000, cbAfter: 16200000 },
          { shipId: "SHIP004", cbBefore: 10000000, cbAfter: 11500000 },
          { shipId: "SHIP005", cbBefore: 25000000, cbAfter: 24000000 },
          { shipId: "SHIP007", cbBefore: 28000000, cbAfter: 27000000 },
          { shipId: "SHIP008", cbBefore: 6000000, cbAfter: 7800000 },
          { shipId: "SHIP009", cbBefore: 22000000, cbAfter: 21200000 },
          { shipId: "SHIP010", cbBefore: 12000000, cbAfter: 11500000 },
          { shipId: "SHIP011", cbBefore: 29000000, cbAfter: 28000000 },
          { shipId: "SHIP013", cbBefore: 15500000, cbAfter: 14800000 },
          { shipId: "SHIP015", cbBefore: 19000000, cbAfter: 18200000 },
          { shipId: "SHIP017", cbBefore: 24000000, cbAfter: 23200000 },
          { shipId: "SHIP020", cbBefore: 13000000, cbAfter: 12500000 },
          { shipId: "SHIP022", cbBefore: 20000000, cbAfter: 19200000 },
          { shipId: "SHIP023", cbBefore: 26000000, cbAfter: 25000000 },
        ],
      },
    },
  });

  // 2027 Pool - Global Decarbonization Alliance
  const pool2027 = await prisma.pool.create({
    data: {
      year: 2027,
      totalCb: 215000000,
      members: {
        create: [
          { shipId: "SHIP001", cbBefore: 24000000, cbAfter: 23200000 },
          { shipId: "SHIP002", cbBefore: 1500000, cbAfter: 3500000 },
          { shipId: "SHIP003", cbBefore: 20000000, cbAfter: 19400000 },
          { shipId: "SHIP004", cbBefore: 13000000, cbAfter: 14800000 },
          { shipId: "SHIP005", cbBefore: 28000000, cbAfter: 27200000 },
          { shipId: "SHIP006", cbBefore: -2000000, cbAfter: 1500000 },
          { shipId: "SHIP007", cbBefore: 31000000, cbAfter: 30200000 },
          { shipId: "SHIP009", cbBefore: 25000000, cbAfter: 24400000 },
          { shipId: "SHIP010", cbBefore: 15000000, cbAfter: 14500000 },
          { shipId: "SHIP011", cbBefore: 32000000, cbAfter: 31200000 },
          { shipId: "SHIP012", cbBefore: -4000000, cbAfter: -1000000 },
          { shipId: "SHIP013", cbBefore: 18500000, cbAfter: 18000000 },
          { shipId: "SHIP015", cbBefore: 22000000, cbAfter: 21400000 },
          { shipId: "SHIP017", cbBefore: 27000000, cbAfter: 26400000 },
          { shipId: "SHIP019", cbBefore: 21000000, cbAfter: 20500000 },
          { shipId: "SHIP022", cbBefore: 23000000, cbAfter: 22500000 },
          { shipId: "SHIP023", cbBefore: 29000000, cbAfter: 28500000 },
          { shipId: "SHIP025", cbBefore: 19000000, cbAfter: 18600000 },
        ],
      },
    },
  });

  console.log("✅ Database seeded successfully!");
  console.log("  - 48 routes (4 vessel types × 3 fuel types × 4 years)");
  console.log("  - 100 ship compliance records (25 ships × 4 years)");
  console.log("  - 93 bank entries (progressive banking over 4 years)");
  console.log("  - 4 pools (one per year) with 61 total member relationships");
  console.log("  - Realistic scenarios: surplus/deficit ships, pooling benefits, year-over-year improvements");
}

main()
  .catch((e: Error) => {
    console.error(e);
    // eslint-disable-next-line no-process-exit
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
