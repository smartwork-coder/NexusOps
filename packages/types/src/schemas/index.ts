import { z } from "zod";

// --- Base Types ---
const BaseEntity = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

// --- Auth & Multi-Tenancy ---
export const TenantSchema = BaseEntity.extend({
  name: z.string().min(2, "Organization name must be at least 2 characters"),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  settings: z.object({
    theme: z.enum(["light", "dark", "system"]).default("system"),
    allowInvites: z.boolean().default(true),
  }).optional(),
});

export const UserSchema = BaseEntity.extend({
  email: z.string().email(),
  name: z.string().min(1, "Name is required"),
  avatarUrl: z.string().url().optional(),
  defaultTenantId: z.string().uuid().optional(),
});

export const TenantMemberSchema = BaseEntity.extend({
  tenantId: z.string().uuid(),
  userId: z.string().uuid(),
  role: z.enum(["OWNER", "ADMIN", "MANAGER", "MEMBER", "VIEWER"]),
  status: z.enum(["ACTIVE", "INVITED", "DISABLED"]),
});

// --- Project Management (Jira Module) ---
export const ProjectSchema = BaseEntity.extend({
  tenantId: z.string().uuid(),
  name: z.string().min(1, "Project name is required"),
  key: z.string().min(2).max(10).toUpperCase(),
  status: z.enum(["ACTIVE", "ARCHIVED"]),
  ownerId: z.string().uuid(),
});

export const TaskSchema = BaseEntity.extend({
  tenantId: z.string().uuid(),
  projectId: z.string().uuid(),
  title: z.string().min(1, "Task title is required"),
  description: z.string().optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
  assigneeId: z.string().uuid().optional(),
  reporterId: z.string().uuid(),
  points: z.number().int().min(0).optional(),
});

// --- CRM Module ---
export const CustomerSchema = BaseEntity.extend({
  tenantId: z.string().uuid(),
  name: z.string().min(1, "Name is required"),
  company: z.string().optional(),
  email: z.string().email().optional(),
  status: z.enum(["LEAD", "ACTIVE", "CHURNED"]),
});

export const DealSchema = BaseEntity.extend({
  tenantId: z.string().uuid(),
  customerId: z.string().uuid(),
  title: z.string().min(1, "Deal title is required"),
  value: z.number().min(0, "Value cannot be negative"),
  stage: z.enum(["PROSPECT", "QUALIFIED", "PROPOSAL", "WON", "LOST"]),
  probability: z.number().min(0).max(100).optional(),
  expectedCloseDate: z.string().datetime().optional(),
});

// --- Real-time (Slack Module) ---
export const ChannelSchema = BaseEntity.extend({
  tenantId: z.string().uuid(),
  name: z.string().min(1, "Channel name is required"),
  type: z.enum(["PUBLIC", "PRIVATE", "DIRECT"]),
});

export const MessageSchema = BaseEntity.extend({
  channelId: z.string().uuid(),
  authorId: z.string().uuid(),
  content: z.string().min(1),
  isEdited: z.boolean().default(false),
});
