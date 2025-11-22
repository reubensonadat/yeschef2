import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { menuItems, categories } from '../data/menuItems';
import SearchBar from '../components/menu/SearchBar';
import CategoryFilter from '../components/menu/CategoryFilter';
import MenuItemCard from '../components/menu/MenuItemCard';
import MenuItemModal from '../components/menu/MenuItemModal';

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  const filteredItems = useMemo(() => {
    let filtered = menuItems;

    // Filter by category
    if (activeCategory !== 'All') {
      filtered = filtered.filter(item => item.category === activeCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [activeCategory, searchTerm]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Our Menu - YesChef Fast Food</title>
        <meta name="description" content="Explore the delicious menu at YesChef Fast Food. From Jollof Rice to Kenkey, find your favorite Ghanaian dishes here." />
        <meta name="keywords" content="YesChef menu, Jollof Rice, Kenkey, Ghanaian food, Accra restaurant" />
      </Helmet>

      <section className="py-16 bg-light">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-4 font-heading">Our Menu</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our wide selection of authentic Ghanaian dishes, prepared with love and the freshest ingredients.
            </p>
          </motion.div>

          <SearchBar setSearchTerm={setSearchTerm} />
          <CategoryFilter
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />

          {filteredItems.length > 0 ? (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  openModal={openModal}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-500 text-lg">No items found matching your criteria.</p>
            </motion.div>
          )}
        </div>
      </section>

      <MenuItemModal
        item={selectedItem}
        isOpen={isModalOpen}
        closeModal={closeModal}
      />
    </>
  );
};

export default Menu;