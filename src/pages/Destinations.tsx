import { useState, useMemo } from 'react';
import { MapPin, DollarSign, Filter, ArrowRight } from 'lucide-react';
import { destinations } from '../data/mockData';
import { Destination } from '../types';

interface DestinationsProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function Destinations({ onNavigate }: DestinationsProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [selectedTravelType, setSelectedTravelType] = useState<string>('all');

  const regions = useMemo(() => {
    const uniqueRegions = Array.from(new Set(destinations.map(d => d.region)));
    return ['all', ...uniqueRegions];
  }, []);

  const filteredDestinations = useMemo(() => {
    return destinations.filter(destination => {
      const regionMatch = selectedRegion === 'all' || destination.region === selectedRegion;
      const priceMatch = selectedPriceRange === 'all' || destination.priceRange === selectedPriceRange;
      const travelTypeMatch = selectedTravelType === 'all' || destination.travelType.includes(selectedTravelType as any);
      return regionMatch && priceMatch && travelTypeMatch;
    });
  }, [selectedRegion, selectedPriceRange, selectedTravelType]);

  const resetFilters = () => {
    setSelectedRegion('all');
    setSelectedPriceRange('all');
    setSelectedTravelType('all');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gradient-to-br from-sky-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Explore Destinations</h1>
          <p className="text-xl text-sky-100">
            Discover incredible places around the world, tailored to your style and budget
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center mb-6">
            <Filter className="h-5 w-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Filter Destinations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Region
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
              >
                {regions.map(region => (
                  <option key={region} value={region}>
                    {region === 'all' ? 'All Regions' : region}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Range
              </label>
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
              >
                <option value="all">All Price Ranges</option>
                <option value="budget">Budget</option>
                <option value="mid-range">Mid-Range</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Travel Type
              </label>
              <select
                value={selectedTravelType}
                onChange={(e) => setSelectedTravelType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
              >
                <option value="all">All Types</option>
                <option value="adventure">Adventure</option>
                <option value="family">Family</option>
                <option value="luxury">Luxury</option>
                <option value="relaxation">Relaxation</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredDestinations.length}</span> destination{filteredDestinations.length !== 1 ? 's' : ''}
            </p>
            <button
              onClick={resetFilters}
              className="text-sky-600 hover:text-sky-700 font-medium transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
            <div
              key={destination.id}
              onClick={() => onNavigate('destination-detail', { id: destination.id })}
              className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.heroImage}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                    destination.priceRange === 'budget' ? 'bg-green-500 text-white' :
                    destination.priceRange === 'mid-range' ? 'bg-blue-500 text-white' :
                    'bg-amber-500 text-white'
                  }`}>
                    {destination.priceRange}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{destination.name}</h3>
                  <div className="flex items-center text-gray-200">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{destination.region}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-700 mb-4 leading-relaxed">{destination.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.travelType.map((type, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-sky-50 text-sky-700 text-xs font-medium rounded-full"
                    >
                      {type}
                    </span>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600 mb-3">
                    <span className="font-semibold">Best Time:</span> {destination.bestTimeToVisit}
                  </p>
                  <button className="text-sky-600 font-semibold flex items-center group-hover:text-sky-700 transition-colors w-full justify-center bg-sky-50 hover:bg-sky-100 py-2 rounded-lg">
                    View Details <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <MapPin className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No destinations found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
            <button
              onClick={resetFilters}
              className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
