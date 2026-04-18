'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-dark to-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="section-title">About Ambiance Makers</h2>
          <p className="section-subtitle">
            Crafting beautiful spaces since 2013 with passion and precision
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-3xl overflow-hidden h-400px md:h-500px shadow-2xl">
              <img
                src="/portfolio/elevation/WhatsApp Image 2026-04-11 at 12.54.12 PM.jpeg"
                alt="About Ambiance Makers"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-white tracking-tight">
              Creating Dreams Into
              <span className="gradient-text block">Beautiful Interiors</span>
            </h3>

            <p className="text-gray-300 mb-4 leading-relaxed">
              At Ambiance Makers, we believe that every space tells a story. Our team of experienced designers combines creativity, functionality, and luxury to create interiors that exceed expectations.
            </p>

            <p className="text-gray-300 mb-8 leading-relaxed">
              From concept to completion, we handle every detail with precision and care. Our portfolio spans residential projects, commercial spaces, and luxury installations.
            </p>

            <div className="space-y-5 mb-12">
              {[
                'Award-winning design team with 10+ years experience',
                '500+ successfully completed projects',
                'Customized solutions for every budget',
                'Premium materials and sustainable practices',
                'On-time delivery with 100% client satisfaction',
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start gap-4 p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/10 hover:border-yellow-500/30 transition-all duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ backgroundColor: 'rgba(212, 175, 55, 0.08)' }}
                >
                  <FaStar className="text-yellow-400 mt-1 flex-shrink-0 text-lg" />
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">{feature}</p>
                </motion.div>
              ))}
            </div>

            <motion.button 
              className="btn-primary text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                console.log('Learn More About Us clicked');
              }}
            >
              Learn More About Us
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-20 border-t border-yellow-500/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {[
            {
              icon: '🎨',
              title: 'Creative Excellence',
              desc: 'Innovative designs that push boundaries and create lasting impressions',
            },
            {
              icon: '💎',
              title: 'Premium Quality',
              desc: 'Only the finest materials and craftsmanship in every project',
            },
            {
              icon: '🤝',
              title: 'Client First',
              desc: 'Your vision, your comfort, your satisfaction is our priority',
            },
          ].map((value, idx) => (
            <motion.div
              key={idx}
              className="bg-primary border border-yellow-500/20 rounded-xl p-8 text-center hover:border-yellow-500/50 transition-colors duration-300"
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl mb-4">{value.icon}</p>
              <h4 className="text-xl font-bold mb-2">{value.title}</h4>
              <p className="text-gray-400">{value.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

