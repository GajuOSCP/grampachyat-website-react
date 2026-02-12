import Navbar from "../components/Navbar";
import NoticeBoard from "../components/NoticeBoard";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { Users, BookOpen, Users2, Heart } from "lucide-react";

const Home = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: Users, label: t("population"), value: "12,450" },
    { icon: BookOpen, label: t("schools"), value: "8" },
    { icon: Users2, label: t("members"), value: "15" },
    { icon: Heart, label: t("hospital"), value: "1" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <NoticeBoard />

      {/* Hero Section */}
      <div 
        className="h-[65vh] bg-cover bg-center flex items-center justify-center text-white text-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1597764699510-9b6e84b6c63b')",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            {t("heroTitle")}
          </h1>
          <p className="text-lg md:text-xl drop-shadow-lg">
            {t("heroSubtitle")}
          </p>
        </motion.div>
      </div>

      {/* Village Statistics */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-teal-600 mb-12">
            {t("villageStats")}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-xl text-center hover:shadow-lg transition"
                >
                  <Icon className="text-teal-600 mx-auto mb-3" size={32} />
                  <p className="text-2xl font-bold text-teal-700 mb-2">{stat.value}</p>
                  <p className="text-gray-700 text-sm">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Services */}
      <div className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-teal-600 mb-10">
            {t("schemesTitle")}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">

            <motion.div 
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl hover:scale-105 transition"
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-3">📋</div>
              <h3 className="text-xl font-bold text-teal-700 mb-2">{t("schemesTitle")}</h3>
              <p className="text-gray-600">{t("schemesDesc")}</p>
            </motion.div>

            <motion.div 
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl hover:scale-105 transition"
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-3">📄</div>
              <h3 className="text-xl font-bold text-teal-700 mb-2">{t("documentsTitle")}</h3>
              <p className="text-gray-600">{t("documentsDesc")}</p>
            </motion.div>

            <motion.div 
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl hover:scale-105 transition"
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-3">📢</div>
              <h3 className="text-xl font-bold text-teal-700 mb-2">{t("noticesTitle")}</h3>
              <p className="text-gray-600">{t("noticesDesc")}</p>
            </motion.div>

          </div>
        </div>
      </div>

      <Footer />

    </div>
  );
};

export default Home;
