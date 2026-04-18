'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceType: 'residential',
    date: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    console.log('Booking form submitted:', formData);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        address: '',
        serviceType: 'residential',
        date: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <section id="booking" className="py-20 bg-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Book Your Free Consultation</h2>
          <p className="section-subtitle">
            Schedule a personalized consultation with our design experts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {!submitted ? (
                <form action="https://formsubmit.co/ambiancemakers375@gmail.com" method="POST" className="space-y-6">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_subject" value="New Design Booking Request" />
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <FaUser className="text-yellow-500" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full bg-primary border-2 border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <FaEnvelope className="text-yellow-500" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full bg-primary border-2 border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <FaPhone className="text-yellow-500" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 97539 93646"
                    required
                    className="w-full bg-primary border-2 border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-yellow-500" />
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Your address"
                    required
                    className="w-full bg-primary border-2 border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Service Type */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Service Type
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full bg-primary border-2 border-yellow-500/20 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  >
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Design</option>
                    <option value="renovation">Renovation</option>
                    <option value="consultation">Consultation Only</option>
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <FaCalendarAlt className="text-yellow-500" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full bg-primary border-2 border-yellow-500/20 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="w-full bg-primary border-2 border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className="btn-primary w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Consultation
                </motion.button>
              </form>
            ) : (
              <motion.div
                className="bg-dark border-2 border-yellow-500/50 rounded-lg p-8 text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <div className="text-5xl mb-4">✓</div>
                <h3 className="text-2xl font-bold text-yellow-500 mb-2">Booking Confirmed!</h3>
                <p className="text-gray-300 mb-4">
                  Thank you for booking! We'll contact you shortly to confirm your consultation date.
                </p>
                <p className="text-sm text-gray-400">
                  Check your email for confirmation details.
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8">
              {/* Why Book */}
              <motion.div
                className="bg-primary border-2 border-yellow-500/20 rounded-lg p-8"
                whileHover={{ borderColor: 'rgba(212, 175, 55, 0.5)' }}
              >
                <h3 className="text-xl font-bold text-white mb-4">Why Book a Consultation?</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex gap-3">
                    <span className="text-yellow-500">✓</span>
                    <span>Personalized design strategy for your space</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-yellow-500">✓</span>
                    <span>Understand your budget and timeline</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-yellow-500">✓</span>
                    <span>Free professional advice and recommendations</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-yellow-500">✓</span>
                    <span>Explore design possibilities without obligation</span>
                  </li>
                </ul>
              </motion.div>

              {/* Quick Contact */}
              <motion.div
                className="bg-primary border-2 border-yellow-500/20 rounded-lg p-8"
                whileHover={{ borderColor: 'rgba(212, 175, 55, 0.5)' }}
              >
                <h3 className="text-xl font-bold text-white mb-4">Quick Contact</h3>
                <div className="space-y-4 text-gray-300">
                  <p>📞 +91 97539 93646</p>
                  <p>📧 hello@ambiancemaker.com</p>
                  <p>📍 Delhi | Gurgaon | Noida</p>
                </div>
              </motion.div>

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/9753993646"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-lg text-center transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
              >
                💬 Chat on WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
