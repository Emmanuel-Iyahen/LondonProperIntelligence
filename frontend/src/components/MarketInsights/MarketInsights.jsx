import React from 'react'
import { TrendingUp, Users, Home, PoundSterling } from 'lucide-react'

const MarketInsights = () => {
  const insights = [
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: 'Market Trends',
      description: 'London prices up 5.2% year-over-year',
      trend: 'positive'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Demand',
      description: 'High demand in East London',
      trend: 'positive'
    },
    {
      icon: <Home className="h-6 w-6" />,
      title: 'New Developments',
      description: '15 major projects in pipeline',
      trend: 'positive'
    },
    {
      icon: <PoundSterling className="h-6 w-6" />,
      title: 'Rental Yield',
      description: 'Average 4.1% across London',
      trend: 'neutral'
    }
  ]

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Market Insights</h3>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <div className={`p-2 rounded-full ${
              insight.trend === 'positive' ? 'bg-green-100 text-green-600' :
              insight.trend === 'negative' ? 'bg-red-100 text-red-600' :
              'bg-blue-100 text-blue-600'
            }`}>
              {insight.icon}
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">{insight.title}</h4>
              <p className="text-gray-600 text-sm">{insight.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarketInsights