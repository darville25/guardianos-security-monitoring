
export enum UserRole {
  GUARD = 'GUARD',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar: string;
}

export interface GuardLocation {
  lat: number;
  lng: number;
  timestamp: number;
  isBreach: boolean;
}

export interface Guard extends User {
  status: 'active' | 'inactive' | 'on_break';
  assignedRadius: number; // in meters
  centerPoint: { lat: number; lng: number };
  currentLocation: GuardLocation;
  lastBreach?: number;
}

export interface SecurityAlert {
  id: string;
  guardId: string;
  guardName: string;
  type: 'GEOFENCE_BREACH' | 'SOS' | 'CHECK_IN_MISSED';
  severity: 'low' | 'medium' | 'high';
  timestamp: number;
  location: { lat: number; lng: number };
  resolved: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  maxGuards: number;
  features: string[];
}
