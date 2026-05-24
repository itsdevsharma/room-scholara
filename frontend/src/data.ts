import { Property } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 'camden-suites',
    name: 'Camden Student Suites',
    locationCode: 'west', // categorized as north/west in proximity
    locationName: 'North London',
    subLocation: 'Camden, North London',
    pricePerWeek: 185,
    badge: 'Available Now',
    rating: 4.8,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['High-speed Wi-Fi', '24/7 Gym Access', 'Dedicated Study Room', 'CCTV & Security', 'All Bills Included', 'Bicycle Storage'],
    description: 'Camden Student Suites offers an unmatched student living experience right in the heart of lively Camden Town. Perfect for students seeking a vibrant local culture with easy tube access to Central London universities. Features modern study zones, custom social areas, and 24/7 support staff.',
    address: '142 High St, Camden Town, London NW1 8PP',
    roomType: 'En-suite',
    distanceToTransport: '2 min walk to Camden Town Station',
    bgGradient: 'from-[#1e3a5f] to-[#2d6a9f]',
    accentColor: '#1e3a5f'
  },
  {
    id: 'shoreditch-flats',
    name: 'Shoreditch Scholar Flats',
    locationCode: 'east',
    locationName: 'East London',
    subLocation: 'Shoreditch, East London',
    pricePerWeek: 165,
    badge: 'Best Value',
    rating: 4.6,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ['Superfast Fiber Wi-Fi', 'In-Unit Laundry', 'Social Hub & Games Room', 'Bike Ground Storage', 'All Utilities Included', 'Keyless Electronic Entry'],
    description: 'Located in London’s ultimate creative hub, Shoreditch Scholar Flats delivers spacious, comfortable, and trendy rooms without breaking the bank. Ideal for students attending City University, Queen Mary, or Ravensbourne. Dive into incredible cafe-culture, street art, and fashion markets next door.',
    address: '89 Great Eastern St, Hackney, London EC2A 3HX',
    roomType: 'Shared Apartment',
    distanceToTransport: '4 min walk to Old Street Station',
    bgGradient: 'from-[#2d5016] to-[#3a6b1e]',
    accentColor: '#2d5016'
  },
  {
    id: 'kensington-luxury',
    name: 'Kensington Luxury Rooms',
    locationCode: 'west',
    locationName: 'West London',
    subLocation: 'Kensington, West London',
    pricePerWeek: 320,
    badge: 'Premium',
    rating: 4.9,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Private Rooftop Terrace', 'State-of-the-art Gym', '24/7 Concierge Service', 'Private Cinema Room', 'Study Pods with Smart Screens', 'Underfloor Heating'],
    description: 'Experience pure elegance in London’s most prestigious neighborhood. Kensington Luxury Rooms provides exceptional studio apartments coupled with high-end designer finishes. Footsteps away from Imperial College London, the Natural History Museum, and beautiful Hyde Park.',
    address: '45 Cromwell Rd, South Kensington, London SW7 2DL',
    roomType: 'Studio',
    distanceToTransport: '3 min walk to South Kensington Station',
    bgGradient: 'from-[#5c1a1a] to-[#8b2c2c]',
    accentColor: '#5c1a1a'
  },
  {
    id: 'westminster-chambers',
    name: 'Westminster Parliament Chambers',
    locationCode: 'central',
    locationName: 'Central London',
    subLocation: 'Westminster, Central London',
    pricePerWeek: 290,
    badge: 'Premium',
    rating: 4.9,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['All Bills Included', 'Central Air Conditioning', 'Private Study Pods', 'On-Site Starbucks Lounge', 'Complimentary Gym Membership', 'Weekly Communal Cleaning'],
    description: 'A stellar location near the Palace of Westminster and King’s College London. These executive-style student rooms are designed for scholars who appreciate serenity, security, and world-class study facilities. Seamless transit connections to LSE, UCL, and SOAS.',
    address: '12 Great Peter St, Westminster, London SW1P 2BY',
    roomType: 'Studio',
    distanceToTransport: '5 min walk to Westminster Station',
    bgGradient: 'from-[#22446e] to-[#2d5a8e]',
    accentColor: '#22446e'
  },
  {
    id: 'greenwich-maritime',
    name: 'Greenwich Maritime House',
    locationCode: 'south',
    locationName: 'South London',
    subLocation: 'Greenwich, South London',
    pricePerWeek: 145,
    badge: 'Best Value',
    rating: 4.5,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Waterside River Views', 'Communal Chef Kitchen', 'Huge Entertainment Lounge', 'Laundry Facilities', 'Lawn Outdoor Area', '24/7 Maintenance Hotline'],
    description: 'Affordable, spacious, and picturesque rooms right by the River Thames. Perfect for students attending University of Greenwich, Trinity Laban, or Goldsmiths. Enjoy Greenwich Park, the Cutty Sark, and local historic food markets just steps from your flat.',
    address: '73 Banning St, London SE10 0FT',
    roomType: 'Shared Apartment',
    distanceToTransport: '6 min walk to Maze Hill Train Station & DLR',
    bgGradient: 'from-[#1a3a5c] to-[#0d1b2e]',
    accentColor: '#1a3a5c'
  },
  {
    id: 'chelsea-kings',
    name: 'Chelsea Kings Residences',
    locationCode: 'west',
    locationName: 'West London',
    subLocation: 'Chelsea, West London',
    pricePerWeek: 340,
    badge: 'Selling Fast',
    rating: 4.9,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Landscaped Private Courtyard', 'In-room Smart Kitchenette', 'Underfloor Heating', 'Yoga & Wellness Studio', 'Weekly Social Events', 'Superfast 1Gbps Wi-Fi'],
    description: 'Live in luxury along Kings Road inside designer-styled premium suites. Offers private studios equipped with high-end appliances, absolute comfort, and highly active academic networks. Direct connection to central museums and creative institutions.',
    address: '320 King’s Rd, Chelsea, London SW3 5UH',
    roomType: 'Studio',
    distanceToTransport: '7 min walk to Sloane Square Station',
    bgGradient: 'from-[#42325c] to-[#5a487a]',
    accentColor: '#42325c'
  }
];

