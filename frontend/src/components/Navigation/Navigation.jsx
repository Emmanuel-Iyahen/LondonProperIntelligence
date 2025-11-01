import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">
              LondonProperty.ai
            </Link>
          </div>
          <div className="flex space-x-8">
            <Link 
              to="/" 
              className={`${location.pathname === '/' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700'} px-3 py-2 text-sm font-medium`}
            >
              Home
            </Link>
            <Link 
              to="/predict" 
              className={`${location.pathname === '/predict' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700'} px-3 py-2 text-sm font-medium`}
            >
              Predict
            </Link>
            <Link 
              to="/explore" 
              className={`${location.pathname === '/explore' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700'} px-3 py-2 text-sm font-medium`}
            >
              Explore
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;