import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const Yojana = () => {
  const [search, setSearch] = useState("");
  const { t } = useLanguage();

  const schemeData = [
    {
      name: t("scheme1"),
      description: t("scheme1Desc"),
      eligibility: t("scheme1Elig")
    },
    {
      name: t("scheme2"),
      description: t("scheme2Desc"),
      eligibility: t("scheme2Elig")
    },
    {
      name: t("scheme3"),
      description: t("scheme3Desc"),
      eligibility: t("scheme3Elig")
    },
    {
      name: t("scheme4"),
      description: t("scheme4Desc"),
      eligibility: t("scheme4Elig")
    }
  ];

  const filteredSchemes = schemeData.filter((scheme) =>
    scheme.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6">

        <motion.h1 
          className="text-4xl font-bold text-teal-600 mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t("yojanaPageTitle")}
        </motion.h1>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </motion.div>

        {/* Scheme Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSchemes.length > 0 ? (
            filteredSchemes.map((scheme, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <h2 className="text-xl font-bold text-teal-700 mb-3">
                  {scheme.name}
                </h2>
                <p className="text-gray-700 mb-3">{scheme.description}</p>
                <div className="bg-teal-50 p-3 rounded-lg mb-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">{t("eligibility")}: </span>
                    {scheme.eligibility}
                  </p>
                </div>
                <motion.button 
                  className="w-full bg-teal-600 text-white px-4 py-2 rounded-xl hover:bg-teal-700 transition font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t("moreInfo")}
                </motion.button>
              </motion.div>
            ))
          ) : (
            <div className="col-span-2 text-center py-12">
              <p className="text-gray-500 text-lg">No schemes found matching your search.</p>
            </div>
          )}
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default Yojana;
