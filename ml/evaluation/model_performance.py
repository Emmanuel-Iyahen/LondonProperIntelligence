
class BusinessModelEvaluator:
    def evaluate(self, model, test_data):
        return {
            # Technical metrics
            'rmse': calculate_rmse(model, test_data),
            'mae': calculate_mae(model, test_data),
            'r2': calculate_r2(model, test_data),
            
            # Business metrics
            'accuracy_within_10_percent': self.accuracy_within_10_percent(model, test_data),
            'high_value_accuracy': self.high_value_property_accuracy(model, test_data),
            'borough_level_accuracy': self.borough_level_performance(model, test_data),
            'investment_decision_accuracy': self.investment_decision_support_accuracy(model, test_data)
        }