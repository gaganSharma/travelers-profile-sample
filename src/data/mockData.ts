import { Destination, Testimonial, BlogPost } from '../types';

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Kyoto, Japan',
    slug: 'kyoto-japan',
    region: 'Asia',
    country: 'Japan',
    heroImage: 'https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Ancient temples, serene gardens, and timeless traditions await in Japan\'s cultural heart.',
    bestTimeToVisit: 'March-May (cherry blossoms) or October-November (fall foliage)',
    priceRange: 'mid-range',
    travelType: ['cultural', 'relaxation', 'family'],
    keyExperiences: [
      'Private tea ceremony with a master',
      'Early morning visit to Fushimi Inari Shrine',
      'Traditional kaiseki dinner',
      'Guided bamboo forest walk'
    ],
    itineraries: [
      {
        duration: '5 days',
        title: 'Cultural Immersion',
        description: 'Explore Kyoto\'s most iconic temples and traditional experiences',
        highlights: ['Kinkaku-ji Temple', 'Arashiyama Bamboo Grove', 'Gion District', 'Nishiki Market']
      },
      {
        duration: '7 days',
        title: 'Complete Kyoto Experience',
        description: 'Deep dive into Kyoto\'s culture with day trips to nearby areas',
        highlights: ['All 5-day highlights', 'Nara day trip', 'Sake brewery tour', 'Cooking class']
      }
    ],
    featured: true
  },
  {
    id: '2',
    name: 'Amalfi Coast, Italy',
    slug: 'amalfi-coast-italy',
    region: 'Europe',
    country: 'Italy',
    heroImage: 'https://images.pexels.com/photos/2422259/pexels-photo-2422259.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Dramatic cliffs, crystal-clear waters, and charming villages create the perfect Mediterranean escape.',
    bestTimeToVisit: 'May-June or September-October (warm weather, fewer crowds)',
    priceRange: 'luxury',
    travelType: ['relaxation', 'luxury', 'couple'],
    keyExperiences: [
      'Private boat tour along the coast',
      'Wine tasting at hillside vineyards',
      'Cooking class with local chef',
      'Sunset dinner in Positano'
    ],
    itineraries: [
      {
        duration: '5 days',
        title: 'Coastal Romance',
        description: 'Perfect for couples seeking relaxation and romance',
        highlights: ['Positano exploration', 'Capri day trip', 'Ravello gardens', 'Beach time']
      },
      {
        duration: '10 days',
        title: 'Grand Italian Journey',
        description: 'Combine Amalfi with Rome and Florence',
        highlights: ['7 days Amalfi Coast', '3 days Rome or Florence', 'Private transfers', 'All experiences included']
      }
    ],
    featured: true
  },
  {
    id: '3',
    name: 'Patagonia, Argentina',
    slug: 'patagonia-argentina',
    region: 'South America',
    country: 'Argentina',
    heroImage: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Vast wilderness, towering glaciers, and rugged mountains offer the ultimate adventure.',
    bestTimeToVisit: 'December-February (summer season, best weather)',
    priceRange: 'mid-range',
    travelType: ['adventure', 'nature'],
    keyExperiences: [
      'Perito Moreno Glacier trek',
      'Torres del Paine hiking',
      'Wildlife watching',
      'Estancia stay experience'
    ],
    itineraries: [
      {
        duration: '8 days',
        title: 'Patagonian Adventure',
        description: 'Active exploration of glaciers and mountains',
        highlights: ['El Calafate', 'Torres del Paine', 'Glacier trekking', 'Wildlife tours']
      },
      {
        duration: '12 days',
        title: 'Complete Patagonia',
        description: 'Both Argentine and Chilean Patagonia',
        highlights: ['El Calafate', 'Torres del Paine', 'Ushuaia', 'Punta Arenas', 'Multiple treks']
      }
    ],
    featured: true
  },
  {
    id: '4',
    name: 'Santorini, Greece',
    slug: 'santorini-greece',
    region: 'Europe',
    country: 'Greece',
    heroImage: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Iconic whitewashed villages, stunning sunsets, and ancient history on a volcanic island.',
    bestTimeToVisit: 'April-May or September-October (pleasant weather, fewer tourists)',
    priceRange: 'luxury',
    travelType: ['relaxation', 'luxury', 'couple'],
    keyExperiences: [
      'Sunset catamaran cruise',
      'Wine tasting tour',
      'Private photography tour',
      'Ancient Akrotiri ruins'
    ],
    itineraries: [
      {
        duration: '4 days',
        title: 'Romantic Getaway',
        description: 'Perfect honeymoon or couples retreat',
        highlights: ['Oia sunset', 'Beach hopping', 'Wine tour', 'Fine dining']
      }
    ],
    featured: false
  },
  {
    id: '5',
    name: 'Bali, Indonesia',
    slug: 'bali-indonesia',
    region: 'Asia',
    country: 'Indonesia',
    heroImage: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1920',
    description: 'Lush rice terraces, spiritual temples, and pristine beaches create a tropical paradise.',
    bestTimeToVisit: 'April-October (dry season)',
    priceRange: 'budget',
    travelType: ['relaxation', 'adventure', 'family'],
    keyExperiences: [
      'Sunrise trek at Mount Batur',
      'Traditional Balinese cooking class',
      'Temple ceremony visit',
      'Ubud rice terrace walk'
    ],
    itineraries: [
      {
        duration: '7 days',
        title: 'Bali Highlights',
        description: 'Culture, nature, and relaxation combined',
        highlights: ['Ubud cultural sites', 'Beach time', 'Temple visits', 'Water sports']
      },
      {
        duration: '10 days',
        title: 'Ultimate Bali',
        description: 'Complete island exploration',
        highlights: ['All 7-day highlights', 'Nusa Penida day trip', 'Spa experiences', 'Multiple regions']
      }
    ],
    featured: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    clientName: 'Sarah & Michael T.',
    clientLocation: 'California, USA',
    destinationId: '2',
    destinationName: 'Amalfi Coast, Italy',
    tripDuration: '10 days',
    travelStyle: 'couple',
    rating: 5,
    testimonialText: 'Our honeymoon was absolutely perfect. Every detail was handled with care, from the private boat tour to the surprise sunset dinner. The accommodations exceeded our expectations, and the personalized itinerary felt like it was made just for us.',
    painPointSolved: 'We were overwhelmed with planning and didn\'t know where to start. They took all the stress away and created our dream honeymoon.',
    featured: true
  },
  {
    id: '2',
    clientName: 'Jennifer M.',
    clientLocation: 'London, UK',
    destinationId: '1',
    destinationName: 'Kyoto, Japan',
    tripDuration: '7 days',
    travelStyle: 'solo',
    rating: 5,
    testimonialText: 'Traveling solo can be intimidating, but this agency made me feel supported every step of the way. The private tea ceremony was a once-in-a-lifetime experience, and the hotel they selected was in the perfect location. I felt safe, inspired, and completely immersed in Japanese culture.',
    painPointSolved: 'I was nervous about traveling alone internationally. Their 24/7 support and detailed guidance made me feel confident throughout the entire trip.',
    featured: true
  },
  {
    id: '3',
    clientName: 'The Rodriguez Family',
    clientLocation: 'Texas, USA',
    destinationId: '5',
    destinationName: 'Bali, Indonesia',
    tripDuration: '10 days',
    travelStyle: 'family',
    rating: 5,
    testimonialText: 'Traveling with kids (ages 6 and 9) seemed daunting, but they found activities everyone loved. The kids still talk about the cooking class and the beach time. Everything was family-friendly, and we never had to worry about logistics.',
    painPointSolved: 'Finding activities that work for both adults and young children is hard. They created an itinerary that kept everyone happy and engaged.',
    featured: true
  },
  {
    id: '4',
    clientName: 'David K.',
    clientLocation: 'Sydney, Australia',
    destinationId: '3',
    destinationName: 'Patagonia, Argentina',
    tripDuration: '12 days',
    travelStyle: 'solo',
    rating: 5,
    testimonialText: 'The Patagonia trek was challenging and rewarding. The guides were knowledgeable, the equipment was top-notch, and the scenery was beyond words. This agency clearly knows adventure travel.',
    painPointSolved: 'I wanted an authentic adventure without the hassle of coordinating multiple tour operators. They handled everything seamlessly.',
    featured: false
  },
  {
    id: '5',
    clientName: 'Emma & James L.',
    clientLocation: 'Toronto, Canada',
    destinationId: '4',
    destinationName: 'Santorini, Greece',
    tripDuration: '5 days',
    travelStyle: 'couple',
    rating: 5,
    testimonialText: 'Our anniversary trip was magical. The cave hotel with the caldera view was stunning, and the catamaran sunset cruise was the highlight of our year. Worth every penny.',
    featured: false
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '10 Hidden Beaches in the Mediterranean You\'ve Never Heard Of',
    slug: '10-hidden-beaches-mediterranean',
    excerpt: 'Skip the crowded tourist spots and discover secret Mediterranean shores where crystal-clear waters meet pristine sand.',
    content: 'Full blog content would go here...',
    category: 'top-10',
    heroImage: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=1920',
    author: 'Maria Santos',
    ctaText: 'Explore Mediterranean Destinations',
    ctaLink: '/destinations?region=Europe',
    published: true,
    createdAt: '2025-09-15'
  },
  {
    id: '2',
    title: 'Understanding the Etiquette of Tea Ceremonies in Asia',
    slug: 'tea-ceremony-etiquette-asia',
    excerpt: 'Learn the respectful practices and cultural significance behind traditional tea ceremonies in Japan, China, and beyond.',
    content: 'Full blog content would go here...',
    category: 'cultural',
    heroImage: 'https://images.pexels.com/photos/1263012/pexels-photo-1263012.jpeg?auto=compress&cs=tinysrgb&w=1920',
    author: 'Kenji Yamamoto',
    destinationId: '1',
    ctaText: 'Plan Your Trip to Japan',
    ctaLink: '/destinations/kyoto-japan',
    published: true,
    createdAt: '2025-09-10'
  },
  {
    id: '3',
    title: 'Our Team Just Explored Patagonia: Here\'s What We Learned',
    slug: 'team-explores-patagonia',
    excerpt: 'Our travel experts recently returned from Patagonia with insider tips, new partnerships, and unforgettable experiences to share.',
    content: 'Full blog content would go here...',
    category: 'agency-news',
    heroImage: 'https://images.pexels.com/photos/869258/pexels-photo-869258.jpeg?auto=compress&cs=tinysrgb&w=1920',
    author: 'Alex Thompson',
    destinationId: '3',
    ctaText: 'Discover Patagonia',
    ctaLink: '/destinations/patagonia-argentina',
    published: true,
    createdAt: '2025-09-20'
  }
];
