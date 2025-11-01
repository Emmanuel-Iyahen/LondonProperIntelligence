import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';

// Components
import Navigation from './components/Navigation/Navigation';

// Pages
import LandingPage from './pages/LandingPage';
import PredictPrice from './pages/PredictPrice';
import ExploreAreas from './pages/ExploreAreas';
import MyDashboard from './pages/MyDashboard';
import InsightsReport from './pages/InsightsReport';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/predict" element={<PredictPrice />} />
            <Route path="/explore" element={<ExploreAreas />} />
            <Route path="/dashboard" element={<MyDashboard />} />
            <Route path="/insights" element={<InsightsReport />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;