import React from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: "🎨",
      title: "Creative Art Workshops",
      description:
        "Spark imagination and self-expression through painting, drawing, and crafts.",
      color: "text-pink-500",
      bgColor: "bg-pink-100",
    },
    {
      icon: "🎵",
      title: "Music & Movement",
      description:
        "Foster rhythm and coordination with songs, dance, and musical instruments.",
      color: "text-blue-500",
      bgColor: "bg-blue-100",
    },
    {
      icon: "🌳",
      title: "Outdoor Adventures",
      description:
        "Physical health and joyful exploration in our safe outdoor play areas.",
      color: "text-green-500",
      bgColor: "bg-green-100",
    },
    {
      icon: "📚",
      title: "Early Learning",
      description:
        "Age-appropriate educational activities that prepare children for school.",
      color: "text-purple-500",
      bgColor: "bg-purple-100",
    },
    {
      icon: "❤️",
      title: "Loving Environment",
      description:
        "Nurturing caregivers who treat every child with warmth and respect.",
      color: "text-red-500",
      bgColor: "bg-red-100",
    },
    {
      icon: "🌟",
      title: "Individual Attention",
      description:
        "Small groups ensure each child receives the care they deserve.",
      color: "text-yellow-500",
      bgColor: "bg-yellow-100",
    },
  ];

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-indigo-200/30"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 font-['Comic_Neue']">
            Why <span className="text-indigo-600">Choose Us?</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p className="text-lg md:text-xl text-center text-gray-700 max-w-3xl mx-auto mb-16">
            We offer a unique blend of fun, learning, and care, ensuring every
            child thrives in a supportive environment.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <AnimatedSection
              key={index}
              delay={0.3 + index * 0.1}
              direction="up"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-start space-x-4">
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                    className={`text-4xl ${benefit.bgColor} p-3 rounded-xl group-hover:scale-110 transition-transform`}
                  >
                    {benefit.icon}
                  </motion.div>
                  <div>
                    <h3
                      className={`text-xl font-semibold mb-2 ${benefit.color}`}
                    >
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`h-1 bg-gradient-to-r from-${benefit.color.split("-")[1]}-400 to-${benefit.color.split("-")[1]}-600 mt-4 rounded-full origin-left`}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
