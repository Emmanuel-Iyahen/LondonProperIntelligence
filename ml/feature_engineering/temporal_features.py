class TemporalFeatureEngineer:
    def engineer_features(self):
        return {
            # Market timing
            'month_of_year': datetime.now().month,
            'quarter': (datetime.now().month - 1) // 3 + 1,
            'days_since_2020': (datetime.now() - datetime(2020, 1, 1)).days,
            
            # Market trends
            'london_avg_price_trend': self.get_london_price_trend(),
            'interest_rate_impact': self.calculate_interest_rate_impact(),
            'market_volatility': self.calculate_market_volatility(),
            
            # Seasonal effects
            'spring_buying_season': int(datetime.now().month in [3, 4, 5]),
            'autumn_selling_season': int(datetime.now().month in [9, 10, 11]),
        }