import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const handleRemoveItem = () => {
    removeFromCart(item.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex gap-4 py-4 border-b border-gray-200"
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-20 h-20 object-cover rounded-md"
      />
      
      <div className="flex-grow">
        <h3 className="font-semibold font-heading">{item.title}</h3>
        <p className="text-primary font-medium">GH₵ {item.price}</p>
        
        <div className="flex items-center mt-2">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="bg-gray-200 rounded-l-lg p-1 hover:bg-gray-300 transition-colors"
          >
            <Minus size={14} />
          </button>
          <div className="bg-gray-100 px-3 py-1 w-10 text-center">
            {item.quantity}
          </div>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="bg-gray-200 rounded-r-lg p-1 hover:bg-gray-300 transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
      
      <div className="flex flex-col items-end justify-between">
        <button
          onClick={handleRemoveItem}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          <X size={18} />
        </button>
        <p className="font-semibold">GH₵ {item.price * item.quantity}</p>
      </div>
    </motion.div>
  );
};

export default CartItem;