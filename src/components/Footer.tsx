import { Plane, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Plane className="h-8 w-8 text-sky-500" />
              <span className="text-xl font-bold text-white">Wonder Travel Agency</span>
            </div>
            <p className="text-sm">
              Creating unforgettable journeys and authentic travel experiences around the world.
            </p>
            <div className="flex space-x-4">
              <button className="hover:text-sky-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="hover:text-sky-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </button>
              <button className="hover:text-sky-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('destinations')}
                  className="hover:text-sky-500 transition-colors text-sm"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('travel-tips')}
                  className="hover:text-sky-500 transition-colors text-sm"
                >
                  Travel Tips
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('experiences')}
                  className="hover:text-sky-500 transition-colors text-sm"
                >
                  Client Experiences
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('blog')}
                  className="hover:text-sky-500 transition-colors text-sm"
                >
                  Blog
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-sky-500 transition-colors text-sm"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-sky-500 transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-sky-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">123 Travel Lane, Suite 100<br />San Francisco, CA 94102</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-sky-500 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-sky-500 flex-shrink-0" />
                <span className="text-sm">contact@wondertravelagency.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Wonder Travel Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
