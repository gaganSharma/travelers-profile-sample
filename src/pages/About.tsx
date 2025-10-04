import { Heart, Globe, Users, Award, Leaf, Shield, Mail } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const teamMembers = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: '15+ years of travel industry experience. Passionate about sustainable tourism and creating authentic cultural connections.',
    },
    {
      name: 'James Chen',
      role: 'Head of Destination Planning',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Explored 80+ countries. Specializes in adventure travel and off-the-beaten-path destinations.',
    },
    {
      name: 'Maria Santos',
      role: 'Senior Travel Consultant',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Expert in European travel and luxury experiences. Fluent in 5 languages.',
    },
    {
      name: 'David Thompson',
      role: 'Adventure Travel Specialist',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Former expedition leader with expertise in trekking, wildlife safaris, and extreme destinations.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Authentic Experiences',
      description: 'We believe in creating genuine connections between travelers and local cultures, going beyond tourist attractions.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Tourism',
      description: 'Committed to eco-friendly practices and supporting local communities while minimizing environmental impact.',
    },
    {
      icon: Shield,
      title: 'Trust & Transparency',
      description: 'Clear pricing, honest recommendations, and unwavering support throughout your entire journey.',
    },
  ];

  const certifications = [
    'ASTA Member',
    'IATA Certified',
    'Best Travel Agency 2024',
    'Sustainable Tourism Partner',
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gradient-to-br from-sky-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <Globe className="h-12 w-12 mr-4" />
            <h1 className="text-5xl font-bold">About Wanderlust Travel</h1>
          </div>
          <p className="text-xl text-sky-100 max-w-3xl">
            Crafting unforgettable journeys since 2010
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                Wanderlust Travel was born from a simple belief: travel should be transformative, not transactional. Founded in 2010 by Sarah Mitchell after a life-changing backpacking trip through Southeast Asia, our agency started with a mission to help others experience the world in meaningful ways.
              </p>
              <p>
                What began as a small operation run from a coffee shop has grown into a team of passionate travel experts who have collectively visited over 150 countries. But our core philosophy remains unchanged: every traveler deserves a personalized journey that speaks to their unique interests and dreams.
              </p>
              <p>
                Today, we're proud to have helped thousands of travelers create memories that last a lifetime, from romantic getaways and family adventures to solo expeditions and group celebrations. Our commitment to authentic experiences, sustainable practices, and exceptional service drives everything we do.
              </p>
            </div>
          </div>
          <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=1920"
              alt="Our team"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-600 rounded-full mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Meet Our Team</h2>
          <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Passionate travel experts dedicated to making your journey extraordinary
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="relative h-64">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-sky-600 font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-700 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-12 mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Certifications & Recognition</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg border-2 border-sky-200"
              >
                <div className="text-center">
                  <Award className="h-8 w-8 text-sky-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-900">{cert}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-sky-600 to-blue-700 rounded-xl shadow-xl p-12 text-center text-white">
          <Users className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
            We're more than a travel agency—we're a community of explorers, dreamers, and adventure seekers. Let's create your next unforgettable journey together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white hover:bg-gray-100 text-sky-600 px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              <Mail className="h-5 w-5 mr-2" />
              Get in Touch
            </button>
            <button
              onClick={() => onNavigate('destinations')}
              className="bg-sky-500 hover:bg-sky-400 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              <Globe className="h-5 w-5 mr-2" />
              Explore Destinations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
