import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Prisma
export const prisma = new PrismaClient();

// Constants
const TARGET_INTENSITY_2025 = 89.3368;
const MJ_PER_TONNE_FUEL = 41000;

// ============ UTILITY FUNCTIONS ============

function successResponse<T>(res: Response, data: T, statusCode: number = 200) {
  res.status(statusCode).json({ success: true, data });
}

function errorResponse(res: Response, error: string, statusCode: number = 400) {
  res.status(statusCode).json({ success: false, error });
}

// ============ BUSINESS LOGIC ============

function computeCB(targetIntensity: number, actualIntensity: number, fuelConsumption: number): number {
  const energyInScope = fuelConsumption * MJ_PER_TONNE_FUEL;
  return (targetIntensity - actualIntensity) * energyInScope;
}

function generateInvoice(data: {
  invoiceNumber: string;
  userName: string;
  shipId: string;
  transactionType: 'BANKING' | 'APPLY_CREDITS';
  amount: number;
  year: number;
  cbBefore: number;
  cbAfter: number;
  date: Date;
}) {
  const invoice = {
    invoiceNumber: data.invoiceNumber,
    issueDate: data.date.toISOString(),
    userName: data.userName,
    shipId: data.shipId,
    transactionDetails: {
      type: data.transactionType,
      description: data.transactionType === 'BANKING' 
        ? 'Banking Surplus Compliance Credits' 
        : 'Applying Banked Compliance Credits',
      year: data.year,
      amount: parseFloat(data.amount.toFixed(2)),
      unit: 'gCO2eq',
    },
    complianceBalance: {
      before: parseFloat(data.cbBefore.toFixed(2)),
      after: parseFloat(data.cbAfter.toFixed(2)),
      change: parseFloat((data.cbAfter - data.cbBefore).toFixed(2)),
    },
    status: 'COMPLETED',
    generatedBy: 'FuelEU Maritime Compliance System',
    footer: 'This invoice confirms the completion of your compliance transaction.',
  };
  return invoice;
}

function compareRoute(baselineIntensity: number, comparisonIntensity: number, target: number = TARGET_INTENSITY_2025) {
  const percentDiff = ((comparisonIntensity / baselineIntensity) - 1) * 100;
  const compliant = comparisonIntensity <= target;
  const complianceGap = target - comparisonIntensity;
  return { percentDiff, compliant, complianceGap };
}

function allocatePoolMembers(members: Array<{ shipId: string; cbBefore: number }>) {
  const allocations = members.map((m) => ({ ...m, cbAfter: m.cbBefore }));
  const sorted = [...allocations].sort((a, b) => b.cbAfter - a.cbAfter);

  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].cbAfter <= 0) continue;
    for (let j = sorted.length - 1; j > i; j--) {
      if (sorted[j].cbAfter >= 0) continue;
      const transfer = Math.min(sorted[i].cbAfter, Math.abs(sorted[j].cbAfter));
      sorted[i].cbAfter -= transfer;
      sorted[j].cbAfter += transfer;
      if (sorted[i].cbAfter <= 0) break;
    }
  }
  return sorted;
}

// ============ API ENDPOINTS ============

