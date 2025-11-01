class SHAPAnalyzer:
    def explain_prediction(self, model, features, property_data):
        # Generate SHAP values for London property insights
        explainer = shap.TreeExplainer(model)
        shap_values = explainer.shap_values(features)
        
        return {
            'feature_importance': self.get_feature_importance(shap_values),
            'prediction_explanation': self.explain_single_prediction(shap_values, property_data),
            'london_insights': self.extract_london_insights(shap_values)
        }
    
    def extract_london_insights(self, shap_values):
        return {
            'central_london_premium': self.calculate_central_london_effect(),
            'transport_impact': self.quantify_transport_impact(),
            'school_catchment_value': self.measure_school_premium(),
            'borough_variation': self.analyze_borough_effects()
        }