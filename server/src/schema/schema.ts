import { pgTable, text, serial, integer, boolean, timestamp, real, varchar, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const estimates = pgTable("estimates", {
  id: serial("id").primaryKey(),
  projectType: text("project_type").notNull(),
  area: integer("area").notNull(),
  materialQuality: text("material_quality").notNull(),
  timeline: text("timeline"),
  description: text("description"),
  estimatedCost: real("estimated_cost").notNull(),

  // Material details (JSON string)
  materials: text("materials"),

  // Labor details
  laborWorkers: integer("labor_workers"),
  laborHours: integer("labor_hours"),
  laborRate: real("labor_rate"),
  tradeType: text("trade_type"),

  // Project factors
  demolitionRequired: boolean("demolition_required").default(false),
  permitNeeded: boolean("permit_needed").default(false),
  siteAccess: text("site_access"),
  timelineSensitivity: text("timeline_sensitivity"),

  // Cost breakdown
  laborCost: real("labor_cost"),
  materialCost: real("material_cost"),
  permitCost: real("permit_cost"),
  equipmentCost: real("equipment_cost"),
  overheadCost: real("overhead_cost"),
  softCosts: real("soft_costs"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const schedules = pgTable("schedules", {
  id: serial("id").primaryKey(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  company: text("company"),
  address: text("address").notNull(),
  city: text("city").notNull(),
  zipCode: text("zip_code").notNull(),
  inspectionType: text("inspection_type").notNull(),
  priority: text("priority").notNull().default("standard"),
  preferredDate: text("preferred_date").notNull(),
  preferredTime: text("preferred_time").notNull(),
  notes: text("notes"),
  notifications: text("notifications").array(),
  status: text("status").notNull().default("scheduled"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// export const insertEstimateSchema = createInsertSchema(estimates).omit({
//   id: true,
//   createdAt: true,
// }).extend({
//   timeline: z.string().min(1, "Timeline is required"),
//   description: z.string().min(1, "Description is required"),
//   materials: z.string().optional(),
//   laborWorkers: z.number().min(1, "At least 1 worker required").optional(),
//   laborHours: z.number().min(1, "Labor hours required").optional(),
//   laborRate: z.number().min(1, "Labor rate required").optional(),
//   tradeType: z.string().optional(),
//   demolitionRequired: z.boolean().optional(),
//   permitNeeded: z.boolean().optional(),
//   siteAccess: z.string().optional(),
//   timelineSensitivity: z.string().optional(),
// });



export const insertEstimateSchema = z.object({
  projectName: z.string(),
  clientName: z.string(),
  projectAddress: z.string(),
  projectType: z.string(),
  squareFootage: z.number(),
  materialQuality: z.string().optional(),
  timeline: z.string(),
  laborWorkers: z.number().int(),
  laborHours: z.number(),
  laborRate: z.number(),
  equipmentCost: z.number(),
  overheadCost: z.number(),
  scopeDetails: z.string(),
  estimatedTimeline: z.string(),
  laborAvailability: z.string().optional(),
  structuralChange: z.boolean(),
  electricalWork: z.boolean(),
  plumbingWork: z.boolean(),
  budgetRange: z.number(),
  priority: z.string().optional(),
  existingConditions: z.string().optional(),
  financingType: z.string().optional(),
  clientType: z.string().optional(),
  preferredVendors: z.string().optional(),
  area: z.number(),
  description: z.string(),
  materialCost: z.number(),
  laborCost: z.number(),
  permitCost: z.number(),
  softCosts: z.number(),
  estimatedCost: z.number(),
});

export const insertScheduleSchema = z.object({
  contactName: z.string().min(1, "Contact name is required"),
  email: z.string().email("Invalid email format"),
  phone: z.string().min(1, "Phone number is required"),
  company: z.string().optional().nullable(),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  zipCode: z.string().min(1, "Zip code is required"),
  inspectionType: z.string().min(1, "Inspection type is required"),
  priority: z.string().default("standard"),
  preferredDate: z.string().min(1, "Preferred date is required"),
  preferredTime: z.string().min(1, "Preferred time is required"),
  notes: z.string().optional().nullable(),
  notifications: z.array(z.string()).optional(),
});

export type InsertEstimate = z.infer<typeof insertEstimateSchema>;
export type Estimate = typeof estimates.$inferSelect;
export type InsertSchedule = z.infer<typeof insertScheduleSchema>;
export type Schedule = typeof schedules.$inferSelect;

// Lead tracking for new business opportunities
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  zipCode: text("zip_code").notNull(),
  projectType: text("project_type").notNull(),
  status: text("status").notNull().default("new"), // new, follow-up, in-review, cold
  source: text("source").notNull().default("estimate-form"), // estimate-form, referral, etc
  notes: text("notes"),
  estimatedValue: real("estimated_value"),
  followUpDate: text("follow_up_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Internal ideas tracker
export const internalIdeas = pgTable("internal_ideas", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // follow-up, referral, marketing, etc
  status: text("status").notNull().default("idea"), // idea, researching, pursuing, completed, cancelled
  priority: text("priority").notNull().default("medium"), // low, medium, high
  assignedTo: text("assigned_to"),
  targetDate: text("target_date"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Users table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});


export const authusers = pgTable("authusers", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 100 }).notNull(),
  phoneNumber: varchar("phone_number", { length: 20 }).notNull().unique(),
  email: varchar("email", { length: 100 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  refreshToken: text("refresh_token"),
  isEmailVerified: boolean("is_email_verified").default(false).notNull(),
  emailVerificationToken: text("email_verification_token"),
  emailVerificationExpires: timestamp("email_verification_expires"),
  passwordResetToken: text("password_reset_token"),
  passwordResetExpires: timestamp("password_reset_expires"),
  otpCode: text("otp_code"),
  otpExpires: timestamp("otp_expires"),
  otpAttempts: integer("otp_attempts").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Lead schemas
export const insertLeadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email format").optional().nullable(),
  phone: z.string().optional().nullable(),
  zipCode: z.string().min(1, "Zip code is required"),
  projectType: z.string().min(1, "Project type is required"),
  status: z.string().default("new"),
  source: z.string().default("estimate-form"),
  notes: z.string().optional().nullable(),
  estimatedValue: z.number().optional().nullable(),
  followUpDate: z.string().optional().nullable(),
});

export const material_categories = pgTable("material_categories", {
  id: varchar("id", { length: 64 }).primaryKey(), // e.g., "plumbing", "roofing"
  name: text("name").notNull(),                          // e.g., "Plumbing"
});

export const material_prices = pgTable("material_prices", {
  id: serial("id").primaryKey(),
  category: varchar("category", { length: 64 }).notNull().references(() => material_categories.id),
  name: text("name").notNull(),
  trend: varchar("trend", { length: 16 }).notNull(),
  unit: varchar("unit", { length: 32 }).notNull(),
  changePercent: numeric("change_percentage", { precision: 10, scale: 2 }),
  currentPrice: numeric("current_price", { precision: 10, scale: 2 }), // e.g., 5.45
  lastUpdate: timestamp("last_update", { withTimezone: true }).defaultNow()
});


export const insertInternalIdeaSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.string().min(1, "Category is required"),
  status: z.string().default("idea"),
  priority: z.string().default("medium"),
  assignedTo: z.string().optional().nullable(),
  targetDate: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;
export type InsertInternalIdea = z.infer<typeof insertInternalIdeaSchema>;
export type InternalIdea = typeof internalIdeas.$inferSelect;

export const insertUserSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

// In server/src/schema/schema.ts - Update the authusers table


export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
