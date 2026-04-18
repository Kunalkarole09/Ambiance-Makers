'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Contact() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    projectType: '',
    roomSize: '',
    budget: '',
    timeline: '',
    style: '',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    console.log('Custom Quote Form Submitted:', contactForm);
    setTimeout(() => {
      setSubmitted(false);
      setContactForm({ 
        name: '', 
        email: '', 
        phone: '',
        address: '',
        projectType: '',
        roomSize: '',
        budget: '',
        timeline: '',
        style: '',
        details: '' 
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            We'd love to hear from you. Reach out for inquiries or collaboration
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          {[
            {
              icon: <FaPhone className="text-3xl" />,
              title: 'Phone',
              info: '+91 97539 93646',
              link: 'tel:+919753993646',
            },
            {
              icon: <FaEnvelope className="text-3xl" />,
              title: 'Email',
              info: 'ambiancemakers375@gmail.com',
              link: 'mailto:ambiancemakers375@gmail.com',
            },
            {
              icon: <FaMapMarkerAlt className="text-3xl" />,
              title: 'Location',
              info: 'Bhopal, Indore, and surrounding regions',
              link: '#',
            },
          ].map((contact, idx) => (
            <motion.a
              key={idx}
              href={contact.link}
              className="bg-dark border-2 border-yellow-500/20 rounded-xl p-8 text-center hover:border-yellow-500/50 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <div className="text-yellow-500 mb-4 flex justify-center">{contact.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{contact.title}</h3>
              <p className="text-gray-300">{contact.info}</p>
            </motion.a>
          ))}
        </div>

        {/* Form & Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {!submitted ? (
                <form action="https://formsubmit.co/ambiancemakers375@gmail.com" method="POST" className="space-y-5">
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_subject" value="New Service Quote Request" />
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={contactForm.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleChange}
                    placeholder="+91 97539 93646"
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={contactForm.address}
                    onChange={handleChange}
                    placeholder="Your location"
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Project Type *</label>
                  <select
                    name="projectType"
                    value={contactForm.projectType}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300 cursor-pointer"
                  >
                    <option value="">Select project type</option>
                    <option value="bedroom">Bedroom</option>
                    <option value="kitchen">Kitchen</option>
                    <option value="bathroom">Bathroom</option>
                    <option value="living">Living Room</option>
                    <option value="office">Office</option>
                    <option value="complete">Complete Home</option>
                    <option value="renovation">Renovation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Room Size */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Room Size (sq ft)</label>
                  <input
                    type="text"
                    name="roomSize"
                    value={contactForm.roomSize}
                    onChange={handleChange}
                    placeholder="e.g., 200, 500, 1000"
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Budget Range *</label>
                  <select
                    name="budget"
                    value={contactForm.budget}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300 cursor-pointer"
                  >
                    <option value="">Select budget</option>
                    <option value="50k-1l">₹50K - ₹1L</option>
                    <option value="1l-3l">₹1L - ₹3L</option>
                    <option value="3l-5l">₹3L - ₹5L</option>
                    <option value="5l-10l">₹5L - ₹10L</option>
                    <option value="10l+">₹10L+</option>
                  </select>
                </div>

                {/* Timeline */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Timeline *</label>
                  <select
                    name="timeline"
                    value={contactForm.timeline}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300 cursor-pointer"
                  >
                    <option value="">Select timeline</option>
                    <option value="asap">ASAP (1-2 weeks)</option>
                    <option value="1month">1 Month</option>
                    <option value="2-3months">2-3 Months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>

                {/* Design Style */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Preferred Style *</label>
                  <select
                    name="style"
                    value={contactForm.style}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white focus:border-yellow-500 focus:outline-none transition-colors duration-300 cursor-pointer"
                  >
                    <option value="">Select style</option>
                    <option value="modern">Modern</option>
                    <option value="contemporary">Contemporary</option>
                    <option value="traditional">Traditional</option>
                    <option value="minimalist">Minimalist</option>
                    <option value="luxury">Luxury</option>
                    <option value="industrial">Industrial</option>
                    <option value="bohemian">Bohemian</option>
                  </select>
                </div>

                {/* Additional Details */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Additional Details</label>
                  <textarea
                    name="details"
                    value={contactForm.details}
                    onChange={handleChange}
                    placeholder="Tell us more about your vision, specific requirements, preferences..."
                    rows={4}
                    className="w-full bg-dark border-2 border-yellow-500/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300 resize-none"
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-2 mt-6"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Get Custom Quote</span>
                  <FaPaperPlane />
                </motion.button>
              </form>
            ) : (
              <motion.div
                className="bg-dark border-2 border-yellow-500/50 rounded-lg p-8 text-center h-full flex flex-col items-center justify-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <div className="text-5xl mb-4">✓</div>
                <h3 className="text-2xl font-bold text-yellow-500 mb-2">Quote Request Sent!</h3>
                <p className="text-gray-300">
                  Thank you for providing details. Our design team will review your requirements and send you a custom quote shortly.
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Business Hours & Social */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Business Hours */}
            <motion.div
              className="bg-dark border-2 border-yellow-500/20 rounded-xl p-8"
              whileHover={{ borderColor: 'rgba(212, 175, 55, 0.5)' }}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FaClock className="text-yellow-500" />
                Business Hours
              </h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-yellow-500">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-yellow-500">10:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-yellow-500">Closed</span>
                </div>
              </div>
              <p className="text-sm text-gray-400 mt-6 italic">
                🔔 For urgent queries, we're available on WhatsApp 24/7
              </p>
            </motion.div>

            {/* Social Media */}
            <motion.div
              className="bg-dark border-2 border-yellow-500/20 rounded-xl p-8"
              whileHover={{ borderColor: 'rgba(212, 175, 55, 0.5)' }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Follow Us</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: FaFacebook, label: 'Facebook', link: 'https://www.facebook.com/share/1AwZ6WZRGU/' },
                  { icon: FaInstagram, label: 'Instagram', link: 'https://www.instagram.com/aminteriorconstruction2024?igsh=MmtteHhzMnVkeWdu' }
                  
                  
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.link}
                    className="flex items-center gap-3 p-3 bg-primary rounded-lg hover:opacity-80 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    <social.icon className="text-yellow-500 text-xl" />
                    <span className="text-sm text-gray-300">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              className="bg-gradient-to-r from-yellow-600/20 to-primary border-2 border-yellow-500/30 rounded-xl p-8"
              whileHover={{ borderColor: 'rgba(212, 175, 55, 0.6)' }}
            >
              <h3 className="text-xl font-bold text-white mb-2">Newsletter</h3>
              <p className="text-gray-300 text-sm mb-4">
                Subscribe to get design tips and project inspiration delivered to your inbox.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-dark border border-yellow-500/20 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors duration-300"
                />
                <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-lg transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


