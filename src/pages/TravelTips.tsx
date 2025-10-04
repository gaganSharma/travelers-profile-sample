import { Backpack, Shield, Wallet, FileText, Plane, ArrowRight } from 'lucide-react';

interface TravelTipsProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function TravelTips({ onNavigate }: TravelTipsProps) {
  const tipsCategories = [
    {
      icon: Backpack,
      title: 'Packing Guides',
      color: 'from-emerald-500 to-green-600',
      tips: [
        {
          title: 'The Essential Carry-On for a 10-Day Trip',
          description: 'Master the art of minimalist packing with our comprehensive guide. Learn how to fit everything you need in a single carry-on, saving time and baggage fees.',
          highlights: ['Capsule wardrobe strategies', 'Space-saving techniques', 'Must-have items', 'Weather adaptability'],
          relatedDestination: null
        },
        {
          title: 'Packing for Different Climates',
          description: 'From tropical beaches to arctic adventures, learn how to pack smart for any weather condition without overpacking.',
          highlights: ['Layering strategies', 'Versatile clothing choices', 'Climate-specific essentials', 'Shoe selection tips'],
          relatedDestination: null
        }
      ]
    },
    {
      icon: Shield,
      title: 'Safety & Documentation',
      color: 'from-sky-500 to-blue-600',
      tips: [
        {
          title: 'Navigating European Entry Requirements',
          description: 'Stay updated on visa requirements, ETIAS authorization, and entry protocols for seamless European travel.',
          highlights: ['Visa requirements by country', 'ETIAS registration process', 'Passport validity rules', 'COVID-19 protocols'],
          relatedDestination: 'Europe'
        },
        {
          title: 'Travel Insurance: What You Really Need',
          description: 'Understand the different types of travel insurance and choose the right coverage for your trip style and destination.',
          highlights: ['Medical coverage essentials', 'Trip cancellation protection', 'Adventure activity coverage', 'Pre-existing conditions'],
          relatedDestination: null
        }
      ]
    },
    {
      icon: Wallet,
      title: 'Budgeting & Money',
      color: 'from-amber-500 to-orange-600',
      tips: [
        {
          title: 'How to Travel Southeast Asia on a Mid-Range Budget',
          description: 'Experience the best of Southeast Asia without breaking the bank. Get insider tips on where to save and where to splurge.',
          highlights: ['Daily budget breakdowns', 'Affordable accommodation options', 'Food cost strategies', 'Transportation savings'],
          relatedDestination: 'Asia'
        },
        {
          title: 'Currency Exchange and Payment Tips',
          description: 'Avoid hidden fees and unfavorable exchange rates with our expert advice on handling money abroad.',
          highlights: ['Best exchange methods', 'Credit card recommendations', 'ATM withdrawal strategies', 'Avoiding scams'],
          relatedDestination: null
        }
      ]
    },
    {
      icon: FileText,
      title: 'Planning & Preparation',
      color: 'from-violet-500 to-purple-600',
      tips: [
        {
          title: 'Creating the Perfect Itinerary: A Step-by-Step Guide',
          description: 'Learn how to balance must-see attractions, hidden gems, and relaxation time for an unforgettable trip.',
          highlights: ['Time management strategies', 'Avoiding over-planning', 'Building in flexibility', 'Day-by-day planning'],
          relatedDestination: null
        },
        {
          title: 'Best Time to Book Flights and Hotels',
          description: 'Timing is everything. Discover when to book for the best prices and availability.',
          highlights: ['Optimal booking windows', 'Seasonal pricing patterns', 'Last-minute vs advance booking', 'Price tracking tools'],
          relatedDestination: null
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gradient-to-br from-sky-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <Plane className="h-12 w-12 mr-4" />
            <h1 className="text-5xl font-bold">Travel Tips & Guides</h1>
          </div>
          <p className="text-xl text-sky-100 max-w-3xl">
            Expert advice and practical tips to help you travel smarter, safer, and more confidently
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-16">
          {tipsCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <div key={categoryIndex} className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">{category.title}</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {category.tips.map((tip, tipIndex) => (
                    <div
                      key={tipIndex}
                      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 group"
                    >
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-sky-600 transition-colors">
                        {tip.title}
                      </h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        {tip.description}
                      </p>

                      <div className="mb-6">
                        <p className="text-sm font-semibold text-gray-900 mb-3">Key Topics:</p>
                        <div className="space-y-2">
                          {tip.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start">
                              <div className="flex-shrink-0 w-1.5 h-1.5 bg-sky-600 rounded-full mt-2 mr-3"></div>
                              <p className="text-gray-700 text-sm">{highlight}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {tip.relatedDestination && (
                        <button
                          onClick={() => onNavigate('destinations', { region: tip.relatedDestination })}
                          className="text-sky-600 hover:text-sky-700 font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform"
                        >
                          Explore {tip.relatedDestination} Destinations
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-sky-600 to-blue-700 rounded-xl shadow-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need Personalized Advice?</h2>
          <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
            Our travel experts are here to answer your questions and help you plan the perfect trip tailored to your needs.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white hover:bg-gray-100 text-sky-600 px-10 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Get Expert Consultation
          </button>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              onClick={() => onNavigate('destinations')}
              className="text-left p-6 border-2 border-gray-200 rounded-lg hover:border-sky-600 hover:bg-sky-50 transition-all group"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-sky-600 transition-colors">
                Destination Guides
              </h3>
              <p className="text-gray-600 text-sm">
                Detailed information about our featured destinations
              </p>
            </button>

            <button
              onClick={() => onNavigate('blog')}
              className="text-left p-6 border-2 border-gray-200 rounded-lg hover:border-sky-600 hover:bg-sky-50 transition-all group"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-sky-600 transition-colors">
                Travel Blog
              </h3>
              <p className="text-gray-600 text-sm">
                Stories, tips, and inspiration from around the world
              </p>
            </button>

            <button
              onClick={() => onNavigate('experiences')}
              className="text-left p-6 border-2 border-gray-200 rounded-lg hover:border-sky-600 hover:bg-sky-50 transition-all group"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-sky-600 transition-colors">
                Traveler Experiences
              </h3>
              <p className="text-gray-600 text-sm">
                Real stories from travelers who've used our services
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
