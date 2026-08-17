export interface MetricOverview {
  mrr: { value: number; delta: number; trend: 'up' | 'down' };
  winRate: { value: number; delta: number; trend: 'up' | 'down' };
  velocity: { value: number; completionRate: number; totalTasks: number; trend: 'up' | 'down' };
  productivity: { value: number; delta: number; trend: 'up' | 'down' };
}

export interface RevenueData {
  month: string;
  recognized: number | null;
  projected: number | null;
}

export interface FunnelData {
  stage: string;
  value: number;
  label: string;
}

export interface VelocityData {
  day: string;
  ideal: number;
  actual: number | null;
}

export interface TaskDistributionData {
  name: string;
  value: number;
}
