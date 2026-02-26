import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false);
    }
  };

  const menuItems = [
    { id: "home", label: "Home", icon: "🏠", color: "text-blue-500" },
    { id: "about", label: "About Us", icon: "📖", color: "text-green-500" },
    {
      id: "why-choose-us",
      label: "Why Choose Us",
      icon: "✨",
      color: "text-purple-500",
    },
    { id: "services", label: "Programs", icon: "🎨", color: "text-pink-500" },
    { id: "contact", label: "Contact", icon: "📞", color: "text-orange-500" },
  ];

  return (
    <div className="md:hidden fixed top-4 right-4 z-50">
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center"
      >
        <motion.div
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute top-16 right-0 w-64 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
          >
            <div className="p-2">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    x: 10,
                    backgroundColor: "rgba(79, 70, 229, 0.1)",
                  }}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center space-x-3 ${
                    activeSection === item.id
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className={`text-2xl ${item.color}`}>{item.icon}</span>
                  <span className="flex-1 font-medium">{item.label}</span>
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeMobileIndicator"
                      className="w-2 h-2 bg-indigo-600 rounded-full"
                    />
                  )}
                </motion.button>
              ))}

              <div className="border-t border-gray-200 my-2" />

              <motion.a
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: menuItems.length * 0.1 }}
                whileHover={{ scale: 1.02 }}
                href="https://docs.google.com/forms/d/e/1FAIpQLSf1_4kU9MUwyp3LEGd0huQIoo5p8-4NCJ4ddb4DCAz_cAioSQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-left px-4 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-indigo-800 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 mt-2"
                onClick={() => setIsOpen(false)}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">✨</span>
                  <span className="flex-1">Enroll Now</span>
                  <span>→</span>
                </div>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileMenu;
