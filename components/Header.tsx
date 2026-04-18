'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaWhatsapp, FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '@/app/ThemeProvider';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-md ${
        isScrolled 
          ? 'bg-black/40 border-b border-yellow-500/30 shadow-2xl' 
          : 'bg-transparent'
      }`}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container-custom flex justify-between items-center py-4 md:py-5">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2 md:gap-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div 
            className="w-11 h-11 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg"
            whileHover={{ boxShadow: '0 0 20px rgba(212, 175, 55, 0.6)' }}
          >
            <span className="text-black font-bold text-lg">AM</span>
          </motion.div>
          <span className="text-xl md:text-2xl font-serif font-bold text-white hidden sm:inline tracking-tight">
            Ambiance<span className="text-yellow-400">Makers</span>
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 font-medium"
              style={{ color: theme === 'light' ? '#666666' : '#d1d5db' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA & WhatsApp */}
        <div className="hidden md:flex items-center gap-4">
          {mounted && (
            <motion.button 
              className="w-11 h-11 rounded-lg border border-yellow-500/30 flex items-center justify-center text-yellow-500 hover:bg-yellow-500/20 transition-all duration-300"
              style={{ backgroundColor: theme === 'light' ? 'rgba(212, 175, 55, 0.08)' : 'rgba(212, 175, 55, 0.1)' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <FaSun className="text-lg" /> : <FaMoon className="text-lg" />}
            </motion.button>
          )}
          
          <a
            href="https://wa.me/9753993646"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors duration-300 font-semibold"
            onClick={() => console.log('WhatsApp clicked')}
          >
            <FaWhatsapp />
            Chat
          </a>
          <button 
            className="btn-primary"
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              console.log('Book Consultation clicked');
            }}
          >Get Service Quote</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-yellow-500 text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-dark border-t border-yellow-500/20 py-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="container-custom flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-yellow-500 transition-colors duration-300 py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-700">
              {mounted && (
                <motion.button 
                  className="w-full px-4 py-2 rounded-lg border border-yellow-500/30 flex items-center justify-center gap-2 text-yellow-500 hover:bg-yellow-500/20 transition-all duration-300 font-semibold"
                  style={{ backgroundColor: theme === 'light' ? 'rgba(212, 175, 55, 0.08)' : 'rgba(212, 175, 55, 0.1)' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    toggleTheme();
                    console.log('Mobile theme toggled');
                  }}
                >
                  {theme === 'dark' ? <FaSun /> : <FaMoon />}
                  {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </motion.button>
              )}

              <a
                href="https://wa.me/9753993646"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 text-white text-center justify-center font-semibold hover:bg-green-600 transition-colors"
                onClick={() => {
                  setIsOpen(false);
                  console.log('Mobile WhatsApp clicked');
                }}
              >
                <FaWhatsapp />
                WhatsApp Chat
              </a>
              <button 
                className="btn-primary w-full"
                onClick={() => {
                  setIsOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  console.log('Mobile Contact Us clicked');
                }}
              >Get Service Quote</button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
