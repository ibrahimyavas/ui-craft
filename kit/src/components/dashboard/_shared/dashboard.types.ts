// Ported from MyUILibrary (types) onto kit tokens.
export type TimeRange = '7d' | '30d' | '90d' | '12m';

export interface KPIItem {
  id: string;
  title: string;
  value: string;
  numericValue?: number;
  change: number; // e.g. +14.5 or -3.2
  trend: 'up' | 'down' | 'neutral';
  timeframeText: string;
  iconName: string;
  sparklineData: number[];
  color?: 'blue' | 'emerald' | 'violet' | 'amber' | 'rose';
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface CategoryDataPoint {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

export type OrderStatus = 'completed' | 'processing' | 'pending' | 'cancelled';

export interface OrderItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  avatarUrl?: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  date: string;
  product: string;
}

export type ActivityType = 'sale' | 'user' | 'system' | 'security' | 'refund';

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  user?: {
    name: string;
    avatar?: string;
  };
  metadata?: string;
}

export interface ServerMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'optimal' | 'warning' | 'critical';
  threshold: number;
}

export interface DashboardWidgetsVisibility {
  kpiCards: boolean;
  revenueChart: boolean;
  categoryDonut: boolean;
  recentOrders: boolean;
  activityFeed: boolean;
  serverMetrics: boolean;
  quickActions: boolean;
}
