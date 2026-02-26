import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section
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
    }
  };

  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "about", label: "About", icon: "📖" },
    { id: "why-choose-us", label: "Why Us", icon: "✨" },
    { id: "services", label: "Programs", icon: "🎨" },
    { id: "contact", label: "Contact", icon: "📞" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-lg py-2"
          : "bg-gradient-to-r from-indigo-600 to-purple-600 py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            <motion.img
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              src="/image.jpg"
              alt="Daycare Logo"
              className="w-12 h-12 object-contain rounded-full"
            />
            <h1
              className={`text-2xl font-bold font-['Comic_Neue'] ${
                scrolled ? "text-indigo-600" : "text-white"
              }`}
            >
              Hopes and Dreams
            </h1>
          </motion.div>

          <div className="flex space-x-2">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 relative ${
                  scrolled
                    ? "text-gray-700 hover:text-indigo-600"
                    : "text-white hover:bg-white/20"
                }`}
              >
                <span className="flex items-center space-x-2">
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNav"
                    className={`absolute bottom-0 left-0 right-0 h-1 rounded-full ${
                      scrolled ? "bg-indigo-600" : "bg-yellow-400"
                    }`}
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}

            <motion.a
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              href="https://docs.google.com/forms/d/e/1FAIpQLSf1_4kU9MUwyp3LEGd0huQIoo5p8-4NCJ4ddb4DCAz_cAioSQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-6 py-2 bg-yellow-400 text-indigo-800 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
            >
              <span>✨</span>
              <span>Enroll Now</span>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
