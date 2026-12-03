import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GeminiAssistant from './components/GeminiAssistant';
import Home from './src/pages/home/Home';
import SuperIntelligence from './src/pages/SuperIntelligence';
import AboutUs from './src/pages/AboutUs';
import Security from './src/pages/Security';
import ServicesIndustries from './src/pages/ServicesIndustries';
import Blogs from './src/pages/Blogs';
const BlogAdmin = lazy(() => import('./src/pages/BlogAdmin'));

const AppContent: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen">
        {pathname !== '/contact' && <Navbar />}

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/super-intelligence" element={<SuperIntelligence />} />
            <Route path="/cloud-security" element={<Security />} />
            <Route path="/services-industries" element={<ServicesIndustries />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<Blogs />} />
            <Route path="/admin/blogs" element={<Suspense fallback={<div className="min-h-screen" /> }><BlogAdmin /></Suspense>} />
            <Route path="/contact" element={<Navigate to="/blogs" replace />} />
          </Routes>
        </main>

        {pathname !== '/contact' && pathname !== '/blogs' && pathname !== '/admin/blogs' && pathname !== '/cloud-security' && pathname !== '/super-intelligence' && <Footer />}
        {pathname !== '/admin/blogs' && pathname !== '/blogs' && pathname !== '/contact' && <GeminiAssistant />}
    </div>
  );
};

const App: React.FC = () => (
    <Router>
      <AppContent />
    </Router>
);

export default App;
