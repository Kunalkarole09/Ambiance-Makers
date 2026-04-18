'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';

export default function Pricing() {
  const pricingPlans = [
    {
      name: 'Starter',
      price: '₹50,000',
      period: 'Base Package',
      description: 'Perfect for small spaces and consultations',
      features: [
        '2D Floor Plan Design',
        'Color & Style Consultation',
        '1 Revision Round',
        'Material Suggestions',
        'Email Support',
      ],
      isPopular: false,
    },
    {
      name: 'Professional',
      price: '₹1,50,000 ',
      period: 'Most Popular',
      description: 'Ideal for complete room renovations',
      features: [
        '3D Visualization',
        'Complete Design Package',
        'Furniture & Fixture Selection',
        '3 Revision Rounds',
        'Site Visits (2)',
        'Priority Support',
        'Material + Contractor Coordination',
      ],
      isPopular: true,
    },
    {
      name: 'Premium',
      price: '₹3,00,000+',
      period: 'Full Home Package',
      description: 'Comprehensive solution for entire properties',
      features: [
        'Complete Home Design',
        'Premium 3D Visualizations',
        'Luxury Material Selection',
        '5 Revision Rounds',
        'Unlimited Site Visits',
        '24/7 Support',
        'Full Project Management',
        'Post-Execution Support',
      ],
      isPopular: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-dark to-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="section-title">Transparent Pricing</h2>
          <p className="section-subtitle">
            Flexible packages to suit every budget and requirement
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {pricingPlans.map((plan, idx) => (
            <motion.div
              key={idx}
              className={`relative rounded-3xl overflow-hidden transition-all duration-500 backdrop-blur-sm ${
                plan.isPopular
                  ? 'ring-2 ring-yellow-400 md:scale-105 shadow-2xl bg-gradient-to-br from-gray-900/80 to-gray-800/40'
                  : 'border-2 border-yellow-500/20 hover:border-yellow-500/50 bg-gray-900/40'
              }`}
              variants={itemVariants}
              whileHover={{ y: -15 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {/* Background */}
              <div className={`p-10 md:p-12 ${plan.isPopular ? 'bg-gradient-to-br from-yellow-500/10 via-transparent to-primary' : 'bg-gradient-to-br from-gray-900/30 to-primary'}`}>
                {/* Popular Badge */}
                {plan.isPopular && (
                  <motion.div
                    className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-5 py-2 rounded-bl-2xl font-bold text-sm tracking-widest shadow-lg"
                    initial={{ x: 50 }}
                    animate={{ x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    ⭐ POPULAR
                  </motion.div>
                )}

                {/* Plan Name */}
                <h3 className="text-3xl md:text-2xl font-bold mb-3 text-white">{plan.name}</h3>
                <p className="text-yellow-300 text-sm mb-4 font-semibold">{plan.period}</p>
                <p className="text-gray-300 text-sm mb-8 leading-relaxed">{plan.description}</p>

                {/* Price */}
                <motion.div
                  className="mb-10"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <span className="text-5xl md:text-4xl font-bold text-yellow-300">{plan.price}</span>
                  {!plan.price.includes('+') && (
                    <span className="text-gray-400 ml-3 text-lg">onwards</span>
                  )}
                </motion.div>

                {/* CTA Button */}
                <motion.button 
                  className={`w-full py-4 rounded-xl font-semibold mb-10 transition-all duration-300 text-lg ${
                    plan.isPopular
                      ? 'btn-primary'
                      : 'bg-gray-800/50 border-2 border-yellow-500/30 text-white hover:border-yellow-500/80 hover:bg-gray-700/50'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Choose Plan
                </motion.button>

                {/* Features List */}
                <div className="space-y-4 border-t border-yellow-500/20 pt-10">
                  {plan.features.map((feature, featureIdx) => (
                    <motion.div
                      key={featureIdx}
                      className="flex items-center gap-4"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: featureIdx * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FaCheck className="text-yellow-300 flex-shrink-0 text-lg" />
                      </motion.div>
                      <span className="text-gray-200 text-sm md:text-base leading-relaxed">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQ Preview */}
        <motion.div
          className="bg-dark border-2 border-yellow-500/20 rounded-xl p-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-bold mb-2 text-white">Need a Custom Quote?</h4>
          <p className="text-gray-400 mb-4">
            Every project is unique. Get a personalized quote based on your specific requirements.
          </p>
          <button className="btn-secondary">
            Request Custom Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}
