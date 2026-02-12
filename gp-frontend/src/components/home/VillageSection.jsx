import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { villageData, villageStats } from "../../data/homeData";

const VillageSection = () => {
  const { language } = useLanguage();
  const village = villageData[language];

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
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Village Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center order-2 md:order-1"
          >
            <motion.img
              src={village.image}
              alt="Village"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Right: Village Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 order-1 md:order-2"
          >
            <div>
              <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-bold text-teal-700 mb-2"
              >
                {village.heading}
              </motion.h2>
              <p className="text-gray-600 text-sm">{village.subheading}</p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {village.villageInfo.map((info, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-3 pb-3 border-b border-gray-200 hover:border-teal-400 transition"
                >
                  <span className="font-bold text-teal-700 min-w-32">
                    {info.label}
                  </span>
                  <span className="text-gray-700">{info.value}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-700 leading-relaxed pt-4 text-justify text-sm md:text-base"
            >
              {village.description}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Village Statistics */}
      <div className="mt-20">
        <div className="max-w-6xl mx-auto px-0">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-teal-600 mb-12"
          >
            {language === "mr" ? "गाव सांख्यिकी" : "Village Statistics"}
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {villageStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
                className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-xl text-center shadow-lg hover:shadow-2xl transition cursor-pointer"
              >
                <p className="text-4xl mb-3">{stat.icon}</p>
                <p className="text-2xl font-bold text-teal-700 mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-700 text-sm font-medium">
                  {language === "mr" ? stat.labelMr : stat.labelEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VillageSection;
