import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  ArrowRight, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  Truck,
  ChefHat,
  Heart
} from 'lucide-react';
import { menuItems } from '../data/menuItems';
import { BRAND_NAME, PHONE_NUMBERS, LOCATIONS, OPENING_HOURS } from '../utils/constants';
import CartButton from '../components/cart/CartButton';

const Home = () => {
  // Get bestsellers (first 4 items with highest price as a simple heuristic)
  const bestsellers = [...menuItems]
    .sort((a, b) => b.price - a.price)
    .slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <>
      <Helmet>
        <title>YesChef Fast Food - Authentic Ghanaian Flavors Delivered</title>
        <meta name="description" content="Order authentic Ghanaian food from YesChef Fast Food. Jollof, Kenkey, and more delivered fresh to your door in Accra." />
        <meta name="keywords" content="orderyeschef, YesChef Fast Food, Jollof Delivery Accra, Kenkey, Ghanaian food delivery" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-red-700 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold mb-6 font-heading"
            >
              Authentic Ghanaian Flavors Delivered to Your Doorstep
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl mb-8"
            >
              Experience the taste of Ghana with our signature Jollof, Kenkey, and more. Fresh ingredients, bold flavors, delivered fast.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/menu"
                className="bg-secondary text-dark font-bold py-3 px-8 rounded-lg hover:bg-yellow-400 transition-colors inline-flex items-center justify-center"
              >
                Order Now
                <ArrowRight size={20} className="ml-2" />
              </Link>
              
              <a
                href={`tel:${PHONE_NUMBERS.main}`}
                className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-primary transition-colors inline-flex items-center justify-center"
              >
                <Phone size={20} className="mr-2" />
                Call Us
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="text-center">
              <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 font-heading">Fast Delivery</h3>
              <p className="text-gray-600">Hot and fresh food delivered to your doorstep in no time</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center">
              <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 font-heading">Authentic Recipes</h3>
              <p className="text-gray-600">Traditional Ghanaian flavors prepared by expert chefs</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center">
              <div className="bg-primary bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 font-heading">Made with Love</h3>
              <p className="text-gray-600">Every dish is prepared with care using the freshest ingredients</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 font-heading">Customer Favorites</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Try our most popular dishes that keep our customers coming back for more
            </p>
          </motion.div>
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {bestsellers.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-2 right-2 bg-primary text-white px-2 py-1 rounded-md text-sm font-semibold">
                    GH₵ {item.price}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 font-heading">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                  
                  <Link
                    to="/menu"
                    className="text-primary font-medium hover:text-red-700 transition-colors inline-flex items-center"
                  >
                    View Details
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-10">
            <Link
              to="/menu"
              className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-red-700 transition-colors inline-flex items-center"
            >
              View Full Menu
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 font-heading">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ordering from YesChef is simple and convenient
            </p>
          </motion.div>
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="text-center">
              <div className="bg-secondary text-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2 font-heading">Choose Your Meal</h3>
              <p className="text-gray-600">Browse our menu and select your favorite Ghanaian dishes</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center">
              <div className="bg-secondary text-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2 font-heading">Place Your Order</h3>
              <p className="text-gray-600">Add items to your cart and proceed to secure checkout</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="text-center">
              <div className="bg-secondary text-dark w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2 font-heading">Enjoy Your Food</h3>
              <p className="text-gray-600">Sit back and relax as we deliver your hot meal to your doorstep</p>
            </motion.div>
            </motion.div>
          </div>
        </section>
    
        {/* Promotional Banner Section */}
        <section className="py-16 bg-gradient-to-r from-secondary to-yellow-400">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold mb-4 text-dark font-heading">Craving Something Delicious?</h2>
              <p className="text-dark text-lg mb-8 max-w-2xl mx-auto">
                Don't wait! Order now and satisfy your hunger with the best Ghanaian food in Accra.
              </p>
              <Link
                to="/menu"
                className="bg-dark text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors inline-flex items-center"
              >
                Order Now
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </motion.div>
          </div>
        </section>
      </>
    );
  };
  
  export default Home;