import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import { AnimatePresence } from 'framer-motion';

import HomePage from '@/pages/HomePage';
// HistoriasRealesPage, ErroresEnsenanPage, BizcerebrosPage are now part of BizterapiasPage
import BizterapiasPage from '@/pages/BizterapiasPage';
import AiBizBladesPage from '@/pages/AiBizBladesPage';
import BiznatalidadPage from '@/pages/BiznatalidadPage'; // This is "Biz Parenting"

// Placeholder for old pages if needed, or remove if fully replaced
import NosotrosPage from '@/pages/NosotrosPage';
import ServiciosPage from '@/pages/ServiciosPage';
import BlogPage from '@/pages/BlogPage';
import GuiasPage from '@/pages/explora/GuiasPage';
import RecursosPage from '@/pages/explora/RecursosPage';
import ComunidadVipPage from '@/pages/explora/ComunidadVipPage';
import FaqPage from '@/pages/explora/FaqPage';


function RouteContent() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/ai-biz-blades" element={<AiBizBladesPage />} />
        <Route path="/biznatalidad" element={<BiznatalidadPage />} /> 
        <Route path="/bizterapias" element={<BizterapiasPage />} />
        
        {/* Redirect old routes to the new Bizterapias structure or remove if not needed */}
        <Route path="/historias-reales" element={<Navigate to="/bizterapias" replace state={{ defaultTab: "historiasReales" }} />} />
        <Route path="/errores-que-ensenan" element={<Navigate to="/bizterapias" replace state={{ defaultTab: "erroresEnsenan" }} />} />
        <Route path="/bizcerebros" element={<Navigate to="/bizterapias" replace state={{ defaultTab: "bizcerebros" }} />} />

        {/* Keep other old routes if they are still linked or part of sitemap, otherwise remove */}
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/servicios" element={<ServiciosPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/explora/guias" element={<GuiasPage />} />
        <Route path="/explora/recursos" element={<RecursosPage />} />
        <Route path="/explora/comunidad-vip" element={<ComunidadVipPage />} />
        <Route path="/explora/faq" element={<FaqPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-grow pt-[88px]"> 
          <RouteContent />
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;