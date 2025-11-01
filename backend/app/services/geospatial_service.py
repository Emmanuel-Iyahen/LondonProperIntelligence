from typing import Dict, List, Tuple, Optional
from geopy.distance import geodesic
from app.utils.logging import log
from app.utils.cache import cache

class GeospatialService:
    def __init__(self):
        # Central London coordinates
        self.central_london = (51.5074, -0.1278)
        
        # Major tube stations coordinates (mock data)
        self.tube_stations = {
            'Kings Cross': (51.5308, -0.1238),
            'Waterloo': (51.5036, -0.1132),
            'Victoria': (51.4952, -0.1441),
            'Oxford Circus': (51.5150, -0.1415),
        }
    
    async def get_postcode_coordinates(self, postcode: str) -> Optional[Tuple[float, float]]:
        """Get coordinates for a postcode"""
        # Mock implementation - in production, use Postcodes.io API or similar
        postcode_coordinates = {
            'SW1A 1AA': (51.5010, -0.1246),  # Buckingham Palace
            'E1 6AN': (51.5255, -0.0836),    # Shoreditch
            'N1 9AG': (51.5365, -0.1032),    # Islington
            'SE10 9FR': (51.4831, -0.0093),  # Greenwich
        }
        
        # Try exact match first, then district
        if postcode in postcode_coordinates:
            return postcode_coordinates[postcode]
        
        postcode_district = postcode.split(' ')[0]
        for pc, coords in postcode_coordinates.items():
            if pc.startswith(postcode_district):
                return coords
        
        # Fallback to central London
        log.warning(f"Postcode {postcode} not found, using central London")
        return self.central_london
    
    async def calculate_distances(self, postcode: str) -> Dict[str, float]:
        """Calculate distances to key locations"""
        try:
            coordinates = await self.get_postcode_coordinates(postcode)
            if not coordinates:
                return {}
            
            distances = {}
            
            # Distance to central London
            distances['central_london_km'] = round(
                geodesic(coordinates, self.central_london).km, 2
            )
            
            # Distance to nearest tube station
            min_tube_distance = float('inf')
            for station, station_coords in self.tube_stations.items():
                distance = geodesic(coordinates, station_coords).km
                min_tube_distance = min(min_tube_distance, distance)
            
            distances['nearest_tube_km'] = round(min_tube_distance, 2)
            
            # Calculate transport score (0-100)
            tube_score = max(0, 100 - (min_tube_distance * 20))
            central_score = max(0, 100 - (distances['central_london_km'] * 5))
            distances['transport_score'] = round((tube_score + central_score) / 2, 1)
            
            return distances
            
        except Exception as e:
            log.error(f"Error calculating distances for {postcode}: {e}")
            return {}
    
    async def get_area_metrics(self, postcode: str) -> Dict[str, float]:
        """Get area-specific metrics"""
        # Mock implementation - in production, this would query databases/APIs
        # for school ratings, crime stats, amenity density, etc.
        
        postcode_district = postcode.split(' ')[0]
        
        # Mock area metrics based on postcode districts
        area_metrics = {
            'SW1A': {'school_score': 90.0, 'crime_index': 25.0, 'greenspace': 70.0},
            'E1': {'school_score': 75.0, 'crime_index': 45.0, 'greenspace': 60.0},
            'N1': {'school_score': 85.0, 'crime_index': 35.0, 'greenspace': 65.0},
            'SE10': {'school_score': 80.0, 'crime_index': 40.0, 'greenspace': 85.0},
        }
        
        return area_metrics.get(postcode_district, {
            'school_score': 75.0, 
            'crime_index': 40.0, 
            'greenspace': 65.0
        })

# Global geospatial service instance
geospatial_service = GeospatialService()