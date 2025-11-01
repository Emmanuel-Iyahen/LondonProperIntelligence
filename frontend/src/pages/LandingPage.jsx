import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, TrendingUp, MapPin, Shield } from 'lucide-react';
import PropertySearch from '../components/PropertySearch/PropertySearch';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleSearch = (postcode) => {
    navigate(`/predict?postcode=${postcode}`);
  };

  const features = [
    {
      icon: <Home className="h-8 w-8" />,
      title: 'AI Price Predictions',
      description: 'Accurate property valuations using machine learning'
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: 'Market Insights',
      description: 'Identify undervalued areas and growth opportunities'
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: 'Location Intelligence',
      description: 'School ratings, transport links, and local amenities'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Data-Driven Decisions',
      description: 'Make informed property investments with confidence'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              London Property
              <span className="text-blue-600"> Intelligence</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover hidden property opportunities in London with AI-powered market analysis
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <PropertySearch onSearch={handleSearch} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose Our Platform?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;