'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaWhatsapp, FaArrowUp } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    services: [
      { label: 'Interior Design', href: '#' },
      { label: 'Consultation', href: '#' },
      { label: '3D Visualization', href: '#' },
      { label: 'Renovation', href: '#' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Refund Policy', href: '/refund' },
      { label: 'Contact Support', href: '/#contact' },
    ],
  };

  return (
    <footer className="bg-dark border-t border-yellow-500/20">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">AM</span>
              </div>
              <span className="text-xl font-serif font-bold text-white">
                Ambiance<span className="text-yellow-500">Makers</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Creating beautiful, functional spaces that reflect your personality and enhance your lifestyle.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: FaFacebook, href: 'https://www.facebook.com/share/1AwZ6WZRGU/' },
                { Icon: FaInstagram, href: 'https://www.instagram.com/aminteriorconstruction2024?igsh=MmtteHhzMnVkeWdu' },
      
                
              ].map(({Icon, href}, idx) => (
                <motion.a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon className="text-lg" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-yellow-500 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-yellow-500/20 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Copyright */}
            <div className="text-center md:text-left text-sm text-gray-400">
              <p>© 2024 Ambiance Makers. All rights reserved.</p>
              <p className="text-xs mt-2">Crafted with ❤️ for beautiful spaces</p>
            </div>

            {/* Quick Links */}
            <div className="text-center space-y-2">
              <p className="text-xs text-gray-500 mb-2">Quick Access</p>
              <div className="flex flex-wrap gap-4 justify-center text-xs">
                <a href="#home" className="text-gray-400 hover:text-yellow-500 transition-colors">Home</a>
                <a href="#services" className="text-gray-400 hover:text-yellow-500 transition-colors">Services</a>
                <a href="#portfolio" className="text-gray-400 hover:text-yellow-500 transition-colors">Portfolio</a>
                <a href="#contact" className="text-gray-400 hover:text-yellow-500 transition-colors">Contact</a>
              </div>
            </div>

            {/* Scroll to Top & WhatsApp */}
            <div className="flex gap-4 justify-center md:justify-end">
              <motion.a
                href="https://wa.me/9753993646"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <FaWhatsapp className="text-lg" />
              </motion.a>
              <motion.button
                onClick={scrollToTop}
                className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-black hover:bg-yellow-600 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <FaArrowUp className="text-lg" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Notice */}
      <motion.div
        className="bg-black/30 border-t border-yellow-500/20 py-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container-custom text-center">
          <p className="text-xs text-gray-400">
            ✨ Premium Interior Design | Award-Winning Designs | 500+ Successful Projects | 1000+ Happy Clients
          </p>
        </div>
      </motion.div>
    </footer>
  );
}



