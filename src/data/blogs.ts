export interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  author: string
  authorImage: string
  publishDate: string
  readTime: string
  category: string
  tags: string[]
  heroImage: string
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Hidden Gems in Bali You Must Visit",
    excerpt: "Discover the secret spots in Bali that most tourists never see. From hidden waterfalls to secluded beaches, these gems will make your trip unforgettable.",
    content: "Bali is known for its popular tourist destinations, but there are countless hidden gems waiting to be discovered...",
    author: "Sarah Johnson",
    authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    publishDate: "2024-03-15",
    readTime: "5 min read",
    category: "Destinations",
    tags: ["Bali", "Hidden Gems", "Travel Tips", "Adventure"],
    heroImage: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "Planning Your Dream Destination Wedding",
    excerpt: "Everything you need to know about planning the perfect destination wedding, from choosing the location to handling logistics.",
    content: "Destination weddings offer a unique way to celebrate your special day in a beautiful location...",
    author: "Emma Rodriguez",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    publishDate: "2024-03-10",
    readTime: "8 min read",
    category: "Weddings",
    tags: ["Wedding Planning", "Destination Wedding", "Travel", "Romance"],
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: 3,
    title: "Swiss Alps: A Winter Wonderland Guide",
    excerpt: "Explore the breathtaking beauty of the Swiss Alps during winter. From skiing to luxury resorts, here's your complete guide.",
    content: "The Swiss Alps transform into a magical winter wonderland during the colder months...",
    author: "David Chen",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    publishDate: "2024-03-05",
    readTime: "6 min read",
    category: "Destinations",
    tags: ["Switzerland", "Winter", "Skiing", "Luxury Travel"],
    heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
    featured: false
  },
  {
    id: 4,
    title: "Tokyo Food Culture: A Culinary Journey",
    excerpt: "Dive deep into Tokyo's incredible food scene, from street food to Michelin-starred restaurants.",
    content: "Tokyo is a paradise for food lovers, offering everything from traditional street food to world-class fine dining...",
    author: "Maria Garcia",
    authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    publishDate: "2024-02-28",
    readTime: "7 min read",
    category: "Culture",
    tags: ["Tokyo", "Food", "Culture", "Travel"],
    heroImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=400&fit=crop",
    featured: false
  },
  {
    id: 5,
    title: "Maldives: Paradise on Earth",
    excerpt: "Everything you need to know about visiting the Maldives, from overwater bungalows to underwater adventures.",
    content: "The Maldives is truly paradise on earth, with its crystal-clear waters and pristine beaches...",
    author: "James Wilson",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    publishDate: "2024-02-20",
    readTime: "5 min read",
    category: "Destinations",
    tags: ["Maldives", "Beach", "Luxury", "Honeymoon"],
    heroImage: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: 6,
    title: "Santorini: Beyond the Sunset",
    excerpt: "Discover the hidden side of Santorini beyond the famous sunsets. Explore local villages, wineries, and cultural experiences.",
    content: "While Santorini is famous for its stunning sunsets, there's so much more to discover on this magical island...",
    author: "Anna Petrov",
    authorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
    publishDate: "2024-02-15",
    readTime: "6 min read",
    category: "Destinations",
    tags: ["Santorini", "Greece", "Culture", "Wine"],
    heroImage: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=400&fit=crop",
    featured: false
  }
]
