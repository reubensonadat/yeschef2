import React from 'react';
import { useCart } from '../../context/CartContext';
import { ShoppingCart } from 'lucide-react';

const CartButton = () => {
  const { getCartItemsCount, setIsCartOpen } = useCart();
  const itemCount = getCartItemsCount();

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="relative p-2 text-dark hover:text-primary transition-colors"
    >
      <ShoppingCart size={24} />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {itemCount > 9 ? '9+' : itemCount}
        </span>
      )}
    </button>
  );
};

export default CartButton;