import React, { useState } from 'react';
import { PaystackButton } from 'react-paystack';
import { BRAND_NAME } from '../../utils/constants';

const PaymentButton = ({ amount, onSuccess, disabled, onClick, customerInfo, isFormValid }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;
  
  // Generate a unique reference for this transaction
  const reference = `YESCHEF_${Date.now()}`;
  
  // Create a placeholder email using customer's name if available
  const placeholderEmail = customerInfo.name 
    ? `${customerInfo.name.replace(/\s+/g, '.').toLowerCase()}@orderyeschef.com`
    : 'customer@orderyeschef.com';

  const handlePaystackSuccess = (reference) => {
    setIsProcessing(false);
    onSuccess(reference);
  };

  const handlePaystackClose = () => {
    setIsProcessing(false);
  };

  const handlePaymentClick = () => {
    // Validate the form before proceeding with payment
    const isValid = onClick();
    
    if (isValid) {
      setIsProcessing(true);
      return true; // Allow Paystack modal to open
    } else {
      return false; // Prevent Paystack modal from opening
    }
  };

  const componentProps = {
    email: placeholderEmail,
    amount,
    reference,
    metadata: {
      custom_fields: [
        {
          display_name: "Merchant Name",
          variable_name: "merchant_name",
          value: BRAND_NAME
        },
        {
          display_name: "Customer Name",
          variable_name: "customer_name",
          value: customerInfo.name || 'N/A'
        },
        {
          display_name: "Customer Phone",
          variable_name: "customer_phone",
          value: customerInfo.phone || 'N/A'
        }
      ]
    },
    publicKey,
    onSuccess: handlePaystackSuccess,
    onClose: handlePaystackClose,
    currency: 'GHS',
    channels: ['card', 'bank', 'ussd', 'qr'],
  };

  if (!publicKey) {
    return (
      <button
        disabled={true}
        className="w-full bg-gray-400 text-white py-3 rounded-lg font-semibold cursor-not-allowed"
      >
        Payment System Not Configured
      </button>
    );
  }

  return (
    <PaystackButton
      {...componentProps}
      className={`w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors ${
        disabled || isProcessing || !isFormValid ? 'opacity-50 cursor-not-allowed' : ''
      }`}
      disabled={disabled || isProcessing || !isFormValid}
      text={isProcessing ? "Processing..." : `Pay GH₵ ${(amount / 100).toFixed(2)}`}
      onClick={handlePaymentClick}
    />
  );
};

export default PaymentButton;