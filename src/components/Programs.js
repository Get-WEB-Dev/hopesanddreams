import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const Programs = () => {
  const [selectedProgram, setSelectedProgram] = useState(null);

  const programs = [
    {
      id: "infants",
      title: "Infants",
      age: "6 months - 1 year",
      icon: "👶",
      description:
        "Loving care for babies with nurturing attention and early development activities.",
      details: [
        "Individualized feeding and sleeping schedules",
        "Gentle sensory stimulation activities",
        "Regular parent communication",
        "Safe and cozy environment",
        "Experienced infant caregivers",
      ],
      color: "from-blue-400 to-cyan-500",
    },
    {
      id: "toddlers",
      title: "Toddlers",
      age: "1 - 3 years",
      icon: "🧸",
      description:
        "Guided discovery through play, songs, and creative expression for 1-3 year olds.",
      details: [
        "Language development activities",
        "Motor skills practice",
        "Social interaction opportunities",
        "Music and movement classes",
        "Outdoor play time",
      ],
      color: "from-green-400 to-emerald-500",
    },
    {
      id: "prek",
      title: "Pre-K",
      age: "3 - 5 years",
      icon: "📚",
      description:
        "Preparing young minds for school with fun academics and confidence-building play.",
      details: [
        "Early literacy and math concepts",
        "Science exploration",
        "Art and creativity projects",
        "Group activities and teamwork",
        "School readiness skills",
      ],
      color: "from-purple-400 to-pink-500",
    },
  ];

  return (
    <section
      className="relative py-20 px-4 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/Play-with-a-ball.jpg.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/30 to-transparent" />

      <div className="relative z-10 container mx-auto">
        <div className="flex justify-center mb-8">
          <motion.img
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            src="/image.jpg"
            alt="Logo"
            className="w-32 md:w-40 lg:w-48 rounded-2xl shadow-2xl border-4 border-yellow-400"
          />
        </div>

        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-['Comic_Neue'] text-white">
            Our <span className="text-yellow-400">Programs</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {programs.map((program, index) => (
            <AnimatedSection
              key={program.id}
              delay={0.2 + index * 0.1}
              direction="up"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedProgram(program)}
                className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 cursor-pointer group"
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                  className="text-6xl mb-4 text-center"
                >
                  {program.icon}
                </motion.div>
                <h3
                  className={`text-2xl font-bold mb-2 text-center bg-gradient-to-r ${program.color} bg-clip-text text-transparent`}
                >
                  {program.title}
                </h3>
                <p className="text-indigo-600 font-semibold text-center mb-3">
                  {program.age}
                </p>
                <p className="text-gray-600 text-center mb-4">
                  {program.description}
                </p>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`h-1 bg-gradient-to-r ${program.color} rounded-full`}
                />
                <div className="text-center mt-4">
                  <span className="text-indigo-600 group-hover:underline">
                    Learn more →
                  </span>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-7xl mb-4"
                >
                  {selectedProgram.icon}
                </motion.div>
                <h3
                  className={`text-3xl font-bold mb-2 bg-gradient-to-r ${selectedProgram.color} bg-clip-text text-transparent`}
                >
                  {selectedProgram.title}
                </h3>
                <p className="text-indigo-600 font-semibold text-lg">
                  {selectedProgram.age}
                </p>
              </div>

              <p className="text-gray-600 mb-6">
                {selectedProgram.description}
              </p>

              <h4 className="font-semibold text-gray-800 mb-3">
                Program Highlights:
              </h4>
              <ul className="space-y-2 mb-6">
                {selectedProgram.details.map((detail, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-2"
                  >
                    <span className="text-yellow-400 mt-1">✨</span>
                    <span className="text-gray-700">{detail}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedProgram(null)}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Programs;
