import { NextRequest, NextResponse } from "next/server";
import { packagesStore, generateId, type ServicePackage } from "@/lib/db";

// ─── GET /api/services ─────────────────────────────────────────────────────
// Returns all service packages, optionally filtered by serviceType
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type"); // carwash | pool | carservice

  let packages = [...packagesStore];
  if (type) {
    packages = packages.filter((p) => p.serviceType === type);
  }

  const grouped = packages.reduce<Record<string, ServicePackage[]>>((acc, pkg) => {
    if (!acc[pkg.serviceType]) acc[pkg.serviceType] = [];
    acc[pkg.serviceType].push(pkg);
    return acc;
  }, {});

  return NextResponse.json({
    success: true,
    count: packages.length,
    grouped,
    data: packages,
  });
}

// ─── POST /api/services ─────────────────────────────────────────────────────
// Add a new service package (admin)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { serviceType, name, price, duration, description, features } = body;

    const validTypes = ["carwash", "pool", "carservice"];
    if (!serviceType || !validTypes.includes(serviceType)) {
      return NextResponse.json(
        { success: false, error: `serviceType must be one of: ${validTypes.join(", ")}` },
        { status: 400 }
      );
    }
    if (!name || price === undefined || !description) {
      return NextResponse.json(
        { success: false, error: "name, price and description are required" },
        { status: 400 }
      );
    }

    const pkg: ServicePackage = {
      id: generateId("sp"),
      serviceType,
      name: name.trim(),
      price: Number(price),
      duration: duration?.trim(),
      description: description.trim(),
      features: Array.isArray(features) ? features : [],
    };

    packagesStore.push(pkg);
    return NextResponse.json({ success: true, data: pkg }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }
}
