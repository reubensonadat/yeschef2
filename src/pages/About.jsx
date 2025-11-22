import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Award, Users, Target, ChefHat } from 'lucide-react';
import { BRAND_NAME, OPENING_HOURS, LOCATIONS } from '../utils/constants';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <>
      <Helmet>
        <title>About Us - YesChef Fast Food</title>
        <meta name="description" content={`Learn about ${BRAND_NAME}'s journey since 2017, our mission to bring authentic Ghanaian flavors to the world, and our passionate head chef.`} />
        <meta name="keywords" content={`About ${BRAND_NAME}, YesChef story, Ghanaian food mission, Accra restaurant history`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-red-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading">Our Story</h1>
            <p className="text-xl">
              Bringing the heart and soul of Ghanaian cuisine to every plate since 2017.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-bold mb-6 font-heading">From Humble Beginnings</h2>
              <p className="text-gray-600 mb-4">
                {BRAND_NAME} was born in 2017 from a simple passion: to share the authentic, vibrant flavors of Ghana with everyone. What started as a small kitchen with a big dream has grown into a beloved brand, known for its quality, consistency, and heart.
              </p>
              <p className="text-gray-600 mb-4">
                We believe that food is more than just sustenance; it's a connection to culture, family, and celebration. Every dish we prepare is a tribute to the rich culinary heritage of Ghana, made with recipes passed down through generations.
              </p>
              <p className="text-gray-600">
                Our commitment is to you: to serve food that is not only delicious but also made with the freshest ingredients and a whole lot of love.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="relative">
              <img
                src="/images/about-chef.jpg" // Placeholder image
                alt="YesChef Kitchen"
                className="rounded-lg shadow-xl w-full h-96 object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants} className="order-2 lg:order-1 relative">
              <img
                src="/images/about-team.jpg" // Placeholder image
                alt="YesChef Team"
                className="rounded-lg shadow-xl w-full h-96 object-cover"
              />
            </motion.div>
            <motion.div variants={itemVariants} className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-6 font-heading flex items-center">
                <ChefHat className="mr-3 text-primary" />
                Our Head Chef
              </h2>
              <p className="text-gray-600 mb-4">
                At the heart of our kitchen is our head chef, a culinary artist with over 15 years of experience in Ghanaian and international cuisine. Trained in Accra and inspired by their grandmother's cooking, our chef is the guardian of our authentic flavors.
              </p>
              <p className="text-gray-600">
                Their philosophy is simple: respect the ingredients, honor the tradition, and innovate with care. This dedication ensures that every meal from {BRAND_NAME} is a memorable experience.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-16 bg-light">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 font-heading">Our Mission & Values</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="bg-white p-6 rounded-lg shadow-md text-center">
              <Target className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-heading">Our Mission</h3>
              <p className="text-gray-600">
                To be the leading provider of authentic Ghanaian fast food, delivering exceptional taste and quality that connects our customers to the heart of Ghana.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-6 rounded-lg shadow-md text-center">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-heading">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality. From farm-fresh produce to premium meats, every ingredient is selected to ensure the best taste and experience.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-6 rounded-lg shadow-md text-center">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-heading">Community Focus</h3>
              <p className="text-gray-600">
                We are proud to be a part of the Accra community. We source locally when possible and strive to create a welcoming space for everyone.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;