import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const MenuItemModal = ({ item, isOpen, closeModal }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = () => {
    addToCart(item, quantity);
    closeModal();
    setQuantity(1);
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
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
            <div className="relative flex-shrink-0">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-md z-10"
              >
                <X size={20} />
              </button>
              
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
              />
            </div>
            
            {/* This div is now scrollable */}
            <div className="flex-grow overflow-y-auto p-6">
              <h2 className="text-2xl font-bold mb-2 font-heading">{item.title}</h2>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <p className="text-2xl font-bold text-primary mb-6">GH₵ {item.price}</p>
              
              <div className="flex items-center mb-6">
                <span className="mr-4 font-medium">Quantity:</span>
                <div className="flex items-center">
                  <button
                    onClick={decreaseQuantity}
                    className="bg-gray-200 rounded-l-lg p-2 hover:bg-gray-300 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <div className="bg-gray-100 px-4 py-2 w-12 text-center">
                    {quantity}
                  </div>
                  <button
                    onClick={increaseQuantity}
                    className="bg-gray-200 rounded-r-lg p-2 hover:bg-gray-300 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              
              <button
                onClick={handleAddToCart}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Add to Cart - GH₵ {item.price * quantity}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuItemModal;