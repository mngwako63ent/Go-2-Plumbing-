/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import KnowledgeHub from './pages/KnowledgeHub';
import Contact from './pages/Contact';
import { Geysers, WaterManagement, IndustrialResidential } from './pages/ServicePages';
import { Emergency } from './pages/Emergency';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app initialization and asset loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/geysers" element={<Geysers />} />
            <Route path="/services/water-management" element={<WaterManagement />} />
            <Route path="/services/industrial" element={<IndustrialResidential />} />
            <Route path="/services/residential" element={<IndustrialResidential />} />
            <Route path="/about" element={<About />} />
            <Route path="/knowledge-hub" element={<KnowledgeHub />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/emergency" element={<Emergency />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
