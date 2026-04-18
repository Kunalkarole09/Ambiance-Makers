'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaCouch, FaTools, FaPalette, FaRuler, FaCamera, FaClipboardList } from 'react-icons/fa';

export default function Services() {
  const services = [
    {
      icon: <FaPalette className="text-5xl text-yellow-400" />,
      title: 'Space Planning & Design',
      description: 'Strategic layouts that maximize functionality and aesthetics for your space.',
    },
    {
      icon: <FaCouch className="text-5xl text-yellow-400" />,
      title: 'Furniture Selection',
      description: 'Curated furniture pieces that align with your style and budget.',
    },
    {
      icon: <FaTools className="text-5xl text-yellow-400" />,
      title: 'Installation & Execution',
      description: 'Seamless implementation with attention to every detail.',
    },
    {
      icon: <FaRuler className="text-5xl text-yellow-400" />,
      title: 'Renovation Services',
      description: 'Complete home renovations with modern design principles.',
    },
    {
      icon: <FaCamera className="text-5xl text-yellow-400" />,
      title: '3D Visualization',
      description: 'See your space before any work begins with advanced 3D rendering.',
    },
    {
      icon: <FaClipboardList className="text-5xl text-yellow-400" />,
      title: 'Project Management',
      description: 'Full supervision from concept to completion with timeline guarantee.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-r from-primary to-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive interior design solutions tailored to your needs
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              className="card-premium p-8 md:p-10 group relative overflow-hidden"
              variants={itemVariants}
              whileHover={{ y: -15 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {/* Animated Background on Hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <div className="relative z-10">
                <motion.div 
                  className="mb-6 p-5 w-fit rounded-2xl bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 group-hover:from-yellow-500/40 group-hover:to-yellow-600/20 transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-yellow-300 transition-colors duration-300 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-300 mb-6">
            Ready to transform your space with our expert services?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                console.log('Get Service Quote clicked');
              }}
            >
              Get Service Quote
            </motion.button>
            <motion.button 
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                console.log('Request Custom Quote clicked');
              }}
            >
              Request Custom Quote
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
