import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import {
  emergencyContactsData,
  emergencyServices,
  quickTips,
} from "../../data/emergencyContactsData";
import { Phone } from "lucide-react";

const EmergencyContactsSection = () => {
  const { language } = useLanguage();
  const header = emergencyContactsData[language];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="py-16 px-4 bg-gradient-to-b from-red-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-block bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold mb-4 animate-pulse"
          >
            🆘 {language === "mr" ? "आपत्काळीन" : "Emergency"}
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-red-700 mb-3">
            {header.heading}
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-3xl mx-auto">
            {header.subheading}
          </p>
        </motion.div>

        {/* Emergency Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {emergencyServices.map((service) => (
            <motion.a
              key={service.id}
              href={`tel:${service.number.replace(/[^\d+]/g, "")}`}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ duration: 0.3 }}
              className="group cursor-pointer"
            >
              <div
                className={`bg-gradient-to-br ${service.color} rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden h-full`}
              >
                <div className="p-6 text-white">
                  {/* Icon & Number */}
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-5xl">{service.icon}</span>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="bg-white/20 px-3 py-1 rounded-full"
                    >
                      <Phone size={18} className="text-white" />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-2">
                    {language === "mr" ? service.numberMr : service.numberEn}
                  </h3>

                  {/* Large Number */}
                  <div className="bg-white/10 rounded-lg p-4 mb-4 backdrop-blur">
                    <p className="text-4xl font-bold text-white font-mono">
                      {service.number}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-white/90 text-sm">
                    {language === "mr" ? service.descMr : service.descEn}
                  </p>

                  {/* Call CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="mt-4 bg-white text-gray-800 px-4 py-2 rounded-lg text-center font-semibold text-sm opacity-0 group-hover:opacity-100 transition"
                  >
                    {language === "mr" ? "कॉल करा" : "Call Now"}
                  </motion.div>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Quick Tips Section */}
        <div className="mt-16">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-gray-800 mb-10"
          >
            {language === "mr" ? "आपत्काळीन टिप्स" : "Emergency Tips"}
          </motion.h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {quickTips.map((tip, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6 border-l-4 border-red-500"
              >
                <div className="text-4xl mb-3">{tip.icon}</div>
                <h4 className="text-lg font-bold text-gray-800 mb-2">
                  {language === "mr" ? tip.titleMr : tip.titleEn}
                </h4>
                <p className="text-gray-600 text-sm">
                  {language === "mr" ? tip.descMr : tip.descEn}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white text-center shadow-xl"
        >
          <p className="text-lg font-semibold mb-2">
            {language === "mr"
              ? "🚨 संकटात कधीही संकोच करू नका!"
              : "🚨 Never hesitate in emergency!"}
          </p>
          <p className="text-white/90">
            {language === "mr"
              ? "आपल्या जीवन आणि येत्या पिढीच्या सुरक्षेसाठी तत्काळ उपचार घ्या।"
              : "Seek immediate help for your life and family's safety."}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default EmergencyContactsSection;
