import { randomInt } from "crypto";

export const statusLabels: Record<string, string> = {
  CREATED: "Shipment Created", RECEIVED: "Shipment Received", PROCESSING: "Processing",
  IN_TRANSIT: "In Transit", AT_SORTING_FACILITY: "Arrived at Sorting Facility",
  OUT_FOR_DELIVERY: "Out for Delivery", DELIVERED: "Delivered",
  DELIVERY_ATTEMPT_FAILED: "Delivery Attempt Failed", ON_HOLD: "On Hold",
  RETURNED_TO_SENDER: "Returned to Sender", DRAFT: "Draft",
};

export function generateTrackingCandidate(prefix = process.env.TRACKING_PREFIX || "FS") {
  return `${prefix.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4)}${randomInt(100_000_000, 1_000_000_000)}`;
}

export async function generateUniqueTrackingNumber(exists: (value: string) => Promise<boolean>, prefix?: string) {
  for (let i = 0; i < 10; i++) {
    const candidate = generateTrackingCandidate(prefix);
    if (!(await exists(candidate))) return candidate;
  }
  throw new Error("Unable to generate a unique tracking number");
}

export function normalizeIdentifier(value: string) { return value.trim().toUpperCase(); }
