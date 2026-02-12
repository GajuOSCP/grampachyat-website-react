import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { membersData } from "../data/membersData";
import { motion } from "framer-motion";
import { Phone, Users, MapPin, Award } from "lucide-react";

const About = () => {
  const { language, t } = useLanguage();

  const sarpanch = membersData[0]; // First member is Sarpanch

  const stats = [
    { 
      icon: Users, 
      label: t("population"), 
      value: "12,450",
      mrLabel: "एकूण लोकसंख्या"
    },
    { 
      icon: MapPin, 
      label: "Villages", 
      value: "1",
      mrLabel: "गाणे"
    },
    { 
      icon: Award, 
      label: "Est.", 
      value: "1856",
      mrLabel: "स्थापित"
    },
    { 
      icon: Users, 
      label: "Members", 
      value: "15",
      mrLabel: "सदस्य"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold mb-2">{t("aboutPageTitle")}</h1>
            <p className="text-teal-100">{t("villageOverview")}</p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">

        {/* History Section */}
        <motion.section
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-teal-700 mb-6">{t("historySection")}</h2>
          <div className="bg-white rounded-2xl p-8 shadow-md">
            <p className="text-gray-700 leading-relaxed text-lg">
              {t("villageHistory")}
            </p>
          </div>
        </motion.section>

        {/* Statistics Section */}
        <motion.section
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-teal-700 mb-6">{t("villageStats")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-2xl text-center hover:shadow-lg transition"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Icon className="text-teal-600 mx-auto mb-3" size={32} />
                  <p className="text-2xl font-bold text-teal-700 mb-2">{stat.value}</p>
                  <p className="text-gray-700 text-sm">{language === "mr" ? stat.mrLabel : stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Sarpanch Section */}
        <motion.section
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-teal-700 mb-6">{t("sarpanchSection")}</h2>
          <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-8 shadow-md">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-32 h-32 bg-teal-200 rounded-full flex items-center justify-center">
                <Users className="text-teal-600" size={64} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-teal-700 mb-2">
                  {language === "mr" ? sarpanch.name : sarpanch.nameEn}
                </h3>
                <p className="text-lg text-teal-600 font-semibold mb-2">
                  {language === "mr" ? sarpanch.position : sarpanch.positionEn}
                </p>
                <p className="text-gray-600 mb-3">{t("sarpanchTerm")}</p>
                <a href={`tel:${sarpanch.phone}`} className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition">
                  <Phone size={18} />
                  {sarpanch.phone}
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Members Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-teal-700 mb-6">{t("membersSection")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {membersData.map((member, index) => (
              <motion.div
                key={member.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition border-t-4 border-teal-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-800">
                    {language === "mr" ? member.name : member.nameEn}
                  </h3>
                  <p className="text-teal-600 font-semibold text-sm mt-1">
                    {language === "mr" ? member.position : member.positionEn}
                  </p>
                </div>
                <div className="space-y-2 text-gray-600 text-sm">
                  <p>
                    <span className="font-semibold">Area:</span> {member.area}
                  </p>
                  <a 
                    href={`tel:${member.phone}`} 
                    className="text-teal-600 hover:text-teal-700 font-medium flex items-center gap-2"
                  >
                    <Phone size={14} />
                    {member.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>

      <Footer />
    </div>
  );
};

export default About;
