
import { UserRole, Guard, SecurityAlert, SubscriptionPlan } from './types';

export const MOCK_ADMIN: any = {
  id: 'admin-1',
  name: 'Alex Sterling',
  role: UserRole.SUPER_ADMIN,
  email: 'alex@guardianos.com',
  avatar: 'https://picsum.photos/seed/admin/200/200'
};

export const MOCK_GUARDS: Guard[] = [
  {
    id: 'g1',
    name: 'Officer John Smith',
    role: UserRole.GUARD,
    email: 'john.s@security.com',
    status: 'active',
    assignedRadius: 500,
    centerPoint: { lat: 40.7128, lng: -74.0060 },
    currentLocation: { lat: 40.7128, lng: -74.0060, timestamp: Date.now(), isBreach: false },
    avatar: 'https://picsum.photos/seed/guard1/200/200'
  },
  {
    id: 'g2',
    name: 'Officer Sarah Connor',
    role: UserRole.GUARD,
    email: 'sarah.c@security.com',
    status: 'active',
    assignedRadius: 800,
    centerPoint: { lat: 40.7306, lng: -73.9352 },
    currentLocation: { lat: 40.7350, lng: -73.9400, timestamp: Date.now(), isBreach: false },
    avatar: 'https://picsum.photos/seed/guard2/200/200'
  },
  {
    id: 'g3',
    name: 'Officer Mike Ross',
    role: UserRole.GUARD,
    email: 'mike.r@security.com',
    status: 'on_break',
    assignedRadius: 300,
    centerPoint: { lat: 40.7580, lng: -73.9855 },
    currentLocation: { lat: 40.7580, lng: -73.9855, timestamp: Date.now(), isBreach: false },
    avatar: 'https://picsum.photos/seed/guard3/200/200'
  }
];

export const MOCK_ALERTS: SecurityAlert[] = [
  {
    id: 'a1',
    guardId: 'g2',
    guardName: 'Officer Sarah Connor',
    type: 'GEOFENCE_BREACH',
    severity: 'high',
    timestamp: Date.now() - 3600000,
    location: { lat: 40.7450, lng: -73.9500 },
    resolved: false
  },
  {
    id: 'a2',
    guardId: 'g1',
    guardName: 'Officer John Smith',
    type: 'SOS',
    severity: 'high',
    timestamp: Date.now() - 7200000,
    location: { lat: 40.7128, lng: -74.0060 },
    resolved: true
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'p1',
    name: 'Basic',
    price: 49,
    maxGuards: 5,
    features: ['Real-time Tracking', 'Mobile App', 'Email Alerts', '7-day History']
  },
  {
    id: 'p2',
    name: 'Professional',
    price: 199,
    maxGuards: 25,
    features: ['Real-time Tracking', 'Geofencing', 'SMS Alerts', '30-day History', 'Admin Dashboard']
  },
  {
    id: 'p3',
    name: 'Enterprise',
    price: 499,
    maxGuards: 100,
    features: ['Unlimited Tracking', 'Custom Geofences', 'Priority SOS Support', 'Unlimited History', 'Role-based Permissions']
  }
];
