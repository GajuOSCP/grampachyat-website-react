import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { govLinksData } from "../../data/govLinksData";

const GovLinksSection = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth
      );
    }
  };

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <div className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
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
            className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-4"
          >
            सरकारी संकेतस्थळे
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-teal-700 mb-3">
            इतर संकेतस्थळे
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-3xl mx-auto">
            महाराष्ट्र सरकार आणि भारत सरकारच्या महत्वाच्या संकेतस्थळांचे लिंक
          </p>
        </motion.div>

        {/* Carousel Section */}
        <div className="relative">
          {/* Left Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`absolute -left-6 md:-left-12 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full transition ${
              canScrollLeft
                ? "bg-teal-600 hover:bg-teal-700 text-white cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
            }`}
          >
            <ChevronLeft size={24} />
          </motion.button>

          {/* Carousel Container */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4"
            style={{
              scrollBehavior: "smooth",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {/* Hide scrollbar */}
            <style>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {govLinksData.map((link, index) => (
              <motion.a
                key={link.id}
                href={link.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="flex-shrink-0 w-64 bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden group cursor-pointer border border-gray-200 hover:border-teal-400"
              >
                <div className="h-48 bg-gradient-to-br from-teal-50 to-gray-50 flex items-center justify-center p-6 group-hover:from-teal-100 transition">
                  <img
                    src={link.logo}
                    alt={link.name}
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.parentElement.innerHTML =
                        '<div class="w-24 h-24 bg-teal-200 rounded-lg flex items-center justify-center text-3xl font-bold text-teal-700">' +
                        link.name.charAt(0) +
                        "</div>";
                    }}
                    className="h-24 w-24 object-contain"
                  />
                </div>

                <div className="p-4 text-center border-t border-gray-200 group-hover:bg-teal-50 transition">
                  <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-teal-700 transition">
                    {link.name}
                  </h3>
                  <p className="text-sm text-gray-600">{link.description}</p>
                </div>

                <div className="h-1 bg-gradient-to-r from-teal-500 to-teal-600 opacity-0 group-hover:opacity-100 transition"></div>
              </motion.a>
            ))}
          </div>

          {/* Right Arrow */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`absolute -right-6 md:-right-12 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full transition ${
              canScrollRight
                ? "bg-teal-600 hover:bg-teal-700 text-white cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
            }`}
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>

        {/* Info Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-sm text-gray-600 mt-8"
        >
          👉 तीर बटणांसह स्क्रोल करा किंवा मोबाइलवर स्वाइप करा
        </motion.p>
      </div>
    </div>
  );
};

export default GovLinksSection;
