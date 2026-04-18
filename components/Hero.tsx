'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-dark via-primary to-dark flex items-center justify-center relative overflow-hidden pt-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-0 w-96 h-96 bg-yellow-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-2xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" stroke="currentColor" strokeWidth="0" />
        </svg>
      </div>

      <div className="container-custom z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Transform Your
              <span className="gradient-text block">Space Into Magic</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              Ambiance Makers creates bespoke interior designs that reflect your personality and enhance your lifestyle. From modern kitchens to serene bedrooms, we craft spaces that inspire.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-5 md:gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.button
                className="btn-primary flex items-center justify-center gap-3 group text-base md:text-lg w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                  console.log('Explore button clicked');
                }}
              >
                Explore Our Work
                <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
              </motion.button>
              <motion.button
                className="btn-secondary flex items-center justify-center gap-3 group text-base md:text-lg w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  console.log('Get Service Quote button clicked')
                }}
              >
                Get Service Quote
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-yellow-500/20"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {[
                { number: '500+', label: 'Projects' },
                { number: '1000+', label: 'Happy Clients' },
                { number: '10+', label: 'Years Experience' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <p className="text-3xl font-bold text-yellow-500 mb-2">{stat.number}</p>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative h-96 md:h-full min-h-500px"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              {/* Placeholder for Hero Image with Gradient */}
              <div className="w-full h-full bg-gradient-to-br from-yellow-600/30 to-yellow-900/30 flex items-center justify-center relative">
                <img
                  src="/portfolio/elevation/White House.jpeg"
                  alt="Modern Interior Design"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"
                  animate={{ opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
            </div>

            {/* Floating Card */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-dark border border-yellow-500/30 rounded-lg p-6 w-72 shadow-2xl"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <p className="text-yellow-500 font-semibold mb-2">✨ Premium Service</p>
              <p className="text-gray-300 text-sm">Award-winning interior designs that elevate your living spaces.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-yellow-500 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
}
