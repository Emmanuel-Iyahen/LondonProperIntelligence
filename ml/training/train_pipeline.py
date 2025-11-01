class LondonPropertyModelTrainer:
    def train(self):
        # 1. Load London data from backend
        london_data = self.load_london_training_data()
        
        # 2. Feature engineering
        features = self.engineer_features(london_data)
        
        # 3. Train multiple models
        models = {
            'xgboost': self.train_xgboost(features),
            'random_forest': self.train_random_forest(features),
            'gradient_boosting': self.train_gradient_boosting(features)
        }
        
        # 4. Evaluate and select best model
        best_model = self.select_best_model(models, features)
        
        # 5. Save model and metadata
        self.save_model(best_model, features)
        
        # 6. Update backend
        self.update_backend_model()