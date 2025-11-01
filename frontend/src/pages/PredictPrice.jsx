import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PricePredictor from '../components/PricePredictor/PricePredictor';

const PredictPrice = () => {
  const [searchParams] = useSearchParams();
  const postcode = searchParams.get('postcode');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Property Price Prediction</h1>
          <p className="text-gray-600 mt-2">
            Get accurate price estimates for London properties
          </p>
          {postcode && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-700">Analyzing properties in: <strong>{postcode}</strong></p>
            </div>
          )}
        </div>

        <PricePredictor />
      </div>
    </div>
  );
};

export default PredictPrice;