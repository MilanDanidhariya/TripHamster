export interface WeddingDestination {
  id: number
  name: string
  location: string
  country: string
  heroImage: string
  gallery: string[]
  weddingTypes: string[]
  capacity: string
  priceFrom: number
  priceTo?: number
  bestSeason: string
  highlights: string[]
  description: string
  features: string[]
  rating: number
  reviews: number
}

export const weddingDestinations: WeddingDestination[] = [
  {
    id: 1,
    name: "Bali Cliffside Villa",
    location: "Uluwatu, Bali",
    country: "Indonesia",
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop"
    ],
    weddingTypes: ["Beach", "Cliffside", "Garden", "Villa"],
    capacity: "50-150 guests",
    priceFrom: 15000,
    priceTo: 35000,
    bestSeason: "April - October",
    highlights: [
      "Stunning ocean views",
      "Private beach access",
      "Traditional Balinese ceremony",
      "Luxury accommodation",
      "Professional photography"
    ],
    description: "Exchange vows with breathtaking ocean views at this exclusive cliffside villa in Uluwatu. Perfect for intimate to medium-sized weddings.",
    features: [
      "Private villa accommodation",
      "Beach ceremony setup",
      "Traditional decorations",
      "Local cuisine catering",
      "Wedding coordinator",
      "Photography package"
    ],
    rating: 4.9,
    reviews: 156
  },
  {
    id: 2,
    name: "Santorini Sunset Chapel",
    location: "Oia, Santorini",
    country: "Greece",
    heroImage: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop"
    ],
    weddingTypes: ["Chapel", "Cliffside", "Sunset", "Traditional"],
    capacity: "20-80 guests",
    priceFrom: 12000,
    priceTo: 25000,
    bestSeason: "May - September",
    highlights: [
      "Iconic sunset backdrop",
      "Traditional Greek chapel",
      "White-washed architecture",
      "Wine tasting reception",
      "Professional videography"
    ],
    description: "Say 'I do' in the most romantic setting on earth with the famous Santorini sunset as your backdrop.",
    features: [
      "Chapel ceremony",
      "Sunset reception",
      "Greek cuisine",
      "Local wine selection",
      "Wedding planner",
      "Videography package"
    ],
    rating: 4.8,
    reviews: 203
  },
  {
    id: 3,
    name: "Swiss Alpine Castle",
    location: "Interlaken, Switzerland",
    country: "Switzerland",
    heroImage: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop"
    ],
    weddingTypes: ["Castle", "Mountain", "Luxury", "Winter"],
    capacity: "30-100 guests",
    priceFrom: 25000,
    priceTo: 50000,
    bestSeason: "June - September, December - February",
    highlights: [
      "Historic castle venue",
      "Mountain views",
      "Luxury accommodations",
      "Helicopter arrival",
      "Chocolate fountain"
    ],
    description: "Experience a fairytale wedding in a historic Swiss castle surrounded by majestic mountain peaks.",
    features: [
      "Castle ceremony hall",
      "Luxury hotel rooms",
      "Mountain cuisine",
      "Swiss chocolate treats",
      "Concierge service",
      "Premium photography"
    ],
    rating: 4.9,
    reviews: 89
  },
  {
    id: 4,
    name: "Maldives Overwater Chapel",
    location: "North Malé Atoll, Maldives",
    country: "Maldives",
    heroImage: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop"
    ],
    weddingTypes: ["Overwater", "Beach", "Luxury", "Intimate"],
    capacity: "10-50 guests",
    priceFrom: 20000,
    priceTo: 40000,
    bestSeason: "November - April",
    highlights: [
      "Overwater ceremony",
      "Crystal clear waters",
      "Private island access",
      "Underwater photography",
      "Spa treatments"
    ],
    description: "Exchange vows in paradise with crystal-clear waters beneath your feet in this exclusive overwater chapel.",
    features: [
      "Overwater chapel",
      "Private beach",
      "Luxury villas",
      "Seafood cuisine",
      "Spa packages",
      "Underwater photos"
    ],
    rating: 4.9,
    reviews: 134
  },
  {
    id: 5,
    name: "Tuscany Villa Garden",
    location: "Chianti, Tuscany",
    country: "Italy",
    heroImage: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop"
    ],
    weddingTypes: ["Garden", "Villa", "Rustic", "Wine Country"],
    capacity: "40-120 guests",
    priceFrom: 18000,
    priceTo: 30000,
    bestSeason: "May - October",
    highlights: [
      "Vineyard backdrop",
      "Historic villa",
      "Italian cuisine",
      "Wine tasting",
      "Garden ceremony"
    ],
    description: "Celebrate your love in the heart of Tuscany surrounded by rolling vineyards and historic charm.",
    features: [
      "Garden ceremony",
      "Villa accommodation",
      "Italian catering",
      "Local wine selection",
      "Wedding coordinator",
      "Cultural activities"
    ],
    rating: 4.7,
    reviews: 178
  },
  {
    id: 6,
    name: "Kyoto Temple Garden",
    location: "Kyoto, Japan",
    country: "Japan",
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop"
    ],
    weddingTypes: ["Traditional", "Temple", "Garden", "Cultural"],
    capacity: "20-60 guests",
    priceFrom: 15000,
    priceTo: 28000,
    bestSeason: "March - May, September - November",
    highlights: [
      "Traditional temple ceremony",
      "Cherry blossom season",
      "Japanese cuisine",
      "Tea ceremony",
      "Cultural experience"
    ],
    description: "Experience an authentic Japanese wedding ceremony in a traditional temple garden setting.",
    features: [
      "Temple ceremony",
      "Traditional attire",
      "Japanese cuisine",
      "Tea ceremony",
      "Cultural guide",
      "Traditional music"
    ],
    rating: 4.8,
    reviews: 95
  }
]
