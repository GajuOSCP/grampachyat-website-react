import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import {
  newsData,
  contactInfoData,
  servicesListData,
} from "../../data/homeData";

const NewsSection = () => {
  const { language } = useLanguage();
  const [newsScrollIndex, setNewsScrollIndex] = useState(0);
  const contactInfo = contactInfoData[language];
  const servicesList = servicesListData[language];

  useEffect(() => {
    const interval = setInterval(() => {
      setNewsScrollIndex((prev) => (prev + 1) % newsData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getNewsItem = (index) => {
    return newsData[index % newsData.length];
  };

  const isRecentNews = (date) => {
    const newsDate = new Date(date);
    const today = new Date();
    const diffDays = Math.floor(
      (today - newsDate) / (1000 * 60 * 60 * 24)
    );
    return diffDays <= 2;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return language === "mr"
      ? date.toLocaleDateString("mr-IN", {
          day: "numeric",
          month: "short",
        })
      : date.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        });
  };

  return (
    <div className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row gap-8 items-stretch"
        >
          {/* Newsletter Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="bg-white rounded-2xl shadow-xl border-l-4 border-teal-600 overflow-hidden h-full flex flex-col">
              <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white p-5 flex-shrink-0">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <span>📰</span>
                  {language === "mr" ? "ताज्या बातम्या" : "Latest News"}
                </h3>
                <p className="text-teal-100 text-sm mt-2">
                  {language === "mr"
                    ? "गावातील महत्वाच्या बातम्या"
                    : "Important Village Updates"}
                </p>
              </div>

              <div className="h-96 overflow-hidden bg-gray-50 flex-1">
                <div className="space-y-3 p-4">
                  {[0, 1, 2, 3, 4].map((i) => {
                    const news = getNewsItem(
                      (newsScrollIndex + i) % newsData.length
                    );
                    const isRecent = isRecentNews(news.date);

                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`p-4 rounded-lg cursor-pointer transition ${
                          i === 0
                            ? "bg-gradient-to-r from-teal-50 to-teal-100 border-l-4 border-teal-600 shadow-md"
                            : "bg-white border-l-2 border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-bold text-gray-800 text-sm flex-1">
                                {language === "mr"
                                  ? news.titleMr
                                  : news.titleEn}
                              </p>
                              {isRecent && (
                                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold flex-shrink-0">
                                  {language === "mr" ? "नवीन" : "NEW"}
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600 text-xs line-clamp-2">
                              {language === "mr" ? news.descMr : news.descEn}
                            </p>
                            <p className="text-gray-400 text-xs mt-2">
                              📅 {formatDate(news.date)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-gray-100 px-4 py-3 text-center border-t flex-shrink-0">
                <a
                  href="/notices"
                  className="text-teal-600 font-semibold text-sm hover:text-teal-700 transition inline-flex items-center gap-1"
                >
                  {language === "mr" ? "सर्व बातम्या पहा" : "View All News"}
                  <span>→</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Info & Services Column */}
          <div className="flex-1 space-y-6">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl p-6 border-t-4 border-teal-600 h-fit"
            >
              <h3 className="text-2xl font-bold text-teal-700 mb-5 flex items-center gap-2">
                <span>ℹ️</span>
                {contactInfo.heading}
              </h3>
              <div className="space-y-4">
                {[contactInfo.phone, contactInfo.email, contactInfo.hours].map(
                  (item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-teal-50 transition"
                    >
                      <span className="text-2xl flex-shrink-0">{item.icon}</span>
                      <div>
                        <p className="font-bold text-sm text-gray-700">
                          {item.label}
                        </p>
                        <p className="text-teal-600 text-sm font-semibold">
                          {item.value}
                        </p>
                      </div>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>

            {/* Services List */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl shadow-xl p-6 border-l-4 border-teal-600 h-fit"
            >
              <h3 className="text-2xl font-bold text-teal-700 mb-4 flex items-center gap-2">
                <span>✅</span>
                {servicesList.heading}
              </h3>
              <ul className="space-y-3">
                {servicesList.items.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-gray-700 text-sm hover:translate-x-1 transition"
                  >
                    <span className="text-teal-600 font-bold text-lg">✓</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NewsSection;
