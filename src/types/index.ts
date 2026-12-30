export type UserRole = 'household' | 'collector' | 'admin';

export type WasteCategory =
  | 'Plastic'
  | 'Paper'
  | 'Glass'
  | 'Metal'
  | 'E-Waste'
  | 'Organic';

export type PickupStage =
  | 'Request Submitted'
  | 'Collector Assigned'
  | 'Pickup Scheduled'
  | 'Waste Collected'
  | 'Recycling Completed';

export type PickupStatus = PickupStage | 'Rejected';

export type PageId =
  | 'landing'
  | 'public-centers'
  | 'auth'
  | 'user-dashboard'
  | 'request-pickup'
  | 'recycling-centers'
  | 'pickup-tracking'
  | 'recycling-history'
  | 'impact-dashboard'
  | 'collector-dashboard'
  | 'admin-dashboard';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  role: UserRole;
  active: boolean;
  vehicle?: string;
  joinedAt: string;
}

export interface PickupRequest {
  id: string;
  requestId: string;
  userId: string;
  userName: string;
  collectorId: string | null;
  collectorName: string | null;
  collectorPhone: string | null;
  category: WasteCategory;
  quantityKg: number;
  address: string;
  preferredDate: string;
  preferredTime: string;
  instructions: string;
  status: PickupStatus;
  createdAt: string;
}

export interface RecyclingCenter {
  id: string;
  name: string;
  address: string;
  categories: WasteCategory[];
  phone: string;
  email: string;
  hours: string;
  lat: number;
  lng: number;
  distance: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface MonthlyRecord {
  month: string;
  Plastic: number;
  Paper: number;
  Glass: number;
  Metal: number;
  'E-Waste': number;
  Organic: number;
}
