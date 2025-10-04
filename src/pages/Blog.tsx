import { useState, useMemo } from 'react';
import { Calendar, User, ArrowRight, BookOpen, Filter } from 'lucide-react';
import { blogPosts } from '../data/mockData';

interface BlogProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function Blog({ onNavigate }: BlogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      return selectedCategory === 'all' || post.category === selectedCategory;
    });
  }, [selectedCategory]);

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'top-10': return 'Top 10 Lists';
      case 'cultural': return 'Cultural Insights';
      case 'agency-news': return 'Agency News';
      default: return 'All Posts';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'top-10': return 'bg-emerald-100 text-emerald-700';
      case 'cultural': return 'bg-sky-100 text-sky-700';
      case 'agency-news': return 'bg-amber-100 text-amber-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gradient-to-br from-sky-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <BookOpen className="h-12 w-12 mr-4" />
            <h1 className="text-5xl font-bold">Travel Blog</h1>
          </div>
          <p className="text-xl text-sky-100 max-w-3xl">
            Travel inspiration, insider tips, and stories from around the world
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center mb-6">
            <Filter className="h-5 w-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Filter by Category</h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Posts ({blogPosts.length})
            </button>
            <button
              onClick={() => setSelectedCategory('top-10')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === 'top-10'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Top 10 Lists ({blogPosts.filter(p => p.category === 'top-10').length})
            </button>
            <button
              onClick={() => setSelectedCategory('cultural')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === 'cultural'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Cultural Insights ({blogPosts.filter(p => p.category === 'cultural').length})
            </button>
            <button
              onClick={() => setSelectedCategory('agency-news')}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === 'agency-news'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Agency News ({blogPosts.filter(p => p.category === 'agency-news').length})
            </button>
          </div>

          <div className="mt-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredPosts.length}</span> post{filteredPosts.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {filteredPosts.length > 0 && (
          <div className="mb-12">
            <div
              className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-96 lg:h-auto overflow-hidden">
                  <img
                    src={filteredPosts[0].heroImage}
                    alt={filteredPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-6 left-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(filteredPosts[0].category)}`}>
                      {getCategoryLabel(filteredPosts[0].category)}
                    </span>
                  </div>
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{new Date(filteredPosts[0].createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      <span>{filteredPosts[0].author}</span>
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-sky-600 transition-colors">
                    {filteredPosts[0].title}
                  </h2>
                  <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                    {filteredPosts[0].excerpt}
                  </p>
                  {filteredPosts[0].ctaText && filteredPosts[0].ctaLink && (
                    <button
                      onClick={() => {
                        if (filteredPosts[0].ctaLink?.includes('destinations')) {
                          onNavigate('destinations');
                        }
                      }}
                      className="text-sky-600 hover:text-sky-700 font-semibold flex items-center group-hover:translate-x-2 transition-transform"
                    >
                      {filteredPosts[0].ctaText} <ArrowRight className="ml-2 h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <div
              key={post.id}
              className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={post.heroImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
                    {getCategoryLabel(post.category)}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 text-xs text-gray-600 mb-3">
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    <span>{new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    <span>{post.author}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-700 mb-4 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {post.ctaText && post.ctaLink && (
                  <button
                    onClick={() => {
                      if (post.ctaLink?.includes('destinations')) {
                        onNavigate('destinations');
                      }
                    }}
                    className="text-sky-600 hover:text-sky-700 font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform"
                  >
                    {post.ctaText} <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <BookOpen className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600">Check back soon for new content</p>
          </div>
        )}

        <div className="mt-16 bg-gradient-to-br from-sky-600 to-blue-700 rounded-xl shadow-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Get Travel Tips Delivered to Your Inbox</h2>
          <p className="text-xl text-sky-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive travel insights, destination guides, and special offers.
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white hover:bg-gray-100 text-sky-600 px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
