
import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import PikuAssistant from './components/PikuAssistant';
import PromotionPopup from './components/PromotionPopup';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/Login'));

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Suspense fallback={
          <div className="min-h-[60vh] flex items-center justify-center bg-white">
            <div className="w-16 h-16 border-[6px] border-primary/20 border-t-primary rounded-full animate-spin"></div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/courses" element={<Home />} />
            <Route path="/course/:id" element={<Home />} /> 
          </Routes>
        </Suspense>
        <PromotionPopup />
        <PikuAssistant />
      </Layout>
    </Router>
  );
};

export default App;
