import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GeminiAssistant from './components/GeminiAssistant';
import Home from './src/pages/Home';
import SuperIntelligence from './src/pages/SuperIntelligence';
import AboutUs from './src/pages/AboutUs';
import CloudSecurity from './src/pages/CloudSecurity';
import ServicesIndustries from './src/pages/ServicesIndustries';
import Contact from './src/pages/Contact';

const AppContent: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/super-intelligence" element={<SuperIntelligence />} />
            <Route path="/cloud-security" element={<CloudSecurity />} />
            <Route path="/services-industries" element={<ServicesIndustries />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {pathname !== '/contact' && <Footer />}
        <GeminiAssistant />
    </div>
  );
};

const App: React.FC = () => (
    <Router>
      <AppContent />
    </Router>
);

export default App;
