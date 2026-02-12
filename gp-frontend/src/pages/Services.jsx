import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";

const Services = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto py-12 px-6">
        <motion.h1 
          className="text-4xl font-bold text-teal-600 mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t("services")}
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: "Birth Certificate", desc: "Online birth certificate registration" },
            { title: "Death Certificate", desc: "Online death certificate registration" },
            { title: "Residence Certificate", desc: "Official residence proof document" },
            { title: "Land Records", desc: "Digital land record access" },
          ].map((service, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-xl font-bold text-teal-700 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.desc}</p>
              <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition">
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
