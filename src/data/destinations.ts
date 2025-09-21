export interface Destination {
  id: number
  name: string
  country: string
  continent: string
  heroImage: string
  gallery: string[]
  tags: string[]
  highlights: string[]
  bestSeason: string
  description: string
  priceFrom: number
  duration: string
  rating: number
  reviews: number
}

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    heroImage: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop"
    ],
    tags: ["Beach", "Luxury", "Adventure", "Culture"],
    highlights: ["Private villas", "Surf lessons", "Temples tour", "Rice terraces"],
    bestSeason: "April - October",
    description: "Discover the enchanting island of Bali with its pristine beaches, ancient temples, and vibrant culture. Perfect for both relaxation and adventure.",
    priceFrom: 1200,
    duration: "7-14 days",
    rating: 4.8,
    reviews: 1247
  },
  {
    id: 2,
    name: "Swiss Alps",
    country: "Switzerland",
    continent: "Europe",
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1464822759844-d150baec0b1a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1551524164-6cf2ac5313c2?w=800&h=600&fit=crop"
    ],
    tags: ["Mountains", "Luxury", "Honeymoon", "Winter Sports"],
    highlights: ["Skiing", "Luxury trains", "Scenic peaks", "Chocolate tours"],
    bestSeason: "December - March",
    description: "Experience the majestic Swiss Alps with world-class skiing, luxury accommodations, and breathtaking mountain views.",
    priceFrom: 2500,
    duration: "5-10 days",
    rating: 4.9,
    reviews: 892
  },
  {
    id: 3,
    name: "Santorini",
    country: "Greece",
    continent: "Europe",
    heroImage: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&h=600&fit=crop"
    ],
    tags: ["Beach", "Romance", "Honeymoon", "Sunset"],
    highlights: ["Sunset views", "Wine tasting", "Volcanic beaches", "White architecture"],
    bestSeason: "May - September",
    description: "The iconic Greek island famous for its stunning sunsets, white-washed buildings, and crystal-clear waters.",
    priceFrom: 1800,
    duration: "5-7 days",
    rating: 4.7,
    reviews: 1563
  },
  {
    id: 4,
    name: "Tokyo",
    country: "Japan",
    continent: "Asia",
    heroImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&h=600&fit=crop"
    ],
    tags: ["Culture", "Food", "Technology", "Adventure"],
    highlights: ["Sushi tours", "Temple visits", "Shopping districts", "Cherry blossoms"],
    bestSeason: "March - May, September - November",
    description: "Immerse yourself in the vibrant culture of Tokyo, from ancient temples to futuristic technology and world-class cuisine.",
    priceFrom: 1600,
    duration: "7-10 days",
    rating: 4.6,
    reviews: 2034
  },
  {
    id: 5,
    name: "Maldives",
    country: "Maldives",
    continent: "Asia",
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop"
    ],
    tags: ["Beach", "Luxury", "Honeymoon", "Diving"],
    highlights: ["Overwater bungalows", "Snorkeling", "Spa treatments", "Private beaches"],
    bestSeason: "November - April",
    description: "Paradise on earth with crystal-clear waters, pristine beaches, and luxurious overwater accommodations.",
    priceFrom: 3000,
    duration: "5-10 days",
    rating: 4.9,
    reviews: 1876
  },
  {
    id: 6,
    name: "Paris",
    country: "France",
    continent: "Europe",
    heroImage: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1550340499-a6c60fc8287c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?w=800&h=600&fit=crop"
    ],
    tags: ["Culture", "Romance", "Food", "Art"],
    highlights: ["Eiffel Tower", "Louvre Museum", "Seine cruise", "French cuisine"],
    bestSeason: "April - June, September - October",
    description: "The City of Light offers world-class art, cuisine, and romance in every corner.",
    priceFrom: 1400,
    duration: "5-7 days",
    rating: 4.5,
    reviews: 3124
  }
]
