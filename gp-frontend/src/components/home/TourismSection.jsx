import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { tourismImages, tourismCategories } from "../../data/tourismData";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TourismSection = () => {
  const { language } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Auto-slide images every 4 seconds when not hovering
  useEffect(() => {
    if (isHovering) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % tourismImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovering]);

  const currentImage = tourismImages[currentImageIndex];

  const goToPrevious = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + tourismImages.length) % tourismImages.length
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % tourismImages.length);
  };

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
    <div className="py-16 px-4 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-teal-700 mb-3">
            शेगाव दर्शन
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            शेगाव शहराची ऐतिहासिक, सांस्कृतिक आणि प्राकृत वैभवाची सफर
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Left Side: Image Slider */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-900 group">
              {/* Image */}
              <motion.img
                key={currentImageIndex}
                src={currentImage.image}
                alt={currentImage.placeName}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full h-96 md:h-[500px] object-cover"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

              {/* Place Name Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute bottom-6 left-6 right-6"
              >
                <div className="bg-white/95 backdrop-blur rounded-lg p-4">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                    {currentImage.placeName}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-500 text-lg">⭐</span>
                    <span className="text-gray-700 font-semibold">
                      {currentImage.rating}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Navigation Buttons */}
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.8)" }}
                whileTap={{ scale: 0.95 }}
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition z-20"
              >
                <ChevronLeft size={28} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.8)" }}
                whileTap={{ scale: 0.95 }}
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition z-20"
              >
                <ChevronRight size={28} />
              </motion.button>

              {/* Slide Indicators */}
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {tourismImages.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    whileHover={{ scale: 1.2 }}
                    className={`h-2 rounded-full transition ${
                      index === currentImageIndex
                        ? "bg-white w-8"
                        : "bg-white/50 w-2 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Category Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:grid-cols-1 lg:gap-4"
          >
            {tourismCategories.map((category) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden group cursor-pointer"
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <motion.span
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-4xl flex-shrink-0"
                    >
                      {category.icon}
                    </motion.span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-teal-700 transition">
                        {language === "mr" ? category.titleMr : category.titleEn}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                        {language === "mr" ? category.descMr : category.descEn}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="h-1 bg-gradient-to-r from-teal-500 to-teal-600 opacity-0 group-hover:opacity-100 transition"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TourismSection;
