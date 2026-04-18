'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function DesignCategories() {
  const categories = [
    { emoji: '🛏️', label: 'Bedroom' },
    { emoji: '🍳', label: 'Kitchen' },
    { emoji: '🚿', label: 'Bathroom' },
    { emoji: '🪑', label: 'Sofa' },
    { emoji: '🚪', label: 'Door' },
    { emoji: '📦', label: 'Almari' },
    { emoji: '🏠', label: 'Hall' },
    { emoji: '💼', label: 'Office' },
    { emoji: '🛋️', label: 'Living Room' },
    { emoji: '🍽️', label: 'Dining Room' },
    { emoji: '🍴', label: 'Modular Kitchen' },
    { emoji: '👔', label: 'Wardrobe' },
    { emoji: '🎨', label: 'Interior Decoration' },
    { emoji: '🛠️', label: 'Furniture Design' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        duration: 0.3,
      },
    },
  };

  return (
    <section id="categories" className="py-16 md:py-20 bg-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="section-title">Design Categories</h2>
          <p className="section-subtitle">
            Explore our expertise across diverse interior design specializations
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              className="group relative cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              onClick={() => console.log('Category clicked:', category.label)}
            >
              <motion.div
                className="bg-gradient-to-br from-gray-900/60 via-gray-800/40 to-dark border border-yellow-500/30 rounded-2xl p-6 md:p-7 text-center backdrop-blur-sm transition-all duration-300 min-h-220px flex flex-col items-center justify-center relative overflow-hidden shadow-lg"
                whileHover={{
                  boxShadow: '0 15px 40px rgba(212, 175, 55, 0.4)',
                  borderColor: 'rgba(212, 175, 55, 0.7)',
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/10 to-yellow-500/0"
                  initial={{ x: -100 }}
                  whileHover={{ x: 100 }}
                  transition={{ duration: 0.4 }}
                />

                <motion.div
                  className="text-6xl md:text-7xl mb-3 md:mb-4 relative z-10"
                  whileHover={{ rotate: 12, scale: 1.15 }}
                  transition={{ duration: 0.2 }}
                >
                  {category.emoji}
                </motion.div>

                <h3 className="text-sm md:text-base font-bold text-white relative z-10 group-hover:text-yellow-300 transition-colors duration-300">
                  {category.label}
                </h3>

                <motion.div
                  className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-300 mb-6">
            Interested in a specific category? Let's discuss your project!
          </p>
          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              console.log('Category CTA clicked');
            }}
          >
            Contact Us Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
