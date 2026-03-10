import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { CartData, ShippingAddress } from "@/types";

type CheckoutState = {
  cart: CartData | null;
  addresses: ShippingAddress[];
  selectedAddressId: string | null;
};

const STORAGE_DIR = path.join(process.cwd(), "storage");
const STORAGE_FILE = path.join(STORAGE_DIR, "checkout-state.json");

function emptyState(): CheckoutState {
  return {
    cart: null,
    addresses: [],
    selectedAddressId: null,
  };
}

async function readState(): Promise<CheckoutState> {
  try {
    const raw = await fs.readFile(STORAGE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as CheckoutState;
    return sanitizeState(parsed);
  } catch {
    return emptyState();
  }
}

async function writeState(next: CheckoutState): Promise<void> {
  await fs.mkdir(STORAGE_DIR, { recursive: true });
  await fs.writeFile(STORAGE_FILE, JSON.stringify(sanitizeState(next), null, 2), "utf-8");
}

function sanitizeState(input: Partial<CheckoutState> | null | undefined): CheckoutState {
  const safeAddresses = Array.isArray(input?.addresses)
    ? input.addresses
        .filter((entry): entry is ShippingAddress => Boolean(entry && typeof entry === "object"))
        .map((entry) => ({
          id: String(entry.id ?? ""),
          fullName: String(entry.fullName ?? ""),
          email: String(entry.email ?? ""),
          phone: String(entry.phone ?? ""),
          pinCode: String(entry.pinCode ?? ""),
          city: String(entry.city ?? ""),
          state: String(entry.state ?? ""),
        }))
        .filter((entry) => entry.id.trim().length > 0)
    : [];

  const selectedAddressId =
    typeof input?.selectedAddressId === "string" && input.selectedAddressId.trim().length > 0
      ? input.selectedAddressId
      : null;

  const safeCart = input?.cart && typeof input.cart === "object" ? (input.cart as CartData) : null;

  return {
    cart: safeCart,
    addresses: safeAddresses,
    selectedAddressId,
  };
}

export async function GET() {
  const current = await readState();
  return NextResponse.json(current);
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as Partial<CheckoutState>;
    const next = sanitizeState(body);
    await writeState(next);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}
