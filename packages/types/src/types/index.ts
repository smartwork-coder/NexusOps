import { z } from "zod";
import * as schemas from "../schemas";

// --- Auth & Multi-Tenancy ---
export type Tenant = z.infer<typeof schemas.TenantSchema>;
export type User = z.infer<typeof schemas.UserSchema>;
export type TenantMember = z.infer<typeof schemas.TenantMemberSchema>;

// --- Project Management (Jira Module) ---
export type Project = z.infer<typeof schemas.ProjectSchema>;
export type Task = z.infer<typeof schemas.TaskSchema>;

// --- CRM Module ---
export type Customer = z.infer<typeof schemas.CustomerSchema>;
export type Deal = z.infer<typeof schemas.DealSchema>;

// --- Real-time (Slack Module) ---
export type Channel = z.infer<typeof schemas.ChannelSchema>;
export type Message = z.infer<typeof schemas.MessageSchema>;
