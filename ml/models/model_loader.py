

class LondonPropertyPredictor:
    def __init__(self):
        self.model = self.load_model()
        self.feature_engineer = LondonFeatureEngineer()
        self.shap_analyzer = SHAPAnalyzer()
    
    def predict(self, property_data):
        # Feature engineering
        features = self.feature_engineer.engineer_all_features(property_data)
        
        # ML prediction
        prediction = self.model.predict([features])[0]
        
        # SHAP explanations
        explanations = self.shap_analyzer.explain_prediction(
            self.model, features, property_data
        )
        
        
        return {
            'price': prediction,
            'confidence': self.calculate_confidence(features),
            'price_per_sqft': prediction / property_data.get('square_feet', 1),
            'feature_impacts': explanations
        }