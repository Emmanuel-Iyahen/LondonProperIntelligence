import numpy as np
import pandas as pd
import joblib
from typing import Dict, List, Any, Optional
from app.utils.logging import log
from app.utils.cache import cache
from app.schemas.property_schemas import SHAPExplanation

class PredictionService:
    def __init__(self):
        self.model = None
        self.feature_names = None
        self.load_model()
    
    def load_model(self):
        """Load the trained ML model and feature names"""
        try:
            # In production, this would load from S3 or model registry
            # For now, we'll use a mock implementation
            self.model = MockPropertyModel()
            self.feature_names = [
                'bedrooms', 'bathrooms', 'square_feet', 'property_type_encoded',
                'distance_central', 'transport_score', 'school_score'
            ]
            log.info("Prediction model loaded successfully")
        except Exception as e:
            log.error(f"Error loading prediction model: {e}")
            raise
    
    async def predict_property_price(self, property_data: Dict[str, Any]) -> Dict[str, Any]:
        """Predict property price with explanations"""
        try:
            # Generate features
            features = await self._generate_features(property_data)
            
            # Make prediction
            predicted_price = self.model.predict([features])[0]
            
            # Calculate confidence (mock implementation)
            confidence = max(0.7, min(0.95, 1 - (abs(predicted_price - 650000) / 1000000)))
            
            # Generate SHAP explanations
            key_factors = self._generate_shap_explanations(features, property_data)
            
            # Get comparable properties
            comparable_properties = await self._get_comparable_properties(property_data)
            
            # Get area insights
            area_insights = await self._get_area_insights(property_data['postcode'])
            
            return {
                'predicted_price': round(predicted_price, 2),
                'confidence_interval': round(confidence, 2),
                'price_per_sqft': round(predicted_price / property_data.get('square_feet', 750), 2),
                'key_factors': key_factors,
                'comparable_properties': comparable_properties,
                'area_insights': area_insights
            }
            
        except Exception as e:
            log.error(f"Prediction error: {e}")
            raise
    
    async def _generate_features(self, property_data: Dict[str, Any]) -> List[float]:
        """Generate feature vector for prediction"""
        # Mock feature generation - in real implementation, this would:
        # 1. Geocode postcode to get coordinates
        # 2. Calculate distances to central London, stations, schools
        # 3. Get area metrics from database
        # 4. Encode categorical variables
        
        features = [
            property_data.get('bedrooms', 2),
            property_data.get('bathrooms', 1),
            property_data.get('square_feet', 750),
            self._encode_property_type(property_data.get('property_type', 'flat')),
            3.2,  # distance to central London (miles)
            85.0, # transport score
            78.0  # school score
        ]
        
        return features
    
    def _encode_property_type(self, property_type: str) -> int:
        """Encode property type to numerical value"""
        type_mapping = {
            'flat': 0,
            'terraced': 1,
            'semi-detached': 2,
            'detached': 3,
            'maisonette': 4
        }
        return type_mapping.get(property_type, 0)
    
    def _generate_shap_explanations(self, features: List[float], property_data: Dict[str, Any]) -> List[SHAPExplanation]:
        """Generate SHAP-style explanations for the prediction"""
        # Mock SHAP explanations - in real implementation, use SHAP library
        explanations = [
            SHAPExplanation(
                feature="Square Footage",
                impact=features[2] * 500,  # £500 per sqft
                value=property_data.get('square_feet', 750),
                description="Larger properties command higher prices"
            ),
            SHAPExplanation(
                feature="Number of Bedrooms", 
                impact=features[0] * 25000,  # £25k per bedroom
                value=property_data.get('bedrooms', 2),
                description="Additional bedrooms increase property value"
            ),
            SHAPExplanation(
                feature="Transport Accessibility",
                impact=features[5] * 1000,  # £1k per point
                value=85.0,
                description="Good transport links boost property values"
            ),
            SHAPExplanation(
                feature="Property Type",
                impact=15000 if property_data.get('property_type') == 'detached' else 5000,
                value=property_data.get('property_type', 'flat'),
                description="Detached properties typically have higher values"
            )
        ]
        
        # Sort by absolute impact
        explanations.sort(key=lambda x: abs(x.impact), reverse=True)
        return explanations
    
    async def _get_comparable_properties(self, property_data: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Get comparable properties for reference"""
        # Mock data - in real implementation, query database
        return [
            {
                'postcode': 'SW1A 1AB',
                'property_type': property_data.get('property_type', 'flat'),
                'bedrooms': property_data.get('bedrooms', 2),
                'price': 645000,
                'distance': 0.2
            },
            {
                'postcode': 'SW1A 1AC', 
                'property_type': property_data.get('property_type', 'flat'),
                'bedrooms': property_data.get('bedrooms', 2),
                'price': 662000,
                'distance': 0.3
            }
        ]
    
    async def _get_area_insights(self, postcode: str) -> Optional[Dict[str, Any]]:
        """Get insights for the area"""
        # Mock data - in real implementation, query database
        return {
            'postcode_district': postcode.split(' ')[0],
            'area_name': 'Westminster',
            'avg_price': 850000,
            'price_per_sqft': 1100,
            'annual_growth': 8.2,
            'transport_score': 95.0,
            'school_score': 90.0,
            'investment_potential': 0.82
        }

class MockPropertyModel:
    """Mock ML model for property price prediction"""
    def predict(self, X):
        # Simple linear model for demonstration
        # Base price + features * coefficients
        base_price = 400000
        coefficients = [25000, 15000, 500, 15000, -10000, 1000, 800]
        
        predictions = []
        for features in X:
            price = base_price + sum(f * c for f, c in zip(features, coefficients))
            # Add some randomness
            price += np.random.normal(0, 50000)
            predictions.append(max(100000, price))
        
        return predictions

# Global prediction service instance
prediction_service = PredictionService()