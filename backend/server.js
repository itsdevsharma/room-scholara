const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const properties = [
  {
    id: "camden-suites",
    name: "Camden Student Suites",
    locationCode: "west",
    locationName: "North London",
    subLocation: "Camden, North London",
    pricePerWeek: 185,
    badge: "Available Now",
    rating: 4.8,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["High-speed Wi-Fi", "24/7 Gym Access", "Dedicated Study Room", "CCTV & Security", "All Bills Included", "Bicycle Storage"],
    description: "Camden Student Suites offers an unmatched student living experience right in the heart of lively Camden Town. Perfect for students seeking a vibrant local culture with easy tube access to Central London universities. Features modern study zones, custom social areas, and 24/7 support staff.",
    address: "142 High St, Camden Town, London NW1 8PP",
    roomType: "En-suite",
    distanceToTransport: "2 min walk to Camden Town Station",
    bgGradient: "from-[#1e3a5f] to-[#2d6a9f]",
    accentColor: "#1e3a5f"
  },
  {
    id: "shoreditch-flats",
    name: "Shoreditch Scholar Flats",
    locationCode: "east",
    locationName: "East London",
    subLocation: "Shoreditch, East London",
    pricePerWeek: 165,
    badge: "Best Value",
    rating: 4.6,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ["Superfast Fiber Wi-Fi", "In-Unit Laundry", "Social Hub & Games Room", "Bike Ground Storage", "All Utilities Included", "Keyless Electronic Entry"],
    description: "Located in London's ultimate creative hub, Shoreditch Scholar Flats delivers spacious, comfortable, and trendy rooms without breaking the bank.",
    address: "89 Great Eastern St, Hackney, London EC2A 3HX",
    roomType: "Shared Apartment",
    distanceToTransport: "4 min walk to Old Street Station",
    bgGradient: "from-[#2d5016] to-[#3a6b1e]",
    accentColor: "#2d5016"
  },
  {
    id: "kensington-luxury",
    name: "Kensington Luxury Rooms",
    locationCode: "west",
    locationName: "West London",
    subLocation: "Kensington, West London",
    pricePerWeek: 320,
    badge: "Premium",
    rating: 4.9,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ["Private Rooftop Terrace", "State-of-the-art Gym", "24/7 Concierge Service", "Private Cinema Room", "Study Pods with Smart Screens", "Underfloor Heating"],
    description: "Experience pure elegance in London's most prestigious neighborhood.",
    address: "45 Cromwell Rd, South Kensington, London SW7 2DL",
    roomType: "Studio",
    distanceToTransport: "3 min walk to South Kensington Station",
    bgGradient: "from-[#5c1a1a] to-[#8b2c2c]",
    accentColor: "#5c1a1a"
  }
];

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "room-scholars-backend" });
});

app.get("/api/properties", (_req, res) => {
  res.json({ data: properties });
});

app.get("/", (_req, res) => {
  res.json({
    ok: true,
    message: "Room Scholars backend is running",
    endpoints: ["/api/health", "/api/properties"]
  });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
