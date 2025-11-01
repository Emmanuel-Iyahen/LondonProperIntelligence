// import React from 'react';

// const ExploreAreas = () => {
//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-6xl mx-auto px-4">
//         <h1 className="text-3xl font-bold text-gray-900 mb-8">Explore London Areas</h1>
//         <div className="bg-white rounded-lg shadow-lg p-8">
//           <p className="text-gray-600 text-center py-8">
//             Interactive area explorer coming soon...
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ExploreAreas;



// import React, { useState } from 'react'
// import { Search, Filter, MapPin, TrendingUp, Home, School, Train } from 'lucide-react'
// import InteractiveMap from '../components/InteractiveMap/InteractiveMap'
// import MarketInsights from '../components/MarketInsights/MarketInsights'

// const ExploreAreas = () => {
//   const [selectedArea, setSelectedArea] = useState(null)
//   const [activeTab, setActiveTab] = useState('areas') // 'areas', 'map', 'insights'

//   // ... (keep the existing state and data)

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-gray-900 mb-4">
//             Explore London Areas
//           </h1>
//           <p className="text-gray-600 text-lg">
//             Discover property trends, compare neighborhoods, and find investment opportunities
//           </p>
//         </div>

//         {/* Tab Navigation */}
//         <div className="flex space-x-1 mb-8 bg-white rounded-lg p-1 shadow-sm">
//           {['areas', 'map', 'insights'].map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
//                 activeTab === tab
//                   ? 'bg-blue-600 text-white'
//                   : 'text-gray-600 hover:text-gray-900'
//               }`}
//             >
//               {tab === 'areas' && 'Areas List'}
//               {tab === 'map' && 'Interactive Map'}
//               {tab === 'insights' && 'Market Insights'}
//             </button>
//           ))}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//           {/* Filters Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
//               <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
//                 <Filter className="h-5 w-5" />
//                 Filters
//               </h2>
//               {/* ... filters content from previous version ... */}
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="lg:col-span-3">
//             {activeTab === 'areas' && (
//               <>
//                 {/* Stats Overview and Areas Grid from previous version */}
//               </>
//             )}

//             {activeTab === 'map' && (
//               <InteractiveMap areas={areas} onAreaSelect={setSelectedArea} />
//             )}

//             {activeTab === 'insights' && (
//               <MarketInsights />
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ExploreAreas






import React, { useState } from 'react'
import { Search, Filter, MapPin, TrendingUp, Home, School, Train, Info } from 'lucide-react'
import InteractiveMap from '../components/InteractiveMap/InteractiveMap'
import MarketInsights from '../components/MarketInsights/MarketInsights'

const ExploreAreas = () => {
  const [selectedArea, setSelectedArea] = useState(null)
  const [activeTab, setActiveTab] = useState('map') // Start with map view
  const [filters, setFilters] = useState({
    priceRange: [300000, 1000000],
    propertyType: 'all',
    bedrooms: 'any'
  })

  // Area data (same as in map component for consistency)
  const areas = [
    {
      id: 1,
      name: 'Shoreditch',
      postcode: 'E1',
      position: [51.5255, -0.0836],
      avgPrice: 650000,
      pricePerSqFt: 950,
      growth: 12.5,
      transport: 92,
      schools: 85,
      description: 'Trendy area with great transport links and growing tech scene'
    },
    {
      id: 2,
      name: 'Islington',
      postcode: 'N1', 
      position: [51.5365, -0.1032],
      avgPrice: 850000,
      pricePerSqFt: 1100,
      growth: 8.2,
      transport: 95,
      schools: 90,
      description: 'Family-friendly with excellent schools and amenities'
    },
    {
      id: 3,
      name: 'Greenwich',
      postcode: 'SE10',
      position: [51.4831, -0.0093],
      avgPrice: 550000,
      pricePerSqFt: 750,
      growth: 15.3,
      transport: 78,
      schools: 82,
      description: 'Riverside location with good growth potential'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Explore London Areas
              </h1>
              <p className="text-gray-600 text-lg max-w-2xl">
                Interactive map showing property prices, growth areas, and investment opportunities across London
              </p>
            </div>
            {selectedArea && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-xs">
                <div className="flex items-center gap-2 mb-2">
                  <Info className="h-4 w-4 text-blue-600" />
                  <h3 className="font-semibold text-blue-900">Selected Area</h3>
                </div>
                <p className="text-blue-800 font-semibold">{selectedArea.name}</p>
                <p className="text-blue-700 text-sm">£{selectedArea.pricePerSqFt}/sqft • +{selectedArea.growth}% growth</p>
                <button 
                  onClick={() => setSelectedArea(null)}
                  className="text-blue-600 text-sm hover:text-blue-800 mt-2"
                >
                  Clear selection
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-8 bg-white rounded-lg p-1 shadow-sm">
          {[
            { id: 'map', label: 'Interactive Map', icon: MapPin },
            { id: 'areas', label: 'Areas List', icon: Home },
            { id: 'insights', label: 'Market Insights', icon: TrendingUp }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                activeTab === id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Map Filters
              </h2>
              
              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range (£)
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="100000"
                    max="2000000"
                    step="50000"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters({
                      ...filters,
                      priceRange: [filters.priceRange[0], parseInt(e.target.value)]
                    })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>£{filters.priceRange[0].toLocaleString()}</span>
                    <span>£{filters.priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Map Tips */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Map Tips
                </h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Click circles for area details</li>
                  <li>• Switch layers for different metrics</li>
                  <li>• Larger circles = higher values</li>
                  <li>• Colors show relative performance</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'map' && (
              <InteractiveMap 
                areas={areas} 
                onAreaSelect={setSelectedArea}
              />
            )}

            {activeTab === 'areas' && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-semibold mb-6">London Areas List</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {areas.map((area) => (
                    <div
                      key={area.id}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => setSelectedArea(area)}
                    >
                      <h3 className="font-semibold text-lg">{area.name}</h3>
                      <p className="text-gray-600">{area.postcode}</p>
                      <div className="mt-2 space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Price/sqft:</span>
                          <span className="font-semibold">£{area.pricePerSqFt}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Growth:</span>
                          <span className="font-semibold text-green-600">+{area.growth}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'insights' && (
              <MarketInsights />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExploreAreas