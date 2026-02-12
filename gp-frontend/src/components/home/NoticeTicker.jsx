import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { noticesTickerData } from "../../data/homeData";

const NoticeTicker = () => {
  const { language } = useLanguage();
  const [scrollIndex, setScrollIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(() => {
      setScrollIndex((prev) => (prev + 1) % noticesTickerData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovering]);

  const notice = noticesTickerData[scrollIndex];

  return (
    <div
      className="bg-gradient-to-r from-red-600 to-red-700 text-white py-4 px-4 overflow-hidden hover:shadow-lg transition"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl flex-shrink-0"
        >
          📢
        </motion.span>
        <span className="font-bold text-sm md:text-base whitespace-nowrap flex-shrink-0 hidden md:inline">
          {language === "mr" ? "विशेष सूचना:" : "Special Notice:"}
        </span>
        <div className="overflow-hidden flex-1">
          <motion.div
            key={scrollIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-sm md:text-base whitespace-nowrap"
          >
            {language === "mr"
              ? `${notice.titleMr} - ${notice.descMr}`
              : `${notice.titleEn} - ${notice.descEn}`}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default NoticeTicker;
