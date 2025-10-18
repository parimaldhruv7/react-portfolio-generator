import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Portfolio } from '../lib/supabase';
import { Search, MapPin, Star } from 'lucide-react';

export default function Home() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterLocation, setFilterLocation] = useState('');

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPortfolios(data || []);
    } catch (error) {
      console.error('Error fetching portfolios:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPortfolios = portfolios.filter(portfolio => {
    const matchesSearch = portfolio.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         portfolio.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = !filterRole || portfolio.title.toLowerCase().includes(filterRole.toLowerCase());
    const matchesLocation = !filterLocation || portfolio.location?.toLowerCase().includes(filterLocation.toLowerCase());
    return matchesSearch && matchesRole && matchesLocation;
  });

  const uniqueRoles = Array.from(new Set(portfolios.map(p => p.title))).filter(Boolean);
  const uniqueLocations = Array.from(new Set(portfolios.map(p => p.location))).filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-400 to-yellow-300">
      <div className="bg-yellow-400 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-5xl font-bold text-black mb-4">Meet Our Professionals</h1>
              <p className="text-xl text-gray-800">Meet the experts shaping the future of drone tech</p>
              <div className="w-20 h-1 bg-black mt-4"></div>
            </div>
            <Link
              to="/create"
              className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              List your Profile
            </Link>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search professionals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-yellow-50 border-none focus:outline-none focus:ring-2 focus:ring-yellow-600"
              />
            </div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-6 py-3 rounded-lg bg-white border-none focus:outline-none focus:ring-2 focus:ring-yellow-600"
            >
              <option value="">All Professions</option>
              {uniqueRoles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <select
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="px-6 py-3 rounded-lg bg-white border-none focus:outline-none focus:ring-2 focus:ring-yellow-600"
            >
              <option value="">All Locations</option>
              {uniqueLocations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          </div>
        ) : filteredPortfolios.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-700">No portfolios found. Be the first to create one!</p>
            <Link
              to="/create"
              className="inline-block mt-4 bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              Create Portfolio
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPortfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                className="bg-gradient-to-b from-yellow-200 to-yellow-100 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden mb-4 bg-white shadow-md">
                    {portfolio.profile_image ? (
                      <img
                        src={portfolio.profile_image}
                        alt={portfolio.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-yellow-600">
                        {portfolio.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-black mb-1">{portfolio.name}</h3>
                  <p className="text-sm text-gray-700 mb-2">Age: {portfolio.age || 'N/A'}</p>
                  <span className="bg-black text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
                    {portfolio.title}
                  </span>

                  {portfolio.location && (
                    <div className="flex items-center text-sm text-gray-700 mb-3">
                      <MapPin size={14} className="mr-1" />
                      {portfolio.location}
                    </div>
                  )}

                  {portfolio.rating && (
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < Math.floor(portfolio.rating!) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}
                        />
                      ))}
                      <span className="ml-2 text-sm font-semibold">{portfolio.rating}</span>
                    </div>
                  )}

                  <p className="text-sm text-gray-700 text-center mb-4 line-clamp-3">
                    {portfolio.bio || 'No bio provided'}
                  </p>

                  <div className="flex gap-2 mb-4">
                    <div className="text-center">
                      <p className="text-lg font-bold text-black">{portfolio.experience_years || 0} years</p>
                      <p className="text-xs text-gray-600">Experience</p>
                    </div>
                    <div className="w-px bg-gray-300"></div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-black">{portfolio.project_count || 0}</p>
                      <p className="text-xs text-gray-600">Projects</p>
                    </div>
                  </div>

                  {portfolio.skills && portfolio.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 justify-center mb-4">
                      {portfolio.skills.slice(0, 2).map((skill, index) => (
                        <span key={index} className="text-xs bg-white px-3 py-1 rounded-full text-gray-700">
                          {skill}
                        </span>
                      ))}
                      {portfolio.skills.length > 2 && (
                        <span className="text-xs bg-white px-3 py-1 rounded-full text-gray-700">
                          +{portfolio.skills.length - 2}
                        </span>
                      )}
                    </div>
                  )}

                  <Link
                    to={`/portfolio/${portfolio.id}`}
                    className="bg-black text-yellow-400 px-6 py-2 rounded-lg font-semibold hover:bg-gray-900 transition-colors flex items-center gap-2"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
