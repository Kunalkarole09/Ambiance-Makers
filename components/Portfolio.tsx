'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const projects = [
    { id: 1, title: 'elevation Design 1', category: 'elevation', image: '/portfolio/elevation/WhatsApp Image 2026-04-11 at 12.53.54 PM (2).jpeg', year: '2024' },
    { id: 2, title: 'elevation Design 2', category: 'elevation', image: '/portfolio/elevation/WhatsApp Image 2026-04-11 at 12.54.11 PM (1).jpeg', year: '2024' },
    { id: 3, title: 'elevation Design 3', category: 'elevation', image: '/portfolio/elevation/WhatsApp Image 2026-04-11 at 12.54.11 PM.jpeg', year: '2024' },
    { id: 4, title: 'elevation Design 4', category: 'elevation', image: '/portfolio/elevation/WhatsApp Image 2026-04-11 at 12.54.12 PM.jpeg', year: '2024' },
    { id: 5, title: 'elevation Design 5', category: 'elevation', image: '/portfolio/elevation/WhatsApp Image 2026-04-11 at 12.54.38 PM.jpeg', year: '2024' },
    { id: 6, title: 'elevation Design 6', category: 'elevation', image: '/portfolio/elevation/White House.jpeg', year: '2024' },
    { id: 7, title: 'bathroom Design 7', category: 'bathroom', image: '/portfolio/bathroom/Washroom1.png', year: '2024' },
    { id: 8, title: 'bathroom Design 8', category: 'bathroom', image: '/portfolio/bathroom/Washroom1_2.png', year: '2024' },
    { id: 9, title: 'bathroom Design 9', category: 'bathroom', image: '/portfolio/bathroom/Washroom1_4.png', year: '2024' },
    { id: 10, title: 'bathroom Design 10', category: 'bathroom', image: '/portfolio/bathroom/Washroom2_wall4.png', year: '2024' },
    { id: 11, title: 'bathroom Design 11', category: 'bathroom', image: '/portfolio/bathroom/Washroom3.png', year: '2024' },
    { id: 12, title: 'bathroom Design 12', category: 'bathroom', image: '/portfolio/bathroom/Washroom3_wall2.png', year: '2024' },
    { id: 13, title: 'bathroom Design 13', category: 'bathroom', image: '/portfolio/bathroom/Washroom3_wall3.png', year: '2024' },
    { id: 14, title: 'bathroom Design 14', category: 'bathroom', image: '/portfolio/bathroom/Washroom3_wall4.png', year: '2024' },
    { id: 15, title: 'Bedroom Design 15', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.53.43 PM.jpeg', year: '2024' },
    { id: 16, title: 'Bedroom Design 16', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.53.44 PM (2).jpeg', year: '2024' },
    { id: 17, title: 'Bedroom Design 17', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.53.44 PM.jpeg', year: '2024' },
    { id: 18, title: 'Bedroom Design 18', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.53.54 PM (1).jpeg', year: '2024' },
    { id: 19, title: 'Bedroom Design 19', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.54.35 PM.jpeg', year: '2024' },
    { id: 20, title: 'Bedroom Design 20', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.54.38 PM (1).jpeg', year: '2024' },
    { id: 21, title: 'Bedroom Design 21', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.54.43 PM.jpeg', year: '2024' },
    { id: 22, title: 'Bedroom Design 22', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.54.45 PM (1).jpeg', year: '2024' },
    { id: 23, title: 'Bedroom Design 23', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.54.46 PM.jpeg', year: '2024' },
    { id: 24, title: 'Bedroom Design 24', category: 'bedroom', image: '/portfolio/Bedroom/WhatsApp Image 2026-04-11 at 12.54.55 PM.jpeg', year: '2024' },
    { id: 25, title: 'Kitchen Design 25', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.53.42 PM.jpeg', year: '2024' },
    { id: 26, title: 'Kitchen Design 26', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.53.50 PM.jpeg', year: '2024' },
    { id: 27, title: 'Kitchen Design 27', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.53.51 PM.jpeg', year: '2024' },
    { id: 28, title: 'Kitchen Design 28', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.53.52 PM (1).jpeg', year: '2024' },
    { id: 29, title: 'Kitchen Design 29', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.53.53 PM.jpeg', year: '2024' },
    { id: 30, title: 'Kitchen Design 30', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.53.55 PM.jpeg', year: '2024' },
    { id: 31, title: 'Kitchen Design 31', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.53.56 PM (1).jpeg', year: '2024' },
    { id: 32, title: 'Kitchen Design 32', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.08 PM (1).jpeg', year: '2024' },
    { id: 33, title: 'Kitchen Design 33', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.16 PM (1).jpeg', year: '2024' },
    { id: 34, title: 'Kitchen Design 34', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.16 PM.jpeg', year: '2024' },
    { id: 35, title: 'Kitchen Design 35', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.22 PM (1).jpeg', year: '2024' },
    { id: 36, title: 'Kitchen Design 36', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.23 PM.jpeg', year: '2024' },
    { id: 37, title: 'Kitchen Design 37', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.27 PM.jpeg', year: '2024' },
    { id: 38, title: 'Kitchen Design 38', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.43 PM (1).jpeg', year: '2024' },
    { id: 39, title: 'Kitchen Design 39', category: 'kitchen', image: '/portfolio/Kitchen/WhatsApp Image 2026-04-11 at 12.54.47 PM.jpeg', year: '2024' },
    { id: 40, title: 'Living Room Design 40', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.53.44 PM (1).jpeg', year: '2024' },
    { id: 41, title: 'Living Room Design 41', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.53.45 PM.jpeg', year: '2024' },
    { id: 42, title: 'Living Room Design 42', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.53.48 PM (1).jpeg', year: '2024' },
    { id: 43, title: 'Living Room Design 43', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.53.48 PM.jpeg', year: '2024' },
    { id: 44, title: 'Living Room Design 44', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.53.56 PM (2).jpeg', year: '2024' },
    { id: 45, title: 'Living Room Design 45', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.53.58 PM (1).jpeg', year: '2024' },
    { id: 46, title: 'Living Room Design 46', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.00 PM.jpeg', year: '2024' },
    { id: 47, title: 'Living Room Design 47', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.01 PM.jpeg', year: '2024' },
    { id: 48, title: 'Living Room Design 48', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.03 PM.jpeg', year: '2024' },
    { id: 49, title: 'Living Room Design 49', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.05 PM (1).jpeg', year: '2024' },
    { id: 50, title: 'Living Room Design 50', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.05 PM.jpeg', year: '2024' },
    { id: 51, title: 'Living Room Design 51', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.15 PM.jpeg', year: '2024' },
    { id: 52, title: 'Living Room Design 52', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.28 PM.jpeg', year: '2024' },
    { id: 53, title: 'Living Room Design 53', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.31 PM (1).jpeg', year: '2024' },
    { id: 54, title: 'Living Room Design 54', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.31 PM.jpeg', year: '2024' },
    { id: 55, title: 'Living Room Design 55', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.41 PM.jpeg', year: '2024' },
    { id: 56, title: 'Living Room Design 56', category: 'living area', image: '/portfolio/Living Room/WhatsApp Image 2026-04-11 at 12.54.42 PM (1).jpeg', year: '2024' },
    { id: 57, title: 'Office Design 57', category: 'office', image: '/portfolio/Office/WhatsApp Image 2026-04-11 at 12.54.03 PM (1).jpeg', year: '2024' },
    { id: 58, title: 'Office Design 58', category: 'office', image: '/portfolio/Office/WhatsApp Image 2026-04-11 at 12.54.04 PM.jpeg', year: '2024' },
    { id: 59, title: 'Office Design 59', category: 'office', image: '/portfolio/Office/WhatsApp Image 2026-04-11 at 12.54.09 PM.jpeg', year: '2024' },
    { id: 60, title: 'Office Design 60', category: 'office', image: '/portfolio/Office/WhatsApp Image 2026-04-11 at 12.54.23 PM (1).jpeg', year: '2024' },
    { id: 61, title: 'Office Design 61', category: 'office', image: '/portfolio/Office/WhatsApp Image 2026-04-11 at 12.54.24 PM.jpeg', year: '2024' },
    { id: 62, title: 'Office Design 62', category: 'office', image: '/portfolio/Office/WhatsApp Image 2026-04-11 at 12.54.25 PM.jpeg', year: '2024' }
  ];

  const filters = ['all', 'elevation', 'bathroom', 'bedroom', 'kitchen', 'living area', 'office'];

  const filteredProjects = selectedFilter === 'all' ? projects : projects.filter(p => p.category === selectedFilter);
  const displayedProjects = (!hasInteracted && selectedFilter === 'all') ? filteredProjects.slice(0, 6) : filteredProjects;

  return (
    <section id="portfolio" className="py-16 md:py-20 bg-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="section-title">Our Portfolio</h2>
          <p className="section-subtitle">
            Discover our finest projects showcasing excellence in design
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              className={`px-5 md:px-7 py-2 md:py-3 rounded-full font-semibold transition-all duration-300 transform text-sm md:text-base ${
                selectedFilter === filter
                  ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-xl'
                  : 'bg-transparent border-2 border-yellow-500/40 text-gray-300 hover:border-yellow-500/80 hover:shadow-lg'
              }`}
              onClick={() => {
                setSelectedFilter(filter); setHasInteracted(true);
                console.log(`Portfolio filter: ${filter}`);
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 lg:gap-10 mb-12 md:mb-16">
          <AnimatePresence>
            {displayedProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <motion.div
                  className="relative h-72 sm:h-80 md:h-96 rounded-2xl overflow-hidden cursor-pointer group border border-yellow-500/10"
                  whileHover={{ scale: 1.08 }}
                  onClick={() => console.log(`Project clicked: ${project.title}`)}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />

                  {/* Overlay - Enhanced */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-70"
                    initial={{ opacity: 0.4 }}
                    whileHover={{ opacity: 0.85 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Content */}
                  <motion.div
                    className="absolute inset-0 flex flex-col justify-end p-6"
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Title and year removed as per user request */}
                    <div className="flex justify-end items-center">
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                      >
                        <FaArrowRight className="text-yellow-500" />
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Search Icon */}
                  <AnimatePresence>
                    {hoveredProject === project.id && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="btn-secondary flex items-center justify-center gap-2 mx-auto group mb-8"
            onClick={() => {
              setSelectedFilter('all'); setHasInteracted(true);
              document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              console.log('View All Projects clicked - showing all projects');
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
            <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Additional CTA Section */}
        <motion.div
          className="mt-12 text-center border-t border-yellow-500/20 pt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Like What You See?
          </h3>
          <p className="text-gray-300 mb-8">
            Let's start creating your dream space today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                console.log('Request Custom Quote from Portfolio clicked');
              }}
            >
              Contact Us Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