// Health check
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Routes API
app.get("/routes", async (req: Request, res: Response) => {
  try {
    const { vesselType, fuelType, year } = req.query;
    const where: any = {};
    if (vesselType) where.vesselType = vesselType;
    if (fuelType) where.fuelType = fuelType;
    if (year) where.year = parseInt(year as string);

    const routes = await prisma.route.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    successResponse(res, routes);
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.post("/routes", async (req: Request, res: Response) => {
  try {
    const { routeId, vesselType, fuelType, year, ghgIntensity, fuelConsumption, distance, totalEmissions, isBaseline } = req.body;

    if (!routeId || !vesselType || !fuelType || !year || !ghgIntensity || !fuelConsumption || !distance || !totalEmissions) {
      return errorResponse(res, "Missing required fields", 400);
    }

    // Check if route with same combination already exists
    const existing = await prisma.route.findFirst({
      where: {
        year: parseInt(year),
        vesselType,
        fuelType,
      },
    });

    if (existing) {
      return errorResponse(res, `Route with year=${year}, vesselType=${vesselType}, fuelType=${fuelType} already exists`, 400);
    }

    const route = await prisma.route.create({
      data: {
        routeId,
        vesselType,
        fuelType,
        year: parseInt(year),
        ghgIntensity: parseFloat(ghgIntensity),
        fuelConsumption: parseFloat(fuelConsumption),
        distance: parseFloat(distance),
        totalEmissions: parseFloat(totalEmissions),
        isBaseline: isBaseline || false,
      },
    });

    successResponse(res, { message: "Route created successfully", route }, 201);
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.post("/routes/:id/baseline", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const route = await prisma.route.findUnique({ where: { id } });

    if (!route) return errorResponse(res, "Route not found", 404);

    await prisma.route.updateMany({
      where: {
        year: route.year,
        vesselType: route.vesselType,
        fuelType: route.fuelType,
        NOT: { id },
      },
      data: { isBaseline: false },
    });

    const updated = await prisma.route.update({
      where: { id },
      data: { isBaseline: true },
    });

    successResponse(res, { message: "Baseline set successfully", route: updated });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.get("/routes/comparison", async (req: Request, res: Response) => {
  try {
    const { year = 2024 } = req.query;
    const yearNum = parseInt(year as string);

    const baseline = await prisma.route.findFirst({
      where: { year: yearNum, isBaseline: true },
    });

    if (!baseline) return errorResponse(res, "No baseline route found", 404);

    const routes = await prisma.route.findMany({
      where: { year: yearNum, NOT: { id: baseline.id } },
    });

    const comparisons = routes.map((route) => {
      const comparison = compareRoute(baseline.ghgIntensity, route.ghgIntensity, TARGET_INTENSITY_2025);
      return {
        baseline: {
          routeId: baseline.routeId,
          ghgIntensity: baseline.ghgIntensity,
          vesselType: baseline.vesselType,
          fuelType: baseline.fuelType,
        },
        comparison: {
          id: route.id,
          routeId: route.routeId,
          vesselType: route.vesselType,
          fuelType: route.fuelType,
          ghgIntensity: route.ghgIntensity,
        },
        analysis: {
          target: TARGET_INTENSITY_2025,
          percentDiff: parseFloat(comparison.percentDiff.toFixed(2)),
          compliant: comparison.compliant,
          complianceGap: parseFloat(comparison.complianceGap.toFixed(2)),
        },
      };
    });

    successResponse(res, { year: yearNum, baselineRoute: baseline, comparisons });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

// Compliance API
app.get("/compliance/cb", async (req: Request, res: Response) => {
  try {
    const { shipId, year = 2024 } = req.query;

    if (!shipId) return errorResponse(res, "shipId is required", 400);

    const yearNum = parseInt(year as string);
    
    // Check if compliance data already exists in database
    const existing = await prisma.shipCompliance.findUnique({
      where: { shipId_year: { shipId: shipId as string, year: yearNum } },
    });

    if (existing) {
      // Return existing data from database without recalculating
      successResponse(res, {
        shipId: existing.shipId,
        year: existing.year,
        cb: parseFloat(existing.cbGco2eq.toFixed(2)),
        compliance: existing,
        target: TARGET_INTENSITY_2025,
        baseline: existing.baselineIntensity,
        actual: existing.actualIntensity,
        status: existing.cbGco2eq >= 0 ? "SURPLUS" : "DEFICIT",
      });
      return;
    }

    // If no data exists, create default entry
    const baseline = await prisma.route.findFirst({
      where: { year: yearNum, isBaseline: true },
    });

    if (!baseline) return errorResponse(res, "No baseline route found", 404);

    const cb = computeCB(TARGET_INTENSITY_2025, baseline.ghgIntensity, baseline.fuelConsumption);
    
    const compliance = await prisma.shipCompliance.create({
      data: {
        shipId: shipId as string,
        year: yearNum,
        cbGco2eq: cb,
        baselineIntensity: baseline.ghgIntensity,
        actualIntensity: baseline.ghgIntensity,
      },
    });

    successResponse(res, {
      shipId,
      year: yearNum,
      cb: parseFloat(cb.toFixed(2)),
      compliance,
      target: TARGET_INTENSITY_2025,
      baseline: baseline.ghgIntensity,
      actual: baseline.ghgIntensity,
      status: cb >= 0 ? "SURPLUS" : "DEFICIT",
    });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.post("/compliance/cb", async (req: Request, res: Response) => {
  try {
    const { shipId, year, baselineIntensity, actualIntensity, fuelConsumption } = req.body;

    if (!shipId || !year || !baselineIntensity || !actualIntensity || !fuelConsumption) {
      return errorResponse(res, "Missing required fields: shipId, year, baselineIntensity, actualIntensity, fuelConsumption", 400);
    }

    const yearNum = parseInt(year);

    // Check if record already exists
    const existing = await prisma.shipCompliance.findUnique({
      where: { shipId_year: { shipId, year: yearNum } },
    });

    if (existing) {
      return errorResponse(res, `Compliance record for ${shipId} in year ${yearNum} already exists`, 400);
    }

    const cb = computeCB(parseFloat(baselineIntensity), parseFloat(actualIntensity), parseFloat(fuelConsumption));

    const compliance = await prisma.shipCompliance.create({
      data: {
        shipId,
        year: yearNum,
        cbGco2eq: cb,
        baselineIntensity: parseFloat(baselineIntensity),
        actualIntensity: parseFloat(actualIntensity),
      },
    });

    successResponse(res, {
      message: "Compliance record created successfully",
      compliance: {
        ...compliance,
        cb: parseFloat(cb.toFixed(2)),
        status: cb >= 0 ? "SURPLUS" : "DEFICIT",
      },
    }, 201);
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.get("/compliance/adjusted-cb", async (req: Request, res: Response) => {
  try {
    const { shipId, year = 2024 } = req.query;

    if (!shipId) return errorResponse(res, "shipId is required", 400);

    const yearNum = parseInt(year as string);
    const compliance = await prisma.shipCompliance.findUnique({
      where: { shipId_year: { shipId: shipId as string, year: yearNum } },
    });

    if (!compliance) return errorResponse(res, "No compliance record found", 404);

    const bankEntries = await prisma.bankEntry.findMany({
      where: { shipId: shipId as string, year: { lt: yearNum } },
    });

    const totalBanked = bankEntries.reduce((sum, e) => sum + e.amountGco2eq, 0);
    const adjustedCB = compliance.cbGco2eq + totalBanked;

    successResponse(res, {
      shipId,
      year: yearNum,
      currentCB: parseFloat(compliance.cbGco2eq.toFixed(2)),
      bankedAmount: parseFloat(totalBanked.toFixed(2)),
      adjustedCB: parseFloat(adjustedCB.toFixed(2)),
      bankedEntries: bankEntries.length,
    });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

// Banking API
app.get("/banking/records", async (req: Request, res: Response) => {
  try {
    const { shipId, year } = req.query;

    if (!shipId) return errorResponse(res, "shipId is required", 400);

    const where: any = { shipId };
    if (year) where.year = parseInt(year as string);

    const records = await prisma.bankEntry.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    const totalBanked = records.reduce((sum, r) => sum + r.amountGco2eq, 0);

    successResponse(res, { shipId, records, totalBanked: parseFloat(totalBanked.toFixed(2)) });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.post("/banking/bank", async (req: Request, res: Response) => {
  try {
    const { shipId, year, amount, userName } = req.body;

    if (!shipId || !year || amount === undefined) {
      return errorResponse(res, "Missing required fields: shipId, year, amount", 400);
    }

    if (!userName) {
      return errorResponse(res, "userName is required for invoice generation", 400);
    }

    if (amount <= 0) return errorResponse(res, "Can only bank positive amounts", 400);

    const compliance = await prisma.shipCompliance.findUnique({
      where: { shipId_year: { shipId, year: parseInt(year) } },
    });

    if (!compliance) return errorResponse(res, "No compliance record found", 404);

    if (compliance.cbGco2eq < amount) {
      return errorResponse(res, `Insufficient CB to bank. Current CB: ${compliance.cbGco2eq}, requested: ${amount}`, 400);
    }

    const bankEntry = await prisma.bankEntry.create({
      data: {
        shipId,
        year: parseInt(year),
        amountGco2eq: amount,
        bankedYear: new Date().getFullYear(),
      },
    });

    const cbBefore = compliance.cbGco2eq;
    const cbAfter = compliance.cbGco2eq - amount;

    // Generate invoice
    const invoiceNumber = `INV-BANK-${Date.now()}-${shipId}`;
    const invoice = generateInvoice({
      invoiceNumber,
      userName,
      shipId,
      transactionType: 'BANKING',
      amount,
      year: parseInt(year),
      cbBefore,
      cbAfter,
      date: new Date(),
    });

    successResponse(res, {
      message: "Surplus banked successfully",
      cbBefore: parseFloat(cbBefore.toFixed(2)),
      banked: parseFloat(amount.toFixed(2)),
      cbAfter: parseFloat(cbAfter.toFixed(2)),
      bankEntry,
      invoice,
    });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.post("/banking/apply", async (req: Request, res: Response) => {
  try {
    const { shipId, year, amount, userName } = req.body;

    if (!shipId || !year || amount === undefined) {
      return errorResponse(res, "Missing required fields: shipId, year, amount", 400);
    }

    if (!userName) {
      return errorResponse(res, "userName is required for invoice generation", 400);
    }

    if (amount <= 0) return errorResponse(res, "Can only apply positive amounts", 400);

    const compliance = await prisma.shipCompliance.findUnique({
      where: { shipId_year: { shipId, year: parseInt(year) } },
    });

    if (!compliance) return errorResponse(res, "No compliance record found", 404);

    const bankEntries = await prisma.bankEntry.findMany({
      where: { shipId, year: { lt: parseInt(year) } },
    });

    let availableBanked = bankEntries.reduce((sum, e) => sum + e.amountGco2eq, 0);

    if (availableBanked < amount) {
      return errorResponse(res, `Insufficient banked surplus. Available: ${availableBanked}, requested: ${amount}`, 400);
    }

    let remainingAmount = amount;
    for (const entry of bankEntries) {
      if (remainingAmount <= 0) break;
      const deduct = Math.min(entry.amountGco2eq, remainingAmount);
      await prisma.bankEntry.update({
        where: { id: entry.id },
        data: { amountGco2eq: entry.amountGco2eq - deduct },
      });
      remainingAmount -= deduct;
    }

    const cbBefore = compliance.cbGco2eq;
    const cbAfter = cbBefore + amount;

    await prisma.shipCompliance.update({
      where: { id: compliance.id },
      data: { cbGco2eq: cbAfter },
    });

    // Generate invoice
    const invoiceNumber = `INV-APPLY-${Date.now()}-${shipId}`;
    const invoice = generateInvoice({
      invoiceNumber,
      userName,
      shipId,
      transactionType: 'APPLY_CREDITS',
      amount,
      year: parseInt(year),
      cbBefore,
      cbAfter,
      date: new Date(),
    });

    successResponse(res, {
      message: "Surplus applied successfully",
      cbBefore: parseFloat(cbBefore.toFixed(2)),
      applied: parseFloat(amount.toFixed(2)),
      cbAfter: parseFloat(cbAfter.toFixed(2)),
      invoice,
    });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

// Pooling API
app.get("/pools", async (req: Request, res: Response) => {
  try {
    const { year = 2024 } = req.query;
    const yearNum = parseInt(year as string);

    const pools = await prisma.pool.findMany({
      where: { year: yearNum },
      include: { members: true },
      orderBy: { createdAt: "desc" },
    });

    successResponse(res, { year: yearNum, pools, totalPools: pools.length });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

app.post("/pools", async (req: Request, res: Response) => {
  try {
    const { year, shipIds } = req.body;

    if (!year || !shipIds || !Array.isArray(shipIds) || shipIds.length < 2) {
      return errorResponse(res, "year and at least 2 shipIds required", 400);
    }

    const yearNum = parseInt(year);

    const compliances = await prisma.shipCompliance.findMany({
      where: { shipId: { in: shipIds }, year: yearNum },
    });

    if (compliances.length !== shipIds.length) {
      return errorResponse(res, "Not all ships have compliance records for this year", 404);
    }

    const memberData = compliances.map((c) => ({
      shipId: c.shipId,
      cbBefore: c.cbGco2eq,
    }));

    const allocated = allocatePoolMembers(memberData);

    let totalCb = 0;
    const errors: string[] = [];

    allocated.forEach((member) => {
      totalCb += member.cbAfter;
      if (member.cbBefore < 0 && member.cbAfter < member.cbBefore) {
        errors.push(`Ship ${member.shipId}: deficit worsened from ${member.cbBefore} to ${member.cbAfter}`);
      }
      if (member.cbBefore > 0 && member.cbAfter < 0) {
        errors.push(`Ship ${member.shipId}: surplus ship went negative`);
      }
    });

    if (totalCb < 0) {
      errors.push(`Pool total CB is negative: ${totalCb}`);
    }

    if (errors.length > 0) {
      return errorResponse(res, `Pool validation failed: ${errors.join("; ")}`, 400);
    }

    const pool = await prisma.pool.create({
      data: {
        year: yearNum,
        totalCb,
        members: {
          create: allocated.map((m) => ({
            shipId: m.shipId,
            cbBefore: m.cbBefore,
            cbAfter: m.cbAfter,
          })),
        },
      },
      include: { members: true },
    });

    for (const member of allocated) {
      await prisma.shipCompliance.update({
        where: { shipId_year: { shipId: member.shipId, year: yearNum } },
        data: { cbGco2eq: member.cbAfter },
      });
    }

    successResponse(res, {
      message: "Pool created successfully",
      pool: {
        id: pool.id,
        year: pool.year,
        totalCb: parseFloat(pool.totalCb.toFixed(2)),
        members: pool.members.map((m) => ({
          ...m,
          cbBefore: parseFloat(m.cbBefore.toFixed(2)),
          cbAfter: parseFloat(m.cbAfter.toFixed(2)),
        })),
      },
    });
  } catch (error: any) {
    errorResponse(res, error.message, 500);
  }
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("[Error]", err);
  res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log("✅ Database connected via Prisma");
  console.log(`\nTry: curl http://localhost:${port}/health`);
});

export default app;