export interface Destination {
  id: string;
  name: string;
  slug: string;
  region: string;
  country: string;
  heroImage: string;
  description: string;
  bestTimeToVisit: string;
  priceRange: 'budget' | 'mid-range' | 'luxury';
  travelType: Array<'adventure' | 'family' | 'luxury' | 'relaxation'>;
  keyExperiences: string[];
  itineraries: Itinerary[];
  featured: boolean;
}

export interface Itinerary {
  duration: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientLocation?: string;
  destinationId?: string;
  destinationName?: string;
  tripDuration: string;
  travelStyle: 'solo' | 'couple' | 'family' | 'group';
  rating: number;
  testimonialText: string;
  painPointSolved?: string;
  imageUrl?: string;
  videoUrl?: string;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: 'top-10' | 'cultural' | 'agency-news';
  heroImage: string;
  author: string;
  destinationId?: string;
  ctaText?: string;
  ctaLink?: string;
  published: boolean;
  createdAt: string;
}

export interface ContactInquiry {
  name: string;
  email: string;
  phone?: string;
  message: string;
  budget?: string;
  destinationInterest?: string;
}
