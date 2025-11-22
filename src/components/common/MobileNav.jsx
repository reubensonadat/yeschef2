import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Menu, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const MobileNav = () => {
  const location = useLocation();
  const { getCartItemsCount, setIsCartOpen } = useCart();

  // Get the cart count once at the top of the component
  const cartCount = getCartItemsCount();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/menu', icon: Menu, label: 'Menu' },
    // The cart is no longer a path, it's an action
    { icon: ShoppingCart, label: 'Cart', isAction: true }, 
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const active = !item.isAction && isActive(item.path); // Don't check 'active' for action buttons
          
          // If it's an action (like the cart), render a button
          if (item.isAction) {
            return (
              <button
                key={index}
                onClick={() => setIsCartOpen(true)} // Open the cart modal
                className={`flex flex-col items-center p-2 rounded-md transition-colors ${
                  active ? 'text-primary' : 'text-gray-500'
                }`}
              >
                <div className="relative">
                  <Icon size={24} />
                  {/* FIX: Only show the badge if the count is strictly greater than 0 */}
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}
                </div>
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            );
          }

          // Otherwise, render a normal Link
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center p-2 rounded-md transition-colors ${
                active ? 'text-primary' : 'text-gray-500'
              }`}
            >
              <div className="relative">
                <Icon size={24} />
              </div>
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;