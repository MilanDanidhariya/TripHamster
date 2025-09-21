export interface Testimonial {
  id: number
  name: string
  location: string
  image: string
  rating: number
  text: string
  trip: string
  date: string
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah & Michael Johnson",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "TripHamster made our honeymoon absolutely magical! The attention to detail and personalized service exceeded all our expectations. Every moment was perfectly planned.",
    trip: "Bali Honeymoon Package",
    date: "March 2024"
  },
  {
    id: 2,
    name: "Emma Rodriguez",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The Swiss Alps luxury retreat was beyond incredible. The team handled everything flawlessly, from the helicopter tour to the chocolate factory visit. Pure perfection!",
    trip: "Swiss Alps Luxury Retreat",
    date: "January 2024"
  },
  {
    id: 3,
    name: "David & Lisa Chen",
    location: "Toronto, Canada",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Our destination wedding in Santorini was a dream come true. TripHamster coordinated everything beautifully, and the sunset ceremony was absolutely breathtaking.",
    trip: "Santorini Wedding",
    date: "September 2023"
  },
  {
    id: 4,
    name: "Maria Garcia",
    location: "Barcelona, Spain",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The Tokyo cultural immersion trip was life-changing. We experienced authentic Japanese culture in ways we never could have on our own. Highly recommended!",
    trip: "Tokyo Cultural Immersion",
    date: "November 2023"
  },
  {
    id: 5,
    name: "James & Rebecca Wilson",
    location: "Sydney, Australia",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Maldives overwater paradise was exactly as advertised - pure luxury and relaxation. The team's attention to detail made our anniversary unforgettable.",
    trip: "Maldives Overwater Paradise",
    date: "February 2024"
  },
  {
    id: 6,
    name: "Anna Petrov",
    location: "Moscow, Russia",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Paris art and romance package was perfect for our anniversary. The private Louvre tour and Seine cruise created magical memories we'll treasure forever.",
    trip: "Paris Art & Romance",
    date: "May 2024"
  },
  {
    id: 7,
    name: "Ahmed & Fatima Al-Rashid",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Our family trip to Bali was perfectly organized. The kids loved the surf lessons, and we enjoyed the cultural experiences. TripHamster made it stress-free!",
    trip: "Bali Family Adventure",
    date: "July 2024"
  },
  {
    id: 8,
    name: "Sophie Laurent",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The Swiss castle wedding was like a fairytale! Every detail was perfect, from the mountain views to the luxury accommodations. Our guests are still talking about it.",
    trip: "Swiss Castle Wedding",
    date: "December 2023"
  }
]
