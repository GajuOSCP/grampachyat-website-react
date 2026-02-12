/**
 * Emergency Contacts Data
 * Contains important emergency contact numbers and information
 */

export const emergencyContactsData = {
  mr: {
    heading: "आपत्काळीन संपर्क",
    subheading: "महत्वाच्या सेवांचे तत्काळ संपर्क क्रमांक",
  },
  en: {
    heading: "Emergency Contacts",
    subheading: "Immediate contact numbers for essential services",
  },
};

export const emergencyServices = [
  {
    id: 1,
    icon: "🚨",
    numberMr: "पोलीस",
    numberEn: "Police",
    number: "100",
    descMr: "आपत्काळीन पोलीस सेवा",
    descEn: "Emergency Police Service",
    color: "from-red-500 to-red-600",
  },
  {
    id: 2,
    icon: "🚒",
    numberMr: "अग्निशमन",
    numberEn: "Fire",
    number: "101",
    descMr: "अग्निशमन सेवा",
    descEn: "Fire Brigade Service",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: 3,
    icon: "🚑",
    numberMr: "रुग्णवाहिका",
    numberEn: "Ambulance",
    number: "102",
    descMr: "आपत्काळीन रुग्णवाहिका",
    descEn: "Emergency Ambulance",
    color: "from-green-500 to-green-600",
  },
  {
    id: 4,
    icon: "☎️",
    numberMr: "ग्रामपंचायत",
    numberEn: "Gram Panchayat",
    number: "+91-2405-XXX-XXX",
    descMr: "ग्रामपंचायत कार्यालय",
    descEn: "Gram Panchayat Office",
    color: "from-teal-500 to-teal-600",
  },
  {
    id: 5,
    icon: "🏥",
    numberMr: "रुग्णालय",
    numberEn: "Hospital",
    number: "+91-XXXX-XXXXXX",
    descMr: "प्राथमिक स्वास्थ्य केंद्र",
    descEn: "Primary Health Center",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 6,
    icon: "💧",
    numberMr: "जल पुरवठा",
    numberEn: "Water Supply",
    number: "+91-XXXX-XXXXXX",
    descMr: "जल संकट व शिकायत",
    descEn: "Water Crisis & Complaints",
    color: "from-cyan-500 to-cyan-600",
  },
];

export const quickTips = [
  {
    icon: "📱",
    titleMr: "तत्काळ कॉल करा",
    titleEn: "Quick Call",
    descMr: "संकटात तत्काळ संपर्क साधा",
    descEn: "Call immediately in emergency",
  },
  {
    icon: "📍",
    titleMr: "स्थान सांगा",
    titleEn: "Location",
    descMr: "संकटग्रस्त स्थान स्पष्ट सांगा",
    descEn: "Clearly mention your location",
  },
  {
    icon: "🆘",
    titleMr: "शांत राहा",
    titleEn: "Stay Calm",
    descMr: "शांत राहून माहिती द्या",
    descEn: "Stay calm and provide details",
  },
  {
    icon: "❤️",
    titleMr: "प्राथमिक उपचार",
    titleEn: "First Aid",
    descMr: "बेसिक प्राथमिक उपचार करा",
    descEn: "Provide basic first aid",
  },
];
