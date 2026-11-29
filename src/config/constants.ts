export const AREAS = [
  "Kharghar",
  "Kamothe",
  "Panvel",
  "Taloja",
  "Kalamboli",
  "Ulwe",
  "Ghansoli",
  "Airoli",
] as const;

export const BHK_OPTIONS = ["1", "2", "3", "4", "4+"] as const;

export const PROPERTY_TYPES = {
  NEW_PROJECT: "New Project",
  RESALE: "Resale",
  RENTAL: "Rental",
  COMMERCIAL: "Commercial",
} as const;

export const PROPERTY_STATUS = {
  READY: "Ready to Move",
  UNDER_CONSTRUCTION: "Under Construction",
} as const;

export const BUDGET_RANGES = [
  { label: "Under ₹50 Lakh", min: 0, max: 5000000 },
  { label: "₹50 Lakh - ₹80 Lakh", min: 5000000, max: 8000000 },
  { label: "₹80 Lakh - ₹1 Crore", min: 8000000, max: 10000000 },
  { label: "₹1 Crore - ₹1.5 Crore", min: 10000000, max: 15000000 },
  { label: "₹1.5 Crore - ₹2 Crore", min: 15000000, max: 20000000 },
  { label: "Above ₹2 Crore", min: 20000000, max: null },
] as const;

export const TIME_SLOTS = {
  MORNING_10_12: "Morning (10 AM - 12 PM)",
  AFTERNOON_12_3: "Afternoon (12 PM - 3 PM)",
  EVENING_3_7: "Evening (3 PM - 7 PM)",
} as const;

export const OFFICE_HOURS = {
  startHour: 10, // 10 AM
  endHour: 19, // 7 PM (19:00)
  timezone: "Asia/Kolkata",
} as const;

export const PAGINATION = {
  defaultLimit: 12,
  maxLimit: 100,
} as const;

export const RATE_LIMITS = {
  chatPerMinute: 10,
  webhookPerMinute: 100,
  exportPerFiveMinutes: 1,
} as const;
