class GeospatialFeatureEngineer:
    def engineer_features(self, postcode):
        return {
            # Distance features
            'distance_central_london_km': self.distance_to_central_london(postcode),
            'distance_nearest_tube_km': self.distance_to_nearest_tube(postcode),
            'distance_nearest_good_school_km': self.distance_to_good_school(postcode),
            
            # Area metrics
            'borough_avg_price': self.get_borough_avg_price(postcode),
            'transport_accessibility_score': self.calculate_transport_score(postcode),
            'school_quality_score': self.calculate_school_score(postcode),
            
            # London-specific geographic features
            'is_central_london': self.is_central_london(postcode),
            'is_north_london': self.is_north_london(postcode),
            'zone': self.get_tube_zone(postcode),
        }