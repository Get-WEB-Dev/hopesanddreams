import React from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const About = () => {
  const features = [
    {
      icon: "🌍",
      title: "Our Location",
      description:
        "Bole Michael - A safe, welcoming space for your child's growth.",
      color: "from-blue-400 to-indigo-500",
    },
    {
      icon: "🎉",
      title: "Opening Soon!",
      description:
        "Join us starting October 1 in Bole Michael for a nurturing daycare experience.",
      color: "from-green-400 to-teal-500",
    },
    {
      icon: "👶",
      title: "Ages 6M–5Y",
      description:
        "Programs designed for every stage of early childhood development.",
      color: "from-purple-400 to-pink-500",
    },
  ];

  return (
    <section
      className="relative py-20 px-4 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/seven-benefits-of-outdoor-play-for-children1.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent" />

      <div className="relative z-10 container mx-auto">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 font-['Comic_Neue'] text-white">
            About Our <span className="text-yellow-400">Daycare</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p className="text-lg md:text-xl text-center max-w-3xl mx-auto mb-16 text-gray-200">
            At Hopes and Dreams Daycare, we nurture young minds with love and
            creativity. Located in the heart of Bole Michael, our programs
            inspire curiosity through art workshops, music classes, and outdoor
            adventures, tailored for children aged 6 months to 5 years.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection
              key={index}
              delay={0.3 + index * 0.2}
              direction="up"
            >
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 cursor-pointer group"
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  className="text-5xl mb-4 text-center"
                >
                  {feature.icon}
                </motion.div>
                <h3
                  className={`text-2xl font-semibold mb-3 text-center bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {feature.description}
                </p>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`h-1 bg-gradient-to-r ${feature.color} mt-4 rounded-full`}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
