import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { heroData } from "../../data/homeData";

const HeroSection = () => {
  const { language } = useLanguage();
  const hero = heroData[language];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="h-[65vh] bg-cover bg-center flex items-center justify-center text-white text-center relative overflow-hidden"
      style={{
        backgroundImage: `url('${hero.backgroundImage}')`,
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <motion.div
        className="relative z-10 px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          {hero.title}
        </h1>
        <p className="text-lg md:text-xl drop-shadow-lg max-w-2xl mx-auto">
          {hero.subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default HeroSection;
