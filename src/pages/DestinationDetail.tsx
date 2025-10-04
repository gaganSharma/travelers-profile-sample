import { MapPin, Calendar, DollarSign, Star, ArrowLeft } from 'lucide-react';
import { destinations } from '../data/mockData';

interface DestinationDetailProps {
  destinationId: string;
  onNavigate: (page: string, params?: any) => void;
}

export default function DestinationDetail({ destinationId, onNavigate }: DestinationDetailProps) {
  const destination = destinations.find(d => d.id === destinationId);

  if (!destination) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Destination not found</h2>
          <button
            onClick={() => onNavigate('destinations')}
            className="text-sky-600 hover:text-sky-700 font-semibold"
          >
            Back to Destinations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="relative h-[60vh]">
        <img
          src={destination.heroImage}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <button
              onClick={() => onNavigate('destinations')}
              className="text-white hover:text-sky-200 mb-6 flex items-center transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Destinations
            </button>
            <h1 className="text-5xl font-bold text-white mb-4">{destination.name}</h1>
            <div className="flex items-center text-white text-lg space-x-6">
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                <span>{destination.region}</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="h-5 w-5 mr-2" />
                <span className="capitalize">{destination.priceRange.replace('-', ' ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">About This Destination</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{destination.description}</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Calendar className="h-6 w-6 text-sky-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Best Time to Visit</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{destination.bestTimeToVisit}</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Star className="h-6 w-6 text-sky-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Key Experiences</h2>
              </div>
              <ul className="space-y-4">
                {destination.keyExperiences.map((experience, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-sky-600 rounded-full mt-2 mr-4"></div>
                    <p className="text-gray-700 text-lg">{experience}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Curated Itineraries</h2>
              <div className="space-y-6">
                {destination.itineraries.map((itinerary, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-sky-600 pl-6 py-4 bg-gradient-to-r from-sky-50 to-transparent rounded-r-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{itinerary.title}</h3>
                      <span className="px-3 py-1 bg-sky-600 text-white text-sm font-semibold rounded-full">
                        {itinerary.duration}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">{itinerary.description}</p>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-900">Highlights:</p>
                      <div className="flex flex-wrap gap-2">
                        {itinerary.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-white border border-sky-200 text-sky-700 text-sm rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-xl shadow-lg p-8 text-white sticky top-24">
              <h3 className="text-2xl font-bold mb-4">Plan Your Trip to {destination.name}</h3>
              <p className="text-sky-100 mb-6 leading-relaxed">
                Let our experts create a personalized itinerary that matches your interests and budget.
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span className="text-sm">Custom itinerary design</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span className="text-sm">Accommodation recommendations</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span className="text-sm">Activity bookings</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span className="text-sm">24/7 travel support</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('contact', { destination: destination.name })}
                className="w-full bg-white hover:bg-gray-100 text-sky-600 px-6 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
              >
                Request a Custom Quote
              </button>

              <p className="text-xs text-sky-200 text-center mt-4">
                Free consultation • No commitment required
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
