import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, User, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import LocationSelector from './LocationSelector';
import PaymentButton from './PaymentButton';

const CheckoutForm = ({ closeCheckout, closeModal }) => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    notes: '',
    address: '',
    coordinates: null
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!customerInfo.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!customerInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      // Regex for Ghanaian phone numbers (e.g., 0541234567 or +233541234567)
      const ghanaianPhoneRegex = /^(\+?233|0)[245-9]\d{8}$/;
      if (!ghanaianPhoneRegex.test(customerInfo.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Please enter a valid Ghanaian phone number (e.g., 0541234567 or +233541234567)';
      }
    }
    
    if (!customerInfo.address.trim()) {
      newErrors.address = 'Delivery address is required';
    }
    
    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    setIsFormValid(isValid);
    return isValid;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Revalidate form when input changes
    validateForm();
  };

  const handleLocationUpdate = (address, coordinates) => {
    setCustomerInfo(prev => ({ ...prev, address, coordinates }));
    if (errors.address) {
      setErrors(prev => ({ ...prev, address: '' }));
    }
    
    // Revalidate form when location changes
    validateForm();
  };

  const handlePaymentSuccess = (reference) => {
    // Create WhatsApp message
    const orderDetails = cartItems.map(item => 
      `${item.title} (x${item.quantity}): GH₵ ${item.price * item.quantity}`
    ).join('\n');
    
    const message = `*New Order - YesChef Fast Food*\n\n*Customer Details:*\nName: ${customerInfo.name}\nPhone: ${customerInfo.phone}\nAddress: ${customerInfo.address}\n\n*Order Details:*\n${orderDetails}\n\n*Total: GH₵ ${getCartTotal()}*\n\n*Notes:*\n${customerInfo.notes || 'N/A'}\n\nPayment Reference: ${reference.reference}\n\n${customerInfo.coordinates ? `Location: https://maps.google.com/?q=${customerInfo.coordinates.lat},${customerInfo.coordinates.lng}` : ''}`;
    
    // Clear cart and close modals
    clearCart();
    closeModal();
    
    // Open WhatsApp in a new tab
    const whatsappUrl = `https://wa.me/233576086006?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handlePayment = () => {
    // This function will be called before payment is initiated
    // The actual validation happens in validateForm
    setIsSubmitting(true);
    return validateForm();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 h-full flex flex-col"
    >
      <button
        onClick={closeCheckout}
        className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft size={18} />
        Back to Cart
      </button>
      
      {Object.keys(errors).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-2"
        >
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium">Please fix the following errors:</p>
            <ul className="list-disc list-inside mt-1 text-sm">
              {Object.values(errors).map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
      
      <div className="space-y-4 flex-1 overflow-y-auto pr-2">
        <div className="relative">
          <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={customerInfo.name}
            onChange={handleInputChange}
            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            required
          />
        </div>
        
        <div className="relative">
          <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number (e.g., 0541234567)"
            value={customerInfo.phone}
            onChange={handleInputChange}
            className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
              errors.phone ? 'border-red-500' : 'border-gray-300'
            }`}
            required
          />
        </div>
        
        <LocationSelector
          address={customerInfo.address}
          onLocationUpdate={handleLocationUpdate}
          error={errors.address}
        />

        <div className="relative">
          <MessageSquare size={18} className="absolute left-3 top-3 text-gray-400" />
          <textarea
            name="notes"
            placeholder="Any additional notes for the chef? (e.g., extra shito, no onions)"
            value={customerInfo.notes}
            onChange={handleInputChange}
            rows={3}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>
      </div>
      
      <div className="pt-2 mt-auto">
        <PaymentButton
          amount={getCartTotal() * 100}
          onSuccess={handlePaymentSuccess}
          disabled={isSubmitting}
          onClick={handlePayment}
          customerInfo={customerInfo}
          isFormValid={isFormValid}
        />
      </div>
    </motion.div>
  );
};

export default CheckoutForm;