import React, { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    childAge: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      childAge: "",
      message: "",
    });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "info@hopesanddreamsdaycare.com",
      link: "mailto:info@hopesanddreamsdaycare.com",
      color: "bg-red-100 text-red-600",
    },
    {
      icon: "📞",
      title: "Phone",
      value: "(123) 456-7890",
      link: "tel:+1234567890",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: "📍",
      title: "Location",
      value: "Bole Michael, Addis Ababa",
      link: "https://maps.google.com",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: "⏰",
      title: "Hours",
      value: "Mon-Fri: 7:30 AM - 5:30 PM",
      link: null,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <section
      className="relative py-20 px-4 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/childrens-day--second-sunday-in-june.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/30 to-transparent" />

      <div className="relative z-10 container mx-auto">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-['Comic_Neue'] text-white">
            Join Our <span className="text-yellow-400">Daycare Family</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p className="text-lg md:text-xl text-center text-gray-200 max-w-3xl mx-auto mb-12">
            At Hopes and Dreams Daycare, we're excited to nurture your child's
            growth and create lasting memories. Contact us to learn more about
            our programs!
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <AnimatedSection
                key={index}
                delay={0.3 + index * 0.1}
                direction="left"
              >
                <motion.div
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg"
                >
                  {info.link ? (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4"
                    >
                      <div
                        className={`w-12 h-12 ${info.color} rounded-full flex items-center justify-center text-2xl`}
                      >
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {info.title}
                        </h3>
                        <p className="text-indigo-600 hover:underline">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 ${info.color} rounded-full flex items-center justify-center text-2xl`}
                      >
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {info.title}
                        </h3>
                        <p className="text-gray-600">{info.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Contact Form */}
          <AnimatedSection delay={0.5} direction="right">
            <motion.form
              onSubmit={handleSubmit}
              className="bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-indigo-600 mb-6 font-['Comic_Neue']">
                Send us a message
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* <div>
                  <label className="block text-gray-700 mb-2">
                    Child's Age
                  </label>
                  <select
                    name="childAge"
                    value={formData.childAge}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                  >
                    <option value="">Select age range</option>
                    <option value="6-12 months">6-12 months</option>
                    <option value="1-2 years">1-2 years</option>
                    <option value="2-3 years">2-3 years</option>
                    <option value="3-4 years">3-4 years</option>
                    <option value="4-5 years">4-5 years</option>
                  </select>
                </div> */}

                <div>
                  <label className="block text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                    placeholder="Tell us about your child and any questions you have..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl"
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </motion.button>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-100 text-green-700 p-4 rounded-lg text-center"
                  >
                    Thank you! We'll get back to you soon! 🎉
                  </motion.div>
                )}
              </div>
            </motion.form>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.7}>
          <div className="text-center mt-12">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://docs.google.com/forms/d/e/1FAIpQLSf1_4kU9MUwyp3LEGd0huQIoo5p8-4NCJ4ddb4DCAz_cAioSQ/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block magic-button bg-gradient-to-r from-yellow-400 to-orange-400 text-indigo-800 px-8 py-4 md:px-12 md:py-5 rounded-full font-semibold text-lg md:text-xl shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              <span className="flex items-center space-x-3">
                <span>✨</span>
                <span>Start Your Enrollment Now</span>
                <span>✨</span>
              </span>
            </motion.a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
