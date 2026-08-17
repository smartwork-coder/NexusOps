export type DealStage = "LEAD" | "QUALIFIED" | "PROPOSAL" | "NEGOTIATION" | "WON" | "LOST";

export interface Deal {
  id: string | number;
  title: string;
  companyName: string;
  value: number;
  stage: DealStage;
  expectedCloseDate: string;
  probability: number;
  contactName: string;
  contactEmail: string;
  contactAvatar?: string;
  createdAt: string;
  updatedAt: string;
}

export type CustomerStatus = "Active Lead" | "Customer" | "Churned";
export type CustomerHealth = "Healthy" | "At Risk" | "Critical";

export interface Customer {
  id: string | number;
  companyName: string;
  contactName: string;
  contactEmail: string;
  totalSpend: number;
  status: CustomerStatus;
  healthScore: CustomerHealth;
  lastContactedAt: string;
  createdAt: string;
}
