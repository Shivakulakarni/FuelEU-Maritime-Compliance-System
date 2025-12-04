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
  const routes: RouteData[] = [
    {
      routeId: "R001",
      vesselType: "Container",
      fuelType: "HFO",
      year: 2024,
      ghgIntensity: 91.0,
      fuelConsumption: 5000,
      distance: 12000,
      totalEmissions: 4500,
      isBaseline: true,
    },
    {
      routeId: "R002",
      vesselType: "BulkCarrier",
      fuelType: "LNG",
      year: 2024,
      ghgIntensity: 88.0,
      fuelConsumption: 4800,
      distance: 11500,
      totalEmissions: 4200,
      isBaseline: false,
    },
    {
      routeId: "R003",
      vesselType: "Tanker",
      fuelType: "MGO",
      year: 2024,
      ghgIntensity: 93.5,
      fuelConsumption: 5100,
      distance: 12500,
      totalEmissions: 4700,
      isBaseline: false,
    },
    {
      routeId: "R004",
      vesselType: "RoRo",
      fuelType: "HFO",
      year: 2024,
      ghgIntensity: 89.2,
      fuelConsumption: 4900,
      distance: 11800,
      totalEmissions: 4300,
      isBaseline: false,
    },
    {
      routeId: "R005",
      vesselType: "Container",
      fuelType: "LNG",
      year: 2024,
      ghgIntensity: 90.5,
      fuelConsumption: 4950,
      distance: 11900,
      totalEmissions: 4400,
      isBaseline: false,
    },
    {
      routeId: "R006",
      vesselType: "Container",
      fuelType: "HFO",
      year: 2025,
      ghgIntensity: 87.5,
      fuelConsumption: 4700,
      distance: 13200,
      totalEmissions: 4100,
      isBaseline: false,
    },
    {
      routeId: "R007",
      vesselType: "BulkCarrier",
      fuelType: "MGO",
      year: 2025,
      ghgIntensity: 92.0,
      fuelConsumption: 5200,
      distance: 10800,
      totalEmissions: 4750,
      isBaseline: false,
    },
    {
      routeId: "R008",
      vesselType: "Tanker",
      fuelType: "LNG",
      year: 2025,
      ghgIntensity: 86.0,
      fuelConsumption: 4600,
      distance: 12800,
      totalEmissions: 3950,
      isBaseline: false,
    },
    {
      routeId: "R009",
      vesselType: "RoRo",
      fuelType: "MGO",
      year: 2025,
      ghgIntensity: 88.5,
      fuelConsumption: 4850,
      distance: 11600,
      totalEmissions: 4280,
      isBaseline: false,
    },
    {
      routeId: "R010",
      vesselType: "Container",
      fuelType: "LNG",
      year: 2025,
      ghgIntensity: 85.2,
      fuelConsumption: 4500,
      distance: 13500,
      totalEmissions: 3830,
      isBaseline: false,
    },
  ];

  for (const route of routes) {
    await prisma.route.create({
      data: route,
    });
  }

  // Seed ShipCompliance records
  const shipCompliances = [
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
  ];

  for (const compliance of shipCompliances) {
    await prisma.shipCompliance.create({ data: compliance });
  }

  // Seed BankEntry records
  const bankEntries = [
    { shipId: "SHIP001", year: 2024, amountGco2eq: 10000000, bankedYear: 2024 },
    { shipId: "SHIP003", year: 2024, amountGco2eq: 8000000, bankedYear: 2024 },
    { shipId: "SHIP004", year: 2024, amountGco2eq: 3000000, bankedYear: 2024 },
    { shipId: "SHIP005", year: 2024, amountGco2eq: 5000000, bankedYear: 2024 },
    { shipId: "SHIP007", year: 2024, amountGco2eq: 15000000, bankedYear: 2024 },
    { shipId: "SHIP009", year: 2024, amountGco2eq: 12000000, bankedYear: 2024 },
    { shipId: "SHIP010", year: 2024, amountGco2eq: 4000000, bankedYear: 2024 },
    { shipId: "SHIP001", year: 2025, amountGco2eq: 15000000, bankedYear: 2025 },
    { shipId: "SHIP003", year: 2025, amountGco2eq: 10000000, bankedYear: 2025 },
    { shipId: "SHIP004", year: 2025, amountGco2eq: 5000000, bankedYear: 2025 },
    { shipId: "SHIP005", year: 2025, amountGco2eq: 20000000, bankedYear: 2025 },
    { shipId: "SHIP007", year: 2025, amountGco2eq: 22000000, bankedYear: 2025 },
    { shipId: "SHIP009", year: 2025, amountGco2eq: 16000000, bankedYear: 2025 },
    { shipId: "SHIP010", year: 2025, amountGco2eq: 7000000, bankedYear: 2025 },
  ];

  for (const bank of bankEntries) {
    await prisma.bankEntry.create({ data: bank });
  }

  // Seed Pool with members
  const pool2024 = await prisma.pool.create({
    data: {
      year: 2024,
      totalCb: 24000000,
      members: {
        create: [
          { shipId: "SHIP001", cbBefore: 15000000, cbAfter: 12000000 },
          { shipId: "SHIP002", cbBefore: -8000000, cbAfter: -5000000 },
          { shipId: "SHIP003", cbBefore: 12000000, cbAfter: 10000000 },
          { shipId: "SHIP004", cbBefore: 5000000, cbAfter: 7000000 },
        ],
      },
    },
  });

  console.log("✅ Database seeded successfully!");
  console.log("  - 10 routes");
  console.log("  - 20 ship compliance records (10 ships × 2 years)");
  console.log("  - 14 bank entries");
  console.log("  - 1 pool with 4 members");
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
