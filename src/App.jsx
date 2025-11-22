import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import MobileNav from './components/common/MobileNav';
import InstallPrompt from './components/common/InstallPrompt'; // Import the component
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Profile from './pages/Profile';
import CartModal from './components/cart/CartModal';

function App() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later
      setDeferredPrompt(e);
      // Show our custom install prompt after a short delay
      setTimeout(() => {
        setShowInstallPrompt(true);
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the A2HS prompt');
        } else {
          console.log('User dismissed the A2HS prompt');
        }
        setDeferredPrompt(null);
        setShowInstallPrompt(false);
      });
    }
  };

  const handleDismissPrompt = () => {
    setShowInstallPrompt(false);
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-light">
        <Helmet>
          <title>YesChef Fast Food - Authentic Ghanaian Flavors</title>
          <meta name="description" content="Experience authentic Ghanaian flavors with YesChef Fast Food. Order Jollof, Kenkey, and more for delivery in Accra." />
          <meta name="keywords" content="orderyeschef, YesChef Fast Food, Jollof Delivery Accra, Kenkey, Ghanaian food" />
        </Helmet>
        
        <Header />
        
        <main className="flex-grow">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/about" element={<About />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </motion.div>
        </main>
        
        <Footer />
        <MobileNav />
        <CartModal />
        <InstallPrompt
          isVisible={showInstallPrompt}
          onInstall={handleInstallClick}
          onDismiss={handleDismissPrompt}
        />
      </div>
    </CartProvider>
  );
}

export default App;