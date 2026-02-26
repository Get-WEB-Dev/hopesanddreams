import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import MobileMenu from "./components/MobileMenu";
import Home from "./components/Home";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Programs from "./components/Programs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AnimatedSection from "./components/AnimatedSection";

function App() {
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 2000);

    // Track mouse position for parallax effects
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Create floating shapes
    const shapes = document.createElement("div");
    shapes.className = "shapes-container";
    for (let i = 0; i < 10; i++) {
      const shape = document.createElement("div");
      shape.className = `shape shape-${(i % 3) + 1}`;
      shape.style.left = `${Math.random() * 100}%`;
      shape.style.top = `${Math.random() * 100}%`;
      shape.style.animationDelay = `${Math.random() * 5}s`;
      shapes.appendChild(shape);
    }
    document.body.appendChild(shapes);

    return () => {
      window.removeEventListener("mouseMove", handleMouseMove);
      document.body.removeChild(shapes);
    };
  }, []);

  const createConfetti = () => {
    const colors = ["#4f46e5", "#facc15", "#7c3aed", "#ff6b6b", "#4ecdc4"];
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: i + Date.now(),
      left: `${Math.random() * 100}%`,
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      animationDelay: `${Math.random() * 2}s`,
      width: `${Math.random() * 10 + 5}px`,
      height: `${Math.random() * 10 + 5}px`,
    }));
    setConfetti(newConfetti);
    setTimeout(() => setConfetti([]), 3000);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center z-50">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="text-center"
        >
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              rotate: { duration: 2, repeat: Infinity, ease: "linear" },
              scale: { duration: 1, repeat: Infinity, ease: "easeInOut" },
            }}
            className="w-24 h-24 mx-auto mb-4"
          >
            <img
              src="/image.jpg"
              alt="Logo"
              className="w-full h-full object-contain rounded-full"
            />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-3xl font-bold text-white font-['Comic_Neue']"
          >
            Hopes and Dreams Daycare
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="h-1 bg-yellow-400 mx-auto mt-4 rounded-full"
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative overflow-x-hidden">
      {/* Confetti */}
      <AnimatePresence>
        {confetti.map((piece) => (
          <motion.div
            key={piece.id}
            initial={{ y: -100, rotate: 0, opacity: 1 }}
            animate={{ y: window.innerHeight + 100, rotate: 720, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="fixed pointer-events-none z-50"
            style={{
              left: piece.left,
              backgroundColor: piece.backgroundColor,
              width: piece.width,
              height: piece.height,
              borderRadius: Math.random() > 0.5 ? "50%" : "0",
            }}
          />
        ))}
      </AnimatePresence>

      {/* Parallax background */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-[-1]"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-pink-50 to-yellow-50" />
      </motion.div>

      <Navbar />
      <MobileMenu />

      <main>
        <section id="home">
          <Home createConfetti={createConfetti} />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="why-choose-us">
          <WhyChooseUs />
        </section>

        <section id="services">
          <Programs />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />

      {/* Floating action button */}
      {/* <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring" }}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={createConfetti}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg flex items-center justify-center z-40 hover:shadow-xl transition-all"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </motion.button> */}
    </div>
  );
}

export default App;
