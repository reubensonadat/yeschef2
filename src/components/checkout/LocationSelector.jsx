import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Loader, AlertCircle } from 'lucide-react';

const LocationSelector = ({ address, onLocationUpdate, error }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [inputAddress, setInputAddress] = useState(address || '');

  const handleUseCurrentLocation = () => {
    setIsLoading(true);
    
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      setIsLoading(false);
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        // In a real app, you would use a reverse geocoding service to get the address
        // For this example, we'll just use the coordinates
        const address = `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`;
        
        setInputAddress(address);
        onLocationUpdate(address, { lat: latitude, lng: longitude });
        setIsLoading(false);
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('Unable to retrieve your location');
        setIsLoading(false);
      }
    );
  };

  const handleAddressChange = (e) => {
    const newAddress = e.target.value;
    setInputAddress(newAddress);
    onLocationUpdate(newAddress, null);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Delivery Address <span className="text-red-500">*</span>
      </label>
      
      <div className="relative">
        <MapPin size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Enter your delivery address"
          value={inputAddress}
          onChange={handleAddressChange}
          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
          required
        />
        {error && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            <AlertCircle size={18} className="text-red-500" />
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}
      
      <button
        type="button"
        onClick={handleUseCurrentLocation}
        disabled={isLoading}
        className="flex items-center gap-2 text-primary hover:text-red-700 transition-colors text-sm font-medium"
      >
        {isLoading ? (
          <>
            <Loader size={16} className="animate-spin" />
            Getting location...
          </>
        ) : (
          <>
            <MapPin size={16} />
            Use my current location
          </>
        )}
      </button>
    </div>
  );
};

export default LocationSelector;