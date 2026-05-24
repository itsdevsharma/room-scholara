export interface Property {
  id: string;
  name: string;
  locationCode: 'central' | 'east' | 'south' | 'west' | 'all';
  locationName: string;
  subLocation: string;
  pricePerWeek: number;
  badge: 'Available Now' | 'Best Value' | 'Premium' | 'Popular' | 'Selling Fast';
  rating: number;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  description: string;
  address: string;
  roomType: 'En-suite' | 'Studio' | 'Shared Apartment' | 'Single Room';
  distanceToTransport: string;
  bgGradient: string; // Tailwind gradient values/classes
  accentColor: string; // hex or color for themes
}

export interface SearchFilter {
  location: string;
  checkIn: string;
  checkOut: string;
  duration: string;
  budget: string;
}

export interface Enquiry {
  fullName: string;
  email: string;
  phone: string;
  university: string;
  moveInDate: string;
  contractLength: string;
  selectedPropertyId?: string;
  message: string;
}
