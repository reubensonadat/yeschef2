import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Smartphone } from 'lucide-react';

const InstallPrompt = ({ isVisible, onInstall, onDismiss }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 400 }}
          className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 z-[60]" // Increased z-index
        >
          <div className="flex items-start gap-3">
            <div className="bg-primary text-white p-2 rounded-full flex-shrink-0">
              <Smartphone size={24} />
            </div>
            <div className="flex-grow">
              <h3 className="font-bold font-heading text-lg">Install YesChef App</h3>
              <p className="text-sm text-gray-600 mt-1">
                Get our app for a faster experience and easy access to your orders.
              </p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={onInstall}
                  className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors flex items-center gap-1"
                >
                  <Download size={16} />
                  Install
                </button>
                <button
                  onClick={onDismiss}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 transition-colors"
                >
                  Maybe Later
                </button>
              </div>
            </div>
            <button
              onClick={onDismiss}
              className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
            >
              <X size={20} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InstallPrompt;