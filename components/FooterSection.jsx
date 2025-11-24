'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  Twitter, 
  Linkedin, 
  Github, 
  Youtube, 
  Instagram,
  MessageCircle,
  ArrowUp,
  Brain
} from 'lucide-react';

const FooterSection = () => {
  const socialLinks = [
    { name: 'Twitter', icon: Twitter },
    { name: 'LinkedIn', icon: Linkedin },
    { name: 'GitHub', icon: Github },
    { name: 'YouTube', icon: Youtube },
    { name: 'Instagram', icon: Instagram },
    { name: 'Discord', icon: MessageCircle }
  ];

  const footerSections = [
    {
      title: 'Product',
      links: ['Features', 'Pricing', 'Case Studies', 'Updates']
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Contact', 'Blog']
    },
    {
      title: 'Support',
      links: ['Documentation', 'Community', 'Tutorials', 'Help Center']
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="relative bg-white text-blue-800 border-t border-gray-200"
    >
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Brand & Contact */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <div className="w-12 h-12 bg-violet-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
              </motion.div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Gaprio
                </h2>
                <p className="text-blue-800 text-sm font-medium">
                  AI Communication Platform
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-blue-900 font-medium leading-relaxed max-w-md">
              AI-powered mediator bridging human communication gaps with cutting-edge technology.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <motion.a
                href="tel:+916201668873"
                className="flex items-center space-x-3 text-blue-800 hover:text-blue-900 transition-colors duration-300 group"
                whileHover={{ x: 5 }}
              >
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-violet-100 transition-colors duration-300">
                  <Phone className="w-4 h-4 text-blue-900" />
                </div>
                <span className="font-medium">+91 62016 68873</span>
              </motion.a>

              <motion.a
                href="mailto:hanushashwat733@gmail.com"
                className="flex items-center space-x-3 text-blue-800 hover:text-blue-900 transition-colors duration-300 group"
                whileHover={{ x: 5 }}
              >
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-violet-100 transition-colors duration-300">
                  <Mail className="w-4 h-4 text-blue-800" />
                </div>
                <span className="font-medium break-all">hanushashwat733@gmail.com</span>
              </motion.a>
            </div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="pt-4">
              <h3 className="text-sm font-semibold text-blue-800 mb-3 uppercase tracking-wider">
                Connect With Us
              </h3>
              <div className="flex space-x-2">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href="#"
                      className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center border border-blue-200 transition-all duration-300 hover:bg-violet-50 hover:border-violet-300 hover:scale-110"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <IconComponent className="w-4 h-4 text-blue-800" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Links */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {footerSections.map((section, sectionIndex) => (
              <motion.div key={section.title} variants={itemVariants}>
                <h3 className="text-lg font-semibold text-blue-900 mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <motion.li key={link}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + (sectionIndex * 0.1) + (linkIndex * 0.05) }}
                    >
                      <motion.a
                        href="#"
                        className="text-blue-800 hover:text-blue-800 transition-colors duration-300 flex items-center group"
                        whileHover={{ x: 5 }}
                      >
                        <span className="w-1 h-1 bg-blue-800 rounded-full mr-2 group-hover:bg-blue-600 transition-colors duration-300"></span>
                        {link}
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          className="border-t border-gray-200 mt-8 pt-6 flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0"
        >
          {/* Copyright */}
          <div className="text-blue-800 text-sm">
            © 2025 Gaprio. All Rights Reserved.
          </div>

          {/* Legal Links */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 text-sm"
            variants={containerVariants}
          >
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((link) => (
              <motion.a
                key={link}
                href="#"
                className="text-blue-800 hover:text-blue-800 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                variants={itemVariants}
              >
                {link}
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll to Top Button */}
          <motion.button
            onClick={scrollToTop}
            className="w-10 h-10 bg-violet-600 rounded-lg flex items-center justify-center hover:bg-violet-700 transition-all duration-300 group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4 text-white group-hover:-translate-y-0.5 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default FooterSection;