class PropertyFeatureEngineer:
    def engineer_features(self, property_data):
        return {
            # Basic property features
            'num_bedrooms': property_data['bedrooms'],
            'num_bathrooms': property_data.get('bathrooms', 1),
            'square_footage': property_data['square_feet'],
            'property_type_encoded': self.encode_property_type(property_data['property_type']),
            'has_garden': int(property_data.get('has_garden', False)),
            
            # Derived features
            'bedroom_to_bathroom_ratio': property_data['bedrooms'] / max(1, property_data.get('bathrooms', 1)),
            'price_per_sqft_estimate': self.estimate_price_per_sqft(property_data),
        }