import { z } from "zod";

const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());
const password = z
  .string()
  .min(10)
  .max(72)
  .refine((value) => Buffer.byteLength(value, "utf8") <= 72, "Password must be at most 72 bytes");

export const schemas = {
  register: z.object({
    name: z.string().trim().min(1).max(100),
    email,
    password,
  }).strict(),
  login: z.object({ email, password: z.string().min(1).max(72) }).strict(),
  taskCreate: z.object({
    title: z.string().trim().min(1).max(160),
    description: z.string().trim().max(2000).optional(),
    status: z.enum(["todo", "in_progress", "done"]).optional(),
    dueDate: z.union([z.iso.datetime(), z.null()]).optional(),
  }).strict(),
  taskUpdate: z.object({
    title: z.string().trim().min(1).max(160).optional(),
    description: z.string().trim().max(2000).optional(),
    status: z.enum(["todo", "in_progress", "done"]).optional(),
    dueDate: z.union([z.iso.datetime(), z.null()]).optional(),
  }).strict().refine((value) => Object.keys(value).length > 0),
  automationCreate: z.object({
    name: z.string().trim().min(1).max(120),
    trigger: z.enum(["Time-based", "Energy threshold", "Weather condition", "Price signal"]),
    devices: z.array(z.enum(["HVAC", "Lights", "EV Charger", "Sprinkler", "Dishwasher", "Boiler"])).max(6).optional(),
    enabled: z.boolean().optional(),
  }).strict(),
  automationUpdate: z.object({
    name: z.string().trim().min(1).max(120).optional(),
    trigger: z.enum(["Time-based", "Energy threshold", "Weather condition", "Price signal"]).optional(),
    devices: z.array(z.enum(["HVAC", "Lights", "EV Charger", "Sprinkler", "Dishwasher", "Boiler"])).max(6).optional(),
    enabled: z.boolean().optional(),
  }).strict().refine((value) => Object.keys(value).length > 0),
  profileUpdate: z.object({
    name: z.string().trim().min(1).max(100).optional(),
    address: z.string().trim().max(200).optional(),
    gridZone: z.string().trim().max(100).optional(),
    tariffRate: z.number().min(5).max(40).optional(),
    notifications: z.record(z.string().regex(/^[a-z-]+$/), z.boolean()).optional(),
  }).strict().refine((value) => Object.keys(value).length > 0),
  id: z.string().regex(/^[a-f\d]{24}$/i),
};

export function parse(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) {
    const error = new Error("Request validation failed");
    error.status = 400;
    error.details = result.error.issues.map(({ path, message }) => ({
      field: path.join("."),
      message,
    }));
    throw error;
  }
  return result.data;
}
