import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const Home = ({ createConfetti }) => {
  const containerRef = useRef(null);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
        position: "relative",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 50%, rgba(255,255,255,0.8) 0%, transparent 50%)",
            animation: "pulse 8s ease-in-out infinite",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            {/* Logo */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="mb-6 inline-block"
            >
              <img
                src="/image.jpg"
                alt="Hopes and Dreams Daycare Logo"
                className="w-24 h-24 md:w-32 md:h-32 rounded-full shadow-2xl border-4 border-yellow-300 object-cover"
              />
            </motion.div>

            {/* English Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-['Comic_Neue'] text-white mb-4"
            >
              Hopes & Dreams
              <span className="block text-2xl md:text-3xl text-yellow-300 mt-2">
                Daycare Center
              </span>
            </motion.h1>

       

            {/* English Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-lg md:text-xl text-white/90 mb-4 max-w-2xl"
            >
              Where little minds grow, learn, and shine! 🌟
            </motion.p>

            {/* Amharic Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl font-['Noto Sans Ethiopic']"
              style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif" }}
            >
               ልጆች እዚህ ያድጋሉ፣ ይማራሉ እና ያበራሉ! ✨
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={createConfetti}
                className="bg-yellow-400 text-indigo-900 px-8 py-3 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Enroll Now</span>
                <span>→</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-semibold text-lg border-2 border-white hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Contact Us</span>
                <span>📞</span>
              </motion.button>
            </motion.div>

            {/* Amharic CTA */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="mt-4 text-white/80 text-sm font-['Noto Sans Ethiopic']"
              style={{ fontFamily: "'Noto Sans Ethiopic', sans-serif" }}
            >
              ዛሬውኑ ይመዝገቡ! ቦታ የተወሰነ ነው
            </motion.p>
          </motion.div>

          {/* Right side - Kids Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 relative"
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className="relative z-10"
              >
                <img
                  src="/kids.jpeg"
                  alt="Happy children playing and learning together at daycare"
                  className="rounded-3xl shadow-3xl w-full max-w-lg mx-auto object-cover"
                  style={{ maxHeight: "500px" }}
                />

                {/* Floating badges */}
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                  className="absolute -top-4 -right-4 bg-yellow-400 text-indigo-900 px-4 py-2 rounded-full font-bold shadow-xl"
                >
                  🎨 Play & Learn
                </motion.div>

                <motion.div
                  animate={{
                    rotate: [0, -10, 10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: 0.5,
                  }}
                  className="absolute -bottom-4 -left-4 bg-pink-400 text-white px-4 py-2 rounded-full font-bold shadow-xl"
                >
                  🌟 Ages 6M-5Y
                </motion.div>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-20 h-20 bg-yellow-300 rounded-full opacity-30 blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-pink-300 rounded-full opacity-30 blur-2xl animate-pulse delay-1000"></div>

              {/* Floating emojis */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  x: [0, 10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="absolute top-10 -left-10 text-4xl"
              >
                🧸
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -15, 0],
                  x: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: 0.5,
                }}
                className="absolute bottom-20 -right-8 text-4xl"
              >
                🎈
              </motion.div>

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute top-1/2 -left-12 text-3xl"
              >
                ⭐
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        onClick={() => {
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-white text-center"
        >
          <p className="text-sm mb-2">Scroll Down</p>
        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7-7-7m14-6l-7 7-7-7"
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Add Noto Sans Ethiopic font for Amharic */}
      <link
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;700&display=swap"
        rel="stylesheet"
      />
    </section>
  );
};

export default Home;
