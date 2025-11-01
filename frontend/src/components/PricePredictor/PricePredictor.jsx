import React from 'react';
import { useForm } from 'react-hook-form';
import { Home, Bed, Square } from 'lucide-react';
import { PROPERTY_TYPES } from '../../utils/constants';

const PricePredictor = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log('Property data:', data);
    // Will connect to prediction API
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Property Details
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property Type
            </label>
            <select
              {...register('propertyType', { required: 'Property type is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select type</option>
              {Object.entries(PROPERTY_TYPES).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            {errors.propertyType && (
              <p className="text-red-600 text-sm mt-1">{errors.propertyType.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bedrooms
            </label>
            <input
              {...register('bedrooms', { 
                required: 'Bedrooms required',
                valueAsNumber: true 
              })}
              type="number"
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            {errors.bedrooms && (
              <p className="text-red-600 text-sm mt-1">{errors.bedrooms.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Get Price Prediction
        </button>
      </form>
    </div>
  );
};

export default PricePredictor;