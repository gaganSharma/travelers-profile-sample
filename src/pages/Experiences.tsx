import { useState, useMemo } from 'react';
import { Star, Users, Filter, Heart } from 'lucide-react';
import { testimonials } from '../data/mockData';

interface ExperiencesProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function Experiences({ onNavigate }: ExperiencesProps) {
  const [selectedTravelStyle, setSelectedTravelStyle] = useState<string>('all');
  const [selectedDestination, setSelectedDestination] = useState<string>('all');
  const [selectedRating, setSelectedRating] = useState<string>('all');

  const destinations = useMemo(() => {
    const uniqueDestinations = Array.from(
      new Set(testimonials.filter(t => t.destinationName).map(t => t.destinationName))
    );
    return ['all', ...uniqueDestinations];
  }, []);

  const filteredTestimonials = useMemo(() => {
    return testimonials.filter(testimonial => {
      const styleMatch = selectedTravelStyle === 'all' || testimonial.travelStyle === selectedTravelStyle;
      const destinationMatch = selectedDestination === 'all' || testimonial.destinationName === selectedDestination;
      const ratingMatch = selectedRating === 'all' || testimonial.rating === parseInt(selectedRating);
      return styleMatch && destinationMatch && ratingMatch;
    });
  }, [selectedTravelStyle, selectedDestination, selectedRating]);

  const averageRating = useMemo(() => {
    if (filteredTestimonials.length === 0) return 0;
    const sum = filteredTestimonials.reduce((acc, t) => acc + t.rating, 0);
    return (sum / filteredTestimonials.length).toFixed(1);
  }, [filteredTestimonials]);

  const resetFilters = () => {
    setSelectedTravelStyle('all');
    setSelectedDestination('all');
    setSelectedRating('all');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gradient-to-br from-sky-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <Heart className="h-12 w-12 mr-4" />
            <h1 className="text-5xl font-bold">Traveler Experiences</h1>
          </div>
          <p className="text-xl text-sky-100 max-w-3xl">
            Real stories from real travelers. Read about the unforgettable experiences we've created for thousands of happy clients.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">{filteredTestimonials.length}</div>
              <div className="text-sky-100">Reviews</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="flex items-center justify-center text-4xl font-bold mb-2">
                <Star className="h-8 w-8 fill-current mr-2" />
                {averageRating}
              </div>
              <div className="text-sky-100">Average Rating</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-sky-100">Would Recommend</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center mb-6">
            <Filter className="h-5 w-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Filter Reviews</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Travel Style
              </label>
              <select
                value={selectedTravelStyle}
                onChange={(e) => setSelectedTravelStyle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
              >
                <option value="all">All Travel Styles</option>
                <option value="solo">Solo Traveler</option>
                <option value="couple">Couple</option>
                <option value="family">Family</option>
                <option value="group">Group</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination
              </label>
              <select
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
              >
                {destinations.map(dest => (
                  <option key={dest} value={dest}>
                    {dest === 'all' ? 'All Destinations' : dest}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating
              </label>
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredTestimonials.length}</span> review{filteredTestimonials.length !== 1 ? 's' : ''}
            </p>
            <button
              onClick={resetFilters}
              className="text-sky-600 hover:text-sky-700 font-medium transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-4 w-4 mr-1" />
                  <span className="text-xs capitalize">{testimonial.travelStyle}</span>
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed flex-grow italic">
                "{testimonial.testimonialText}"
              </p>

              {testimonial.painPointSolved && (
                <div className="bg-sky-50 border-l-4 border-sky-600 p-4 mb-6 rounded-r-lg">
                  <p className="text-xs font-semibold text-sky-900 mb-1">Problem Solved:</p>
                  <p className="text-sm text-sky-800">{testimonial.painPointSolved}</p>
                </div>
              )}

              <div className="border-t pt-6">
                <p className="font-semibold text-gray-900 mb-1">{testimonial.clientName}</p>
                {testimonial.clientLocation && (
                  <p className="text-sm text-gray-600 mb-2">{testimonial.clientLocation}</p>
                )}
                {testimonial.destinationName && (
                  <p className="text-sm text-sky-600 font-medium mb-1">
                    Traveled to: {testimonial.destinationName}
                  </p>
                )}
                <p className="text-xs text-gray-500">{testimonial.tripDuration}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredTestimonials.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Star className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No reviews found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
            <button
              onClick={resetFilters}
              className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        <div className="mt-16 bg-gradient-to-br from-sky-600 to-blue-700 rounded-xl shadow-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Own Story?</h2>
          <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied travelers and let us craft an unforgettable journey for you.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white hover:bg-gray-100 text-sky-600 px-10 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Start Planning Your Trip
          </button>
        </div>
      </div>
    </div>
  );
}
