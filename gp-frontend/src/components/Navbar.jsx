import { Menu, Globe } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-teal-600 font-bold text-xl">
          ग्रामपंचायत
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 font-medium items-center">
          <Link to="/" className="hover:text-teal-600 transition">{t("home")}</Link>
          <Link to="/yojana" className="hover:text-teal-600 transition">{t("schemes")}</Link>
          <Link to="/services" className="hover:text-teal-600 transition">{t("services")}</Link>
          <Link to="/notices" className="hover:text-teal-600 transition">{t("notices")}</Link>
          <Link to="/about" className="hover:text-teal-600 transition">{t("about")}</Link>
          <Link to="/contact" className="hover:text-teal-600 transition">{t("contact")}</Link>
          
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 ml-4 px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded-lg transition"
            title="Toggle Language"
          >
            <Globe size={18} />
            <span className="font-semibold">{language === "mr" ? "EN" : "मराठी"}</span>
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded transition"
            title="Toggle Language"
          >
            <Globe size={16} />
            <span className="text-xs font-semibold">{language === "mr" ? "EN" : "मराठी"}</span>
          </button>
          <Menu onClick={() => setOpen(!open)} className="cursor-pointer" />
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-gray-100 px-4 pb-4 space-y-2">
          <Link to="/" className="block py-2 hover:text-teal-600">{t("home")}</Link>
          <Link to="/yojana" className="block py-2 hover:text-teal-600">{t("schemes")}</Link>
          <Link to="/services" className="block py-2 hover:text-teal-600">{t("services")}</Link>
          <Link to="/notices" className="block py-2 hover:text-teal-600">{t("notices")}</Link>
          <Link to="/about" className="block py-2 hover:text-teal-600">{t("about")}</Link>
          <Link to="/contact" className="block py-2 hover:text-teal-600">{t("contact")}</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
