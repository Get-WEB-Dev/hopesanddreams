import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.36 7.2h-1.68c-.24 0-.48.24-.48.48v1.68h2.16l-.24 2.16h-1.92v5.52h-2.4v-5.52H8.64V11.4h2.16V9.36c0-1.92 1.2-3.12 3.12-3.12h1.92v2.16z" />
        </svg>
      ),
      url: "https://facebook.com",
      color: "hover:bg-blue-600",
    },
    {
      name: "Twitter",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.28 7.2c0 4.8-3.6 10.32-10.32 10.32-2.04 0-3.96-.6-5.52-1.68.24 0 .48.12.72.12 1.44 0 2.88-.48 3.96-1.32-1.32 0-2.52-.96-2.88-2.28.24.12.36.12.6.12.24 0 .48 0 .72-.12-1.44-.36-2.52-1.56-2.52-3.12v-.12c.48.24 1.08.48 1.68.48-1.08-.72-1.68-1.92-1.68-3.36 0-.72.12-1.44.48-2.04 1.8 2.28 4.56 3.84 7.56 4.08-.12-.36-.24-.72-.24-1.08 0-2.64 2.16-4.8 4.8-4.8 1.44 0 2.76.6 3.6 1.56.84-.12 1.68-.48 2.4-.84-.24.84-.84 1.56-1.56 2.04.72-.12 1.44-.36 2.04-.72-.48.72-1.08 1.44-1.8 1.92z" />
        </svg>
      ),
      url: "https://twitter.com",
      color: "hover:bg-blue-400",
    },
    {
      name: "Instagram",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.8 5.28c.12 0 .24 0 .36.12.84.36 1.56 1.08 1.92 1.92.12.36.12.72.12 1.08v4.8c0 .36 0 .72-.12 1.08-.36.84-1.08 1.56-1.92 1.92-.36.12-.72.12-1.08.12h-4.8c-.36 0-.72 0-1.08-.12-.84-.36-1.56-1.08-1.92-1.92-.12-.36-.12-.72-.12-1.08v-4.8c0-.36 0-.72.12-1.08.36-.84 1.08-1.56 1.92-1.92.36-.12.72-.12 1.08-.12h4.8zm-4.8 1.2c-2.64 0-4.8 2.16-4.8 4.8s2.16 4.8 4.8 4.8 4.8-2.16 4.8-4.8-2.16-4.8-4.8-4.8zm0 7.2c-1.32 0-2.4-1.08-2.4-2.4s1.08-2.4 2.4-2.4 2.4 1.08 2.4 2.4-1.08 2.4-2.4 2.4zm4.8-7.2c-.48 0-.84-.36-.84-.84s.36-.84.84-.84.84.36.84.84-.36.84-.84.84z" />
        </svg>
      ),
      url: "https://instagram.com",
      color: "hover:bg-pink-600",
    },
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Why Choose Us", href: "#why-choose-us" },
    { label: "Programs", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/5"
            style={{
              width: Math.random() * 100 + 20,
              height: Math.random() * 100 + 20,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
              className="flex justify-center md:justify-start mb-4"
            >
              <img
                src="/image.jpg"
                alt="Logo"
                className="w-16 h-16 object-contain rounded-full border-2 border-yellow-400"
              />
            </motion.div>
            <h3 className="text-2xl font-bold font-['Comic_Neue'] mb-2">
              Hopes and Dreams
            </h3>
            <p className="text-gray-300 text-sm">
              Nurturing young minds with love, creativity, and joy in Bole
              Michael.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-xl font-bold mb-4 font-['Comic_Neue'] text-yellow-400">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 inline-block"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h4 className="text-xl font-bold mb-4 font-['Comic_Neue'] text-yellow-400">
              Connect With Us
            </h4>
            <div className="flex justify-center md:justify-end space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 ${social.color}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="border-t border-white/10 mt-8 pt-8 text-center"
        >
          <p className="text-gray-300">
            © 2025 Hopes and Dreams Daycare. All rights reserved.
          </p>
          <p className="mt-2 text-sm font-['Comic_Neue'] text-yellow-400">
            Crafted with <span className="animate-pulse">✨</span> for our
            little stars.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
