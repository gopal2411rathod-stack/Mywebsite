
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import { LeadModalProvider } from './components/LeadModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogPostDetailPage from './pages/BlogPostDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import ServicesPage from './pages/ServicesPage';
import SolutionsPage from './pages/SolutionsPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <Router>
      <LeadModalProvider>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostDetailPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              
              {/* Dynamic Routes for Services and Solutions to handle the 40+ pages requirement */}
              <Route path="/services/:category/:slug" element={<ServiceDetailPage />} />
              <Route path="/solutions/:category/:slug" element={<ServiceDetailPage />} />
              
              {/* Catch-all for overview pages that weren't explicitly requested to be fully built out in this prompt but are linked */}
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              
              <Route path="*" element={
                <div className="min-h-[70vh] flex items-center justify-center bg-background">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold font-heading mb-4">404</h1>
                    <p className="text-xl text-muted-foreground mb-8">Page not found</p>
                    <a href="/" className="text-primary font-medium hover:underline">Back to home</a>
                  </div>
                </div>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster />
      </LeadModalProvider>
    </Router>
  );
}

export default App;
