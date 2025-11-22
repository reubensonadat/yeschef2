import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Clock, Settings, LogOut, HelpCircle } from 'lucide-react';

const Profile = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  useEffect(() => {
    setIsModalOpen(true);
  }, []);

  const closeModal = () => {
    setIsModalOpen(false);
    window.history.back();
  };

  const menuItems = [
    { icon: User, label: 'My Profile', disabled: true },
    { icon: Clock, label: 'Order History', disabled: true },
    { icon: Settings, label: 'Settings', disabled: true },
    { icon: HelpCircle, label: 'Help & Support', disabled: true },
    { icon: LogOut, label: 'Log Out', disabled: true },
  ];

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black bg-opacity-50" // Increased z-index
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="bg-white rounded-lg max-w-md w-full max-h-[90vh] flex flex-col" // Added max-h and flex-col
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200 flex-shrink-0">
              <h2 className="text-2xl font-bold font-heading">Profile</h2>
              <button
                onClick={closeModal}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            {/* This div is now scrollable */}
            <div className="flex-grow overflow-y-auto p-4">
              <div className="text-center py-8">
                <div className="bg-gray-200 w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User size={40} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Welcome to YesChef!</h3>
                <p className="text-gray-600 mb-6">
                  Profile features are coming soon. We're working hard to bring you a personalized experience.
                </p>
              </div>

              <div className="space-y-2">
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={index}
                      disabled={item.disabled}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                        item.disabled
                          ? 'text-gray-400 cursor-not-allowed bg-gray-50'
                          : 'text-dark hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Profile;