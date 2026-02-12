import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { noticesData } from "../data/noticesData";
import { motion } from "framer-motion";
import { Search, Calendar, Tag } from "lucide-react";

const Notices = () => {
  const { language, t } = useLanguage();
  const [search, setSearch] = useState("");

  // Filter notices by search term
  const filteredNotices = noticesData.filter((notice) => {
    const searchTerm = search.toLowerCase();
    const title = language === "mr" ? notice.titleMr : notice.titleEn;
    const desc = language === "mr" ? notice.descMr : notice.descEn;
    return title.toLowerCase().includes(searchTerm) || desc.toLowerCase().includes(searchTerm);
  });

  // Sort by date (newest first)
  const sortedNotices = [...filteredNotices].sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    if (language === "mr") {
      return date.toLocaleDateString("mr-IN", { year: "numeric", month: "long", day: "numeric" });
    }
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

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
            <h1 className="text-4xl font-bold mb-2">{t("noticesPageTitle")}</h1>
            <p className="text-teal-100">{t("noticesArchive")}</p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">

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
              placeholder={language === "mr" ? "सूचना शोधा..." : "Search notices..."}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </motion.div>

        {/* Notices Grid */}
        {sortedNotices.length > 0 ? (
          <div className="grid gap-6">
            {sortedNotices.map((notice, index) => (
              <motion.div
                key={notice.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 md:p-8 border-l-4 border-teal-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-3">
                  <h2 className="text-2xl font-bold text-teal-700">
                    {language === "mr" ? notice.titleMr : notice.titleEn}
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-gray-600 whitespace-nowrap">
                    <Calendar size={16} className="text-teal-600" />
                    <span>{formatDate(notice.date)}</span>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed">
                  {language === "mr" ? notice.descMr : notice.descEn}
                </p>

                <div className="flex items-center gap-2">
                  <Tag size={16} className="text-teal-600" />
                  <span className="inline-block bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium">
                    {language === "mr" ? notice.categoryMr : notice.categoryEn}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {language === "mr" ? "कोणती सूचना सापडली नाही." : "No notices found."}
            </p>
          </div>
        )}

        {/* Results Count */}
        {sortedNotices.length > 0 && (
          <div className="mt-8 text-center text-gray-600 text-sm">
            {language === "mr"
              ? `एकूण ${sortedNotices.length} सूचना`
              : `Total ${sortedNotices.length} notice${sortedNotices.length !== 1 ? "s" : ""}`}
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
};

export default Notices;
