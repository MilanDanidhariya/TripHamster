export interface Package {
  id: number
  title: string
  category: 'Adventure' | 'Luxury' | 'Honeymoon' | 'Weddings' | 'Family' | 'Cultural'
  destination: string
  duration: string
  priceFrom: number
  priceTo?: number
  highlights: string[]
  inclusions: string[]
  exclusions: string[]
  heroImage: string
  gallery: string[]
  rating: number
  reviews: number
  bestSeason: string
  groupSize: string
  difficulty: 'Easy' | 'Moderate' | 'Challenging'
  description: string
}

export const packages: Package[] = [
  {
    id: 1,
    title: "Bali Adventure & Culture",
    category: "Adventure",
    destination: "Bali, Indonesia",
    duration: "10 days",
    priceFrom: 1200,
    priceTo: 1800,
    highlights: [
      "Surfing lessons at Canggu Beach",
      "Trekking through rice terraces",
      "Temple hopping tour",
      "Volcano sunrise hike",
      "Traditional cooking class"
    ],
    inclusions: [
      "9 nights accommodation",
      "All meals included",
      "Airport transfers",
      "Professional guide",
      "All activities mentioned",
      "Travel insurance"
    ],
    exclusions: [
      "International flights",
      "Personal expenses",
      "Optional activities",
      "Visa fees"
    ],
    heroImage: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&h=600&fit=crop"
    ],
    rating: 4.8,
    reviews: 1247,
    bestSeason: "April - October",
    groupSize: "8-12 people",
    difficulty: "Moderate",
    description: "Experience the best of Bali with this comprehensive adventure package that combines culture, nature, and thrilling activities."
  },
  {
    id: 2,
    title: "Swiss Alps Luxury Retreat",
    category: "Luxury",
    destination: "Swiss Alps, Switzerland",
    duration: "7 days",
    priceFrom: 3500,
    priceTo: 5000,
    highlights: [
      "5-star mountain resort",
      "Private ski instructor",
      "Helicopter tour",
      "Chocolate factory visit",
      "Luxury train journey"
    ],
    inclusions: [
      "6 nights luxury accommodation",
      "All meals at fine restaurants",
      "Ski equipment rental",
      "Private transfers",
      "Spa treatments",
      "Concierge service"
    ],
    exclusions: [
      "International flights",
      "Personal shopping",
      "Additional spa services",
      "Alcoholic beverages"
    ],
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1464822759844-d150baec0b1a?w=800&h=600&fit=crop"
    ],
    rating: 4.9,
    reviews: 892,
    bestSeason: "December - March",
    groupSize: "2-6 people",
    difficulty: "Easy",
    description: "Indulge in the ultimate luxury experience in the Swiss Alps with world-class accommodations and exclusive activities."
  },
  {
    id: 3,
    title: "Santorini Romance Package",
    category: "Honeymoon",
    destination: "Santorini, Greece",
    duration: "6 days",
    priceFrom: 2200,
    priceTo: 3200,
    highlights: [
      "Private sunset dinner",
      "Wine tasting tour",
      "Couples spa session",
      "Private boat tour",
      "Photography session"
    ],
    inclusions: [
      "5 nights luxury hotel",
      "Daily breakfast",
      "3 romantic dinners",
      "All transfers",
      "Professional photographer",
      "Welcome champagne"
    ],
    exclusions: [
      "International flights",
      "Additional meals",
      "Personal shopping",
      "Optional activities"
    ],
    heroImage: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&h=600&fit=crop"
    ],
    rating: 4.7,
    reviews: 1563,
    bestSeason: "May - September",
    groupSize: "2 people",
    difficulty: "Easy",
    description: "Create unforgettable memories with your loved one in the most romantic destination in the world."
  },
  {
    id: 4,
    title: "Tokyo Cultural Immersion",
    category: "Cultural",
    destination: "Tokyo, Japan",
    duration: "8 days",
    priceFrom: 1800,
    priceTo: 2400,
    highlights: [
      "Traditional tea ceremony",
      "Sushi making class",
      "Temple meditation",
      "Cherry blossom viewing",
      "Anime studio tour"
    ],
    inclusions: [
      "7 nights hotel accommodation",
      "Daily breakfast",
      "JR Pass for transport",
      "Cultural activity fees",
      "English-speaking guide",
      "Welcome kit"
    ],
    exclusions: [
      "International flights",
      "Lunch and dinner",
      "Personal expenses",
      "Optional activities"
    ],
    heroImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop"
    ],
    rating: 4.6,
    reviews: 2034,
    bestSeason: "March - May, September - November",
    groupSize: "6-10 people",
    difficulty: "Easy",
    description: "Dive deep into Japanese culture with authentic experiences and traditional activities."
  },
  {
    id: 5,
    title: "Maldives Overwater Paradise",
    category: "Luxury",
    destination: "Maldives",
    duration: "7 days",
    priceFrom: 4000,
    priceTo: 6000,
    highlights: [
      "Overwater bungalow",
      "Private beach access",
      "Snorkeling with manta rays",
      "Sunset dolphin cruise",
      "Underwater restaurant dinner"
    ],
    inclusions: [
      "6 nights overwater villa",
      "All meals included",
      "Seaplane transfers",
      "Water sports equipment",
      "Spa treatments",
      "Butler service"
    ],
    exclusions: [
      "International flights",
      "Premium alcohol",
      "Additional spa services",
      "Personal shopping"
    ],
    heroImage: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop"
    ],
    rating: 4.9,
    reviews: 1876,
    bestSeason: "November - April",
    groupSize: "2-4 people",
    difficulty: "Easy",
    description: "Experience ultimate luxury in paradise with your own overwater villa and exclusive amenities."
  },
  {
    id: 6,
    title: "Paris Art & Romance",
    category: "Cultural",
    destination: "Paris, France",
    duration: "6 days",
    priceFrom: 1600,
    priceTo: 2200,
    highlights: [
      "Louvre private tour",
      "Seine river cruise",
      "Eiffel Tower dinner",
      "Montmartre art walk",
      "French cooking class"
    ],
    inclusions: [
      "5 nights boutique hotel",
      "Daily breakfast",
      "Museum passes",
      "All transfers",
      "Professional guide",
      "Welcome wine tasting"
    ],
    exclusions: [
      "International flights",
      "Additional meals",
      "Personal shopping",
      "Optional activities"
    ],
    heroImage: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1550340499-a6c60fc8287c?w=800&h=600&fit=crop"
    ],
    rating: 4.5,
    reviews: 3124,
    bestSeason: "April - June, September - October",
    groupSize: "4-8 people",
    difficulty: "Easy",
    description: "Discover the artistic soul of Paris with exclusive museum tours and cultural experiences."
  }
]
