import { ArrowRight, Clock, Award, Shield, Star } from 'lucide-react';
import { destinations, testimonials } from '../data/mockData';

interface HomeProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const featuredDestinations = destinations.filter(d => d.featured).slice(0, 4);
  const featuredTestimonials = testimonials.filter(t => t.featured).slice(0, 3);

  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1049302/pexels-photo-1049302.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
        </div>

        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in">
              Stop Planning.<br />Start Traveling.
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed">
              We craft personalized journeys that turn your travel dreams into unforgettable realities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('destinations')}
                className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Explore Destinations
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Wonder Travels?</h2>
            <p className="text-xl text-gray-600">Three reasons thousands of travelers trust us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-sky-50 to-blue-50 hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-600 rounded-full mb-6">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">24/7 Expert Support</h3>
              <p className="text-gray-700 leading-relaxed">
                Travel with confidence knowing our team is always available. From booking to arrival and beyond, we're here for you.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-full mb-6">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Itineraries</h3>
              <p className="text-gray-700 leading-relaxed">
                Your journey is unique. We design personalized experiences tailored to your interests, budget, and travel style.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-600 rounded-full mb-6">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Best Price Guarantee</h3>
              <p className="text-gray-700 leading-relaxed">
                Quality travel doesn't mean overpaying. We leverage our partnerships to deliver exceptional value on every booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Destinations</h2>
            <p className="text-xl text-gray-600">Discover your next adventure</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((destination) => (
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
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{destination.name}</h3>
                    <p className="text-gray-200 text-sm">{destination.region}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-4 line-clamp-2">{destination.description}</p>
                  <button className="text-sky-600 font-semibold flex items-center group-hover:text-sky-700 transition-colors">
                    Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('destinations')}
              className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              View All Destinations
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Travelers Say</h2>
            <p className="text-xl text-gray-600">Real experiences from real travelers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.testimonialText}"
                </p>
                <div className="border-t pt-6">
                  <p className="font-semibold text-gray-900">{testimonial.clientName}</p>
                  <p className="text-sm text-gray-600">{testimonial.destinationName}</p>
                  <p className="text-sm text-gray-500 mt-1">{testimonial.tripDuration}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('experiences')}
              className="text-sky-600 hover:text-sky-700 font-semibold text-lg flex items-center justify-center mx-auto group"
            >
              Read More Reviews <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-sky-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 text-sky-100 leading-relaxed">
            Let us create a personalized travel experience that exceeds your expectations. Your adventure begins with a simple conversation.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white hover:bg-gray-100 text-sky-600 px-10 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-xl"
          >
            Get Your Free Custom Quote
          </button>
        </div>
      </section>
    </div>
  );
}
