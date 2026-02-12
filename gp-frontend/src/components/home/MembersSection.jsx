import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { membersData } from "../../data/homeData";

const MembersSection = () => {
  const { language } = useLanguage();
  
  // Show only first 4 members
  const displayMembers = membersData.slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-teal-700 mb-2">
            {language === "mr" ? "मुख्य सदस्य" : "Key Members"}
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            {language === "mr"
              ? "ग्रामपंचायतचे मुख्य अधिकारी"
              : "Principal Officers of Gram Panchayat"}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {displayMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden group"
            >
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-teal-100 to-teal-50">
                <motion.img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                
                {/* Position Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="absolute top-3 right-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
                >
                  {language === "mr" ? member.position : member.positionEn}
                </motion.div>
              </div>

              <div className="p-4 text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-teal-700 transition">
                  {language === "mr" ? member.name : member.nameEn}
                </h3>
                <p className="text-teal-600 font-semibold text-sm mb-2 line-clamp-1">
                  {language === "mr" ? member.position : member.positionEn}
                </p>
                <p className="text-gray-500 text-xs">{member.area}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MembersSection;
