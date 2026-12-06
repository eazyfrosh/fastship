import { z } from "zod";

export const statusEnum = z.enum(["CREATED","RECEIVED","PROCESSING","IN_TRANSIT","AT_SORTING_FACILITY","OUT_FOR_DELIVERY","DELIVERED","DELIVERY_ATTEMPT_FAILED","ON_HOLD","RETURNED_TO_SENDER","DRAFT"]);
export const shipmentSchema = z.object({
  trackingNumber: z.string().trim().max(30).optional(),
  waybillNumber: z.string().trim().max(60).optional().or(z.literal("")),
  manifestNumber: z.string().trim().max(60).optional().or(z.literal("")),
  description: z.string().trim().min(2).max(200), category: z.string().trim().min(2).max(80),
  weight: z.number().positive().max(100000), shippingMethod: z.string().trim().min(2).max(80),
  origin: z.string().trim().min(2).max(120), destination: z.string().trim().min(2).max(120),
  estimatedDelivery: z.string().optional().or(z.literal("")), currentStatus: statusEnum,
  senderName: z.string().trim().min(2).max(100), senderEmail: z.email(), senderPhone: z.string().trim().min(7).max(30), senderAddress: z.string().trim().min(5).max(300),
  receiverName: z.string().trim().min(2).max(100), receiverEmail: z.email(), receiverPhone: z.string().trim().min(7).max(30), receiverAddress: z.string().trim().min(5).max(300),
  isDraft: z.boolean().optional(),
});
export const eventSchema = z.object({ status: statusEnum, location: z.string().min(2).max(120), description: z.string().min(2).max(300), eventTime: z.string().datetime() });
export const trackingQuerySchema = z.object({ mode: z.enum(["tracking","waybill","manifest"]), value: z.string().trim().min(4).max(60) });
