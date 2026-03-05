export interface Business {
  id: string;
  name: string;
  type: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  location: string;
  priceRange: string;
  services: Service[];
  staff: Staff[];
  workingHours: WorkingHours;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
  category: string;
  genderRestriction: "male" | "female" | "unisex";
  staffIds: string[];
}

export interface Staff {
  id: string;
  name: string;
  avatar: string;
  gender: "male" | "female";
  role: string;
  services: string[];
}

export interface WorkingHours {
  [day: string]: { open: string; close: string } | null;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  businessId: string;
  businessName: string;
  serviceName: string;
  staffName: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled" | "no-show";
  price: number;
  promoCode?: string;
  discount?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}
