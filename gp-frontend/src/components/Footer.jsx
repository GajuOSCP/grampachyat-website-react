import { useLanguage } from "../context/LanguageContext";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Column 1: Panchayat Info */}
          <div>
            <h3 className="text-xl font-bold text-teal-400 mb-4">ग्रामपंचायत</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              आपल्या गावाचा विकास करण्यासाठी आमरा संपूर्ण प्रतिबद्ध आहोत. नागरिकांच्या सेवा आणि सुविधा सुनिश्चित करणे हे आमचे मुख्य उद्देश्य आहे.
            </p>
            <div className="text-teal-400 font-semibold text-sm">
              Est. 1956
            </div>
          </div>

          {/* Column 2: Contact Details */}
          <div>
            <h3 className="text-xl font-bold text-teal-400 mb-4">{t("contact")}</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-teal-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-gray-300">+91 9876543210</p>
                  <p className="text-gray-400 text-xs">Mon-Fri 9AM-5PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="text-teal-400 mt-0.5 flex-shrink-0" />
                <p className="text-gray-300 text-sm">info@grampanchayat.gov.in</p>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-400 mt-0.5 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Gram Panchayat Office</p>
                  <p className="text-gray-400">Village Name, District</p>
                  <p className="text-gray-400">State 123456</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={18} className="text-teal-400 mt-0.5 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <p>Mon-Fri: 9:00 AM - 5:00 PM</p>
                  <p className="text-gray-400">Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-teal-400 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="text-gray-300 hover:text-teal-400 transition">Home</a></li>
              <li><a href="/yojana" className="text-gray-300 hover:text-teal-400 transition">Government Schemes</a></li>
              <li><a href="/services" className="text-gray-300 hover:text-teal-400 transition">Services</a></li>
              <li><a href="/notices" className="text-gray-300 hover:text-teal-400 transition">Notices</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-teal-400 transition">About Us</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-teal-400 transition">Contact</a></li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Copyright Strip */}
        <div className="bg-gray-950 -mx-6 -mb-12 px-6 py-4 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 <span className="text-teal-400 font-semibold">ग्रामपंचायत</span> | All Rights Reserved | Designed & Developed with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
