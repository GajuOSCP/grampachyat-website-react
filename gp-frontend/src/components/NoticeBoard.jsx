import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Bell } from "lucide-react";

const NoticeBoard = () => {
  const [index, setIndex] = useState(0);
  const { t } = useLanguage();

  const notices = [
    t("notice1"),
    t("notice2"),
    t("notice3"),
    t("notice4")
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % notices.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [notices.length]);

  return (
    <div className="bg-red-600 text-white py-3 px-4 text-center font-medium flex items-center justify-center gap-2 animate-pulse">
      <Bell size={20} />
      <span className="text-sm md:text-base">{notices[index]}</span>
    </div>
  );
};

export default NoticeBoard;