export const LOCATIONS = [
  { value: 'all', label: 'All Locations' },
  { value: 'central', label: 'Central London' },
  { value: 'east', label: 'East London' },
  { value: 'south', label: 'South London' },
  { value: 'west', label: 'West London' }
];

export const DURATIONS = [
  { value: 'any', label: 'Any Duration' },
  { value: '1-4weeks', label: '1–4 Weeks' },
  { value: '1-3months', label: '1–3 Months' },
  { value: '3-6months', label: '3–6 Months' },
  { value: '6-12months', label: '6–12 Months' }
];

export const BUDGETS = [
  { value: 'any', label: 'Any Budget' },
  { value: 'under150', label: 'Under £150/wk' },
  { value: '150-250', label: '£150–£250/wk' },
  { value: '250-400', label: '£250–£400/wk' },
  { value: '400plus', label: '£400+/wk' }
];

export const FAQS = [
  {
    q: 'How do I book a student stay with Room Scholars?',
    a: 'It’s quick and simple! You can browse our verified locations, search properties by your schedule and budget, click "View Details," and submit an enquiry. One of our student accommodation advisors will get in touch directly to guide you through the reservation process and contract signing.'
  },
  {
    q: 'Are utility bills included in the rent price?',
    a: 'Yes, absolutely. All our listed properties include electricity, water, high-speed fiber internet, and heating bills directly inside the single weekly price, meaning zero surprise charges for you!'
  },
  {
    q: 'Can I choose between short-term and long-term contracts?',
    a: 'Of course. We provide flexible student contracts ranging from summer/academic short terms (1-4 weeks) up to full-semester and academic year bookings (up to 12 months).'
  },
  {
    q: 'Is there a security deposit required?',
    a: 'A standard refundable security deposit is typically secure-held upon booking confirmation to cover potential room damages. It is fully returned to your bank account after checkout inspections are completed.'
  }
];
