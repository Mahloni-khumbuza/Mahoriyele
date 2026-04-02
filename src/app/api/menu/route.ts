import { NextRequest, NextResponse } from "next/server";
import { menuStore, generateId, type MenuItem } from "@/lib/db";

// ─── GET /api/menu ─────────────────────────────────────────────────────────
// Optionally filter by category
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const availableOnly = searchParams.get("available") === "true";

  let items = [...menuStore];
  if (category) items = items.filter((i) => i.category.toLowerCase() === category.toLowerCase());
  if (availableOnly) items = items.filter((i) => i.available);

  const categories = [...new Set(menuStore.map((i) => i.category))];

  return NextResponse.json({
    success: true,
    categories,
    count: items.length,
    data: items,
  });
}

// ─── POST /api/menu ─────────────────────────────────────────────────────────
// Add a new menu item (admin use)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { category, name, weight, price, available = true } = body;

    if (!category || !name || price === undefined) {
      return NextResponse.json(
        { success: false, error: "category, name and price are required" },
        { status: 400 }
      );
    }

    if (typeof price !== "number" || price < 0) {
      return NextResponse.json(
        { success: false, error: "price must be a non-negative number" },
        { status: 400 }
      );
    }

    const item: MenuItem = {
      id: generateId("mi"),
      category: category.trim(),
      name: name.trim(),
      weight: weight?.trim(),
      price,
      available,
    };

    menuStore.push(item);
    return NextResponse.json({ success: true, data: item }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }
}
