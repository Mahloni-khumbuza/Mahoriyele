/**
 * In-memory database layer.
 * In production, replace with a real DB (PostgreSQL / MongoDB / Supabase).
 */

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  weight?: string;
  price: number;
  available: boolean;
}

export interface ServicePackage {
  id: string;
  serviceType: "carwash" | "pool" | "carservice";
  name: string;
  price: number;
  duration?: string;
  description: string;
  features: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

// ---------------------------------------------------------------------------
// In-memory stores (reset on server restart — use a real DB in production)
// ---------------------------------------------------------------------------
export const bookingsStore: Booking[] = [];
export const contactStore: ContactMessage[] = [];

export const menuStore: MenuItem[] = [
  { id: "b1", category: "Beef", name: "T-Bone Steak", weight: "400g", price: 220, available: true },
  { id: "b2", category: "Beef", name: "Beef Ribs (Full Rack)", weight: "800g", price: 280, available: true },
  { id: "b3", category: "Beef", name: "Beef Sausage (Boerewors)", weight: "300g", price: 90, available: true },
  { id: "b4", category: "Beef", name: "Beef Strips", weight: "250g", price: 130, available: true },
  { id: "c1", category: "Chicken", name: "Half Chicken (Peri-Peri)", weight: "½ bird", price: 110, available: true },
  { id: "c2", category: "Chicken", name: "Full Chicken", weight: "Full bird", price: 200, available: true },
  { id: "c3", category: "Chicken", name: "Chicken Wings", weight: "500g", price: 95, available: true },
  { id: "c4", category: "Chicken", name: "Chicken Feet (Walkie-Talkies)", weight: "300g", price: 55, available: true },
  { id: "s1", category: "Sides", name: "Pap & Vleis", price: 40, available: true },
  { id: "s2", category: "Sides", name: "Chakalaka", price: 30, available: true },
  { id: "s3", category: "Sides", name: "Coleslaw", price: 25, available: true },
  { id: "s4", category: "Sides", name: "Braai Bread", price: 20, available: true },
];

export const packagesStore: ServicePackage[] = [
  // Car Wash
  {
    id: "cw1", serviceType: "carwash", name: "Quick Rinse", price: 80, duration: "20 min",
    description: "Fast exterior clean for a spotless finish.",
    features: ["Exterior wash", "Tyre shine", "Window wipe"],
  },
  {
    id: "cw2", serviceType: "carwash", name: "Full Valet", price: 220, duration: "90 min",
    description: "Complete inside-out clean with wax protection.",
    features: ["Full exterior wash & wax", "Interior vacuum & wipe", "Dashboard polish", "Carpet shampoo", "Tyre shine"],
  },
  {
    id: "cw3", serviceType: "carwash", name: "Premium Detail", price: 450, duration: "3 hrs",
    description: "Showroom-quality deep detail treatment.",
    features: ["Everything in Full Valet", "Clay bar treatment", "Paint correction", "Leather conditioning", "Engine bay clean", "Odour elimination"],
  },
  // Pool
  {
    id: "p1", serviceType: "pool", name: "Day Pass – Adult", price: 100,
    description: "Full day access to the pool complex.",
    features: ["Unlimited pool access", "Changing rooms", "Towel hire available"],
  },
  {
    id: "p2", serviceType: "pool", name: "Day Pass – Child", price: 50,
    description: "For children under 12.",
    features: ["Supervised kids zone", "Splash area", "Life guard on duty"],
  },
  {
    id: "p3", serviceType: "pool", name: "Private Cabana (½ day)", price: 400,
    description: "Reserved cabana for up to 6 guests.",
    features: ["Private cabana", "Poolside service", "Up to 6 guests"],
  },
  {
    id: "p4", serviceType: "pool", name: "Private Pool Hire", price: 1500,
    description: "Exclusive pool access for events and groups.",
    features: ["Exclusive pool", "Up to 30 guests", "Dedicated attendant", "Full day access"],
  },
  // Car Service
  {
    id: "cs1", serviceType: "carservice", name: "Oil & Filter Change", price: 350,
    description: "Full oil and filter replacement.",
    features: ["Engine oil replacement", "Oil filter change", "Top-up fluids"],
  },
  {
    id: "cs2", serviceType: "carservice", name: "Tyre Service", price: 200,
    description: "Rotation, balancing, and inspection.",
    features: ["Tyre rotation", "Wheel balancing", "Inflation check"],
  },
  {
    id: "cs3", serviceType: "carservice", name: "Brake Service", price: 600,
    description: "Brake pad and rotor inspection and replacement.",
    features: ["Pad replacement", "Rotor inspection", "Brake fluid check"],
  },
  {
    id: "cs4", serviceType: "carservice", name: "Full Diagnostics", price: 300,
    description: "OBD-II scan for fault codes.",
    features: ["OBD-II scan", "System health report", "Fault code clearing"],
  },
  {
    id: "cs5", serviceType: "carservice", name: "Full Service Package", price: 1200,
    description: "Comprehensive annual service.",
    features: ["All fluid changes", "Filter replacements", "Belt inspection", "Full system check"],
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
export function generateId(prefix = "id"): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
