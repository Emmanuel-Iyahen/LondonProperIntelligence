

// import React from 'react'

// const InteractiveMap = ({ areas, onAreaSelect }) => {
//   // This would integrate with Leaflet/Google Maps in a real implementation
//   return (
//     <div className="bg-white rounded-lg shadow-lg p-6">
//       <h3 className="text-lg font-semibold mb-4">London Property Heat Map</h3>
//       <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
//         <p className="text-gray-600">Interactive Map Coming Soon</p>
//         <p className="text-sm text-gray-500 mt-2">
//           This will show property prices, growth areas, and investment opportunities
//         </p>
//       </div>
//       <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
//         <div className="flex items-center">
//           <div className="w-4 h-4 bg-green-500 mr-1"></div>
//           <span>High Growth</span>
//         </div>
//         <div className="flex items-center">
//           <div className="w-4 h-4 bg-yellow-500 mr-1"></div>
//           <span>Medium</span>
//         </div>
//         <div className="flex items-center">
//           <div className="w-4 h-4 bg-orange-500 mr-1"></div>
//           <span>Stable</span>
//         </div>
//         <div className="flex items-center">
//           <div className="w-4 h-4 bg-red-500 mr-1"></div>
//           <span>Declining</span>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default InteractiveMap



import React, { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle, LayersControl } from 'react-leaflet'
import { MapPin, Home, TrendingUp, PoundSterling } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
import L from 'leaflet'
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'

let DefaultIcon = L.divIcon({
  html: `<div style="background-color: #2563eb; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
})

L.Marker.prototype.options.icon = DefaultIcon

const InteractiveMap = ({ areas, onAreaSelect }) => {
  const [activeLayer, setActiveLayer] = useState('price') // 'price', 'growth', 'transport'

  // London center coordinates
  const center = [51.5074, -0.1278]

  // Sample area data with coordinates
  const areaData = [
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
    },
    {
      id: 4,
      name: 'Kensington',
      postcode: 'SW7',
      position: [51.4995, -0.1827],
      avgPrice: 1500000,
      pricePerSqFt: 1800,
      growth: 4.2,
      transport: 88,
      schools: 94,
      description: 'Luxury area with premium amenities'
    },
    {
      id: 5,
      name: 'Camden',
      postcode: 'NW1',
      position: [51.5390, -0.1426],
      avgPrice: 720000,
      pricePerSqFt: 980,
      growth: 9.8,
      transport: 90,
      schools: 80,
      description: 'Vibrant cultural hub with good transport'
    }
  ]

  // Get color based on metric value
  const getColor = (value, metric) => {
    switch (metric) {
      case 'price':
        if (value > 1200) return '#ef4444' // red
        if (value > 900) return '#f97316'  // orange
        if (value > 700) return '#eab308'  // yellow
        return '#22c55e'                   // green
      case 'growth':
        if (value > 12) return '#22c55e'   // green
        if (value > 8) return '#eab308'    // yellow
        if (value > 5) return '#f97316'    // orange
        return '#ef4444'                   // red
      case 'transport':
        if (value > 90) return '#22c55e'   // green
        if (value > 80) return '#eab308'   // yellow
        if (value > 70) return '#f97316'   // orange
        return '#ef4444'                   // red
      default:
        return '#3b82f6'
    }
  }

  // Get radius based on metric
  const getRadius = (area, metric) => {
    switch (metric) {
      case 'price':
        return (area.pricePerSqFt / 20) * 100
      case 'growth':
        return area.growth * 100
      case 'transport':
        return area.transport * 4
      default:
        return 500
    }
  }

  // Get metric value for display
  const getMetricValue = (area, metric) => {
    switch (metric) {
      case 'price': return `£${area.pricePerSqFt}/sqft`
      case 'growth': return `${area.growth}% growth`
      case 'transport': return `${area.transport}% score`
      default: return ''
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Map Controls */}
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold mb-3">London Property Heat Map</h3>
        
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setActiveLayer('price')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              activeLayer === 'price' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <PoundSterling className="h-4 w-4" />
            Price Heat Map
          </button>
          
          <button
            onClick={() => setActiveLayer('growth')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              activeLayer === 'growth' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            Growth Areas
          </button>
          
          <button
            onClick={() => setActiveLayer('transport')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
              activeLayer === 'transport' 
                ? 'bg-purple-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <MapPin className="h-4 w-4" />
            Transport Access
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded mr-1"></div>
            <span>High Value</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded mr-1"></div>
            <span>Medium</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-orange-500 rounded mr-1"></div>
            <span>Average</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded mr-1"></div>
            <span>Lower Value</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="h-96 w-full">
        <MapContainer
          center={center}
          zoom={11}
          style={{ height: '100%', width: '100%' }}
          className="rounded-b-lg"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Heat Map Circles */}
          {areaData.map((area) => (
            <Circle
              key={area.id}
              center={area.position}
              radius={getRadius(area, activeLayer)}
              pathOptions={{
                fillColor: getColor(
                  activeLayer === 'price' ? area.pricePerSqFt :
                  activeLayer === 'growth' ? area.growth :
                  area.transport,
                  activeLayer
                ),
                color: getColor(
                  activeLayer === 'price' ? area.pricePerSqFt :
                  activeLayer === 'growth' ? area.growth :
                  area.transport,
                  activeLayer
                ),
                fillOpacity: 0.4,
                weight: 2,
                opacity: 0.8
              }}
            />
          ))}

          {/* Area Markers */}
          {areaData.map((area) => (
            <Marker 
              key={area.id} 
              position={area.position}
              eventHandlers={{
                click: () => onAreaSelect && onAreaSelect(area),
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h4 className="font-semibold text-gray-900 mb-1">{area.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{area.postcode}</p>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Price:</span>
                      <span className="font-semibold">£{(area.avgPrice / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price/sqft:</span>
                      <span className="font-semibold">£{area.pricePerSqFt}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Growth:</span>
                      <span className="font-semibold text-green-600">+{area.growth}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Transport:</span>
                      <span className="font-semibold">{area.transport}%</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => onAreaSelect && onAreaSelect(area)}
                    className="w-full mt-3 bg-blue-600 text-white py-1 px-3 rounded text-sm hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Current Layer Info */}
      <div className="p-4 bg-gray-50 rounded-b-lg border-t">
        <p className="text-sm text-gray-600">
          Showing: <strong className="text-gray-800">
            {activeLayer === 'price' && 'Price per square foot heat map'}
            {activeLayer === 'growth' && 'Annual growth percentage'}
            {activeLayer === 'transport' && 'Transport accessibility score'}
          </strong>
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Click on areas to see detailed information. Circle size indicates relative value.
        </p>
      </div>
    </div>
  )
}

export default InteractiveMap